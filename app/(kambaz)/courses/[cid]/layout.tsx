"use client";

import { ReactNode, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaAlignJustify } from "react-icons/fa6";
import CourseNavigation from "./Navigation";
import Breadcrumb from "./Breadcrumb";
import { useCoursesStore } from "../../store/coursesStore";
import { useAccountContext } from "../../account/AccountContext";
import * as client from "../client";

export default function CoursesLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const router = useRouter();
  const courses = useCoursesStore((state) => state.courses);
  const course = courses.find((c) => c._id === courseId);
  const [showCourseNav, setShowCourseNav] = useState(true);
  const { currentUser } = useAccountContext();
  // Course ids the signed-in user is enrolled in, from the server's
  // enrollments collection (null until loaded).
  const [myCourseIds, setMyCourseIds] = useState<string[] | null>(null);
  useEffect(() => {
    if (!currentUser) return;
    let cancelled = false;
    client
      .findMyCourses()
      .then((mine: { _id: string }[]) => {
        if (!cancelled) setMyCourseIds(mine.map((c) => c._id));
      })
      .catch(() => {
        if (!cancelled) setMyCourseIds([]);
      });
    return () => {
      cancelled = true;
    };
  }, [currentUser]);
  const isEnrolled =
    !currentUser || (myCourseIds !== null && myCourseIds.includes(courseId));
  useEffect(() => {
    if (currentUser && myCourseIds !== null && !myCourseIds.includes(courseId)) {
      router.push("/dashboard");
    }
  }, [currentUser, myCourseIds, courseId, router]);
  if (!isEnrolled) return null;

  return (
    <div id="wd-courses">
      <h2 className="text-2xl font-semibold text-red-600">
        <FaAlignJustify
          className="me-4 mb-1 inline cursor-pointer text-xl"
          onClick={() => setShowCourseNav(!showCourseNav)}
          title="Toggle course navigation"
        />
        <Breadcrumb course={course} />
      </h2>
      <hr className="my-3" />
      <div className="flex gap-4">
        {showCourseNav ? (
          <div className="hidden w-[140px] shrink-0 md:block">
            <CourseNavigation cid={courseId} />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
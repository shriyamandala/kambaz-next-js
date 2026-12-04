"use client";

import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import {
  emptyCourse,
  useCoursesStore,
  type Course,
} from "../store/coursesStore";
import { useAccountContext } from "../account/AccountContext";
import * as client from "../courses/client";

export default function Dashboard() {
  const courses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const addCourse = useCoursesStore((state) => state.addCourse);
  const storeDeleteCourse = useCoursesStore((state) => state.deleteCourse);
  const storeUpdateCourse = useCoursesStore((state) => state.updateCourse);
  const [course, setCourse] = useState<Course>(emptyCourse);
  const { currentUser } = useAccountContext();
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [allCourses, setAllCourses] = useState<Course[]>([]);
  const [enrolledIds, setEnrolledIds] = useState<Set<string>>(new Set());

  const loadMyCourses = async () => {
    try {
      const myCourses = await client.findMyCourses();
      setCourses(myCourses);
      setEnrolledIds(new Set(myCourses.map((c: Course) => c._id)));
    } catch {
      setCourses([]);
    }
  };

  useEffect(() => {
    loadMyCourses();
  }, [currentUser]);

  useEffect(() => {
    if (showAllCourses) {
      const loadAll = async () => {
        try {
          setAllCourses(await client.fetchAllCourses());
        } catch {
          setAllCourses([]);
        }
      };
      loadAll();
    }
  }, [showAllCourses]);

  const displayedCourses = showAllCourses ? allCourses : courses;

  const onAddCourse = async () => {
    const newCourse = await client.createCourse(course);
    addCourse(newCourse);
    setEnrolledIds(new Set([...enrolledIds, newCourse._id]));
  };
  const onDeleteCourse = async (courseId: string) => {
    await client.deleteCourse(courseId);
    storeDeleteCourse(courseId);
  };
  const onUpdateCourse = async () => {
    const saved = await client.updateCourse(course);
    storeUpdateCourse(saved);
  };
  const onEnroll = async (courseId: string) => {
    if (!currentUser) return;
    await client.enrollIntoCourse(currentUser._id, courseId);
    setEnrolledIds(new Set([...enrolledIds, courseId]));
    await loadMyCourses();
  };
  const onUnenroll = async (courseId: string) => {
    if (!currentUser) return;
    await client.unenrollFromCourse(currentUser._id, courseId);
    const next = new Set(enrolledIds);
    next.delete(courseId);
    setEnrolledIds(next);
    await loadMyCourses();
  };

  return (
    <div id="wd-dashboard">
      <h1 id="wd-dashboard-title">Dashboard</h1>
      <hr />
      <button
        type="button"
        id="wd-toggle-enrollments"
        className="mb-2 rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
        onClick={() => setShowAllCourses(!showAllCourses)}
      >
        Enrollments
      </button>
      <h5 className="flex flex-wrap items-center gap-2">
        New Course
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          id="wd-add-new-course-click"
          onClick={onAddCourse}
        >
          Add
        </button>
        <button
          type="button"
          className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
          id="wd-update-course-click"
          onClick={onUpdateCourse}
        >
          Update
        </button>
      </h5>
      <input
        className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        value={course.name}
        onChange={(e) => setCourse({ ...course, name: e.target.value })}
        id="wd-course-name"
      />
      <textarea
        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
        rows={3}
        value={course.description}
        onChange={(e) =>
          setCourse({ ...course, description: e.target.value })
        }
        id="wd-course-description"
      />
      <hr />
      <h2 id="wd-dashboard-published">
        Published Courses ({displayedCourses.length})
      </h2>
      <hr />
      <div
        id="wd-dashboard-courses"
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
      >
        {displayedCourses.map((c) => {
          const isEnrolled = enrolledIds.has(c._id);
          return (
            <CourseCard
              key={c._id}
              course={c}
              onEdit={() => setCourse(c)}
              onDelete={() => onDeleteCourse(c._id)}
              showEnrollToggle={showAllCourses}
              isEnrolled={isEnrolled}
              onEnroll={() =>
                isEnrolled ? onUnenroll(c._id) : onEnroll(c._id)
              }
            />
          );
        })}
      </div>
    </div>
  );
}

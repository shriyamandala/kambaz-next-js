"use client";

import { useState, useEffect } from "react";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsynchronously() {
  const [assignment, setAssignment] = useState<any>({});
  const fetchAssignment = async () => {
    setAssignment(await client.fetchAssignment());
  };
  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title));
  };
  useEffect(() => {
    fetchAssignment();
  }, []);
  return (
    <div id="wd-asynchronous-objects">
      <h3>Working with Objects Asynchronously</h3>
      <h4>Assignment</h4>
      <input className="border rounded p-1 w-full mb-2"
        value={assignment.title || ""}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
      <textarea className="border rounded p-1 w-full mb-2"
        value={assignment.description || ""}
        onChange={(e) => setAssignment({ ...assignment, description: e.target.value })} />
      <input className="border rounded p-1 mb-2" type="date"
        value={assignment.due || ""}
        onChange={(e) => setAssignment({ ...assignment, due: e.target.value })} />
      <div className="mb-2">
        <input type="checkbox"
          checked={assignment.completed || false}
          onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })} />
        <label className="ml-2">Completed</label>
      </div>
      <button type="button" onClick={updateTitle}
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white mb-2">
        Update Title
      </button>
      <pre>{JSON.stringify(assignment, null, 2)}</pre>
    </div>
  );
}

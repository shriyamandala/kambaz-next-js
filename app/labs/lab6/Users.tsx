"use client";
import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import * as client from "../../(kambaz)/account/client";
import type { User } from "../../(kambaz)/account/users/page";
import PeopleDetails from "../../(kambaz)/courses/[cid]/people/Details";
export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const fetchUsers = async (nextName = name, nextRole = role) => {
    let result = (nextName
      ? await client.findUsersByPartialName(nextName)
      : nextRole
        ? await client.findUsersByRole(nextRole)
        : await client.findAllUsers()) as User[];
    if (nextName && nextRole) result = result.filter((u) => u.role === nextRole);
    setUsers(result);
  };
  useEffect(() => {
    void fetchUsers();
  }, []);
  const createUser = async () => {
    const user = (await client.createUser({
      firstName: "New",
      lastName: `User ${users.length + 1}`,
      username: `newuser${Date.now()}`,
      password: "password123",
      role: "STUDENT",
    })) as User;
    setUsers([...users, user]);
  };
  return (
    <div id="wd-lab6-users">
      <h3>Users</h3>
      {selectedId && (
        <PeopleDetails uid={selectedId} onClose={() => {
          setSelectedId(null);
          void fetchUsers();
        }} />
      )}
      <button onClick={() => void createUser()} type="button" id="wd-lab6-add-user"
        className="me-2 rounded bg-red-600 px-4 py-2 text-white">
        <FaPlus className="me-1 inline" /> Users
      </button>
      <input value={name} placeholder="Search people" id="wd-lab6-filter-by-name"
        onChange={(e) => { setName(e.target.value); void fetchUsers(e.target.value, role); }}
        className="me-2 rounded border border-neutral-300 px-2 py-2" />
      <select value={role} id="wd-lab6-select-role"
        onChange={(e) => { setRole(e.target.value); void fetchUsers(name, e.target.value); }}
        className="rounded border border-neutral-300 px-2 py-2">
        <option value="">All Roles</option>
        <option value="STUDENT">Students</option>
        <option value="TA">Assistants</option>
        <option value="FACULTY">Faculty</option>
        <option value="ADMIN">Administrators</option>
      </select>
      <table className="mt-3 w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Role</th>
            <th className="p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="p-2">
                <button type="button" onClick={() => setSelectedId(user._id)}
                  className="wd-lab6-user-name text-blue-600 underline">
                  {user.firstName} {user.lastName}
                </button>
              </td>
              <td className="p-2">{user.role}</td>
              <td className="p-2">{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

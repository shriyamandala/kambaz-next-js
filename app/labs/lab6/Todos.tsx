"use client";
import { useState } from "react";
import { FaTrash } from "react-icons/fa";
import * as client from "./client";
import type { Todo } from "./client";
export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");
  const [error, setError] = useState("");
  const run = async (action: () => Promise<void>) => {
    try {
      setError("");
      await action();
    } catch (e) {
      const err = e as { response?: { data?: { message?: string } }; message: string };
      setError(err.response?.data?.message ?? err.message);
    }
  };
  const findAll = () => run(async () => setTodos(await client.findAllTodos()));
  const findCompleted = () => run(async () => setTodos(await client.findCompletedTodos()));
  const create = () =>
    run(async () => {
      const todo = await client.createTodo({ title });
      setTodos([...todos, todo]);
    });
  const toggle = (todo: Todo) =>
    run(async () => {
      const saved = await client.updateTodo({ ...todo, completed: !todo.completed });
      setTodos(todos.map((t) => (t._id === saved._id ? saved : t)));
    });
  const remove = (todoId: string) =>
    run(async () => {
      await client.deleteTodo(todoId);
      setTodos(todos.filter((t) => t._id !== todoId));
    });
  return (
    <div id="wd-lab6-todos">
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <button onClick={() => void findAll()} type="button" id="wd-lab6-find-all"
        className="me-2 rounded bg-blue-600 px-4 py-2 text-white">Find all</button>
      <button onClick={() => void findCompleted()} type="button" id="wd-lab6-find-completed"
        className="me-2 rounded bg-blue-600 px-4 py-2 text-white">Find completed</button>
      <button onClick={() => void create()} type="button" id="wd-lab6-create"
        className="rounded bg-green-600 px-4 py-2 text-white">Create</button>
      <br />
      <input value={title} onChange={(e) => setTitle(e.target.value)} id="wd-lab6-todo-title"
        className="mt-2 rounded border border-neutral-300 px-2 py-1" />
      {error && <div id="wd-lab6-todos-error" className="mt-2 text-red-600">{error}</div>}
      <ul id="wd-lab6-todo-list" className="mt-2">
        {todos.map((todo) => (
          <li key={todo._id} className="flex items-center gap-2 border-b border-neutral-200 py-1">
            <input type="checkbox" checked={todo.completed} onChange={() => void toggle(todo)} />
            <span className={todo.completed ? "line-through" : ""}>{todo.title}</span>
            <button onClick={() => void remove(todo._id)} type="button"
              className="ms-auto text-red-600" aria-label={`Delete ${todo.title}`}>
              <FaTrash />
            </button>
          </li>
        ))}
      </ul>
      <hr />
    </div>
  );
}

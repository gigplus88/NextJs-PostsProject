"use client";

import { useState, useEffect } from "react";

export default function ToDo() {
  const [todo, setTodo] = useState({ id: null, title: "", completed: false });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTodo = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos/1",
        );

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const data = await response.json();
        setTodo(data);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching todo:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTodo();
  }, []);

  if (loading) return <div className="p-5 text-center">Loading...</div>;

  if (error) return <div className="p-5 text-red-500">Error: {error}</div>;

  return (
    <div className="p-8 max-w-md mx-auto bg-white shadow-lg rounded-xl mt-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Task Details</h1>

      {todo && (
        <div className="border-t pt-4">
          <p className="text-gray-600">ID: {todo.id}</p>
          <h2 className="text-xl font-medium text-blue-600">{todo.title}</h2>
          <div className="mt-4 flex items-center">
            <span
              className={`px-3 py-1 rounded-full text-sm ${todo.completed ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
            >
              {todo.completed ? "Completed" : "In Progress"}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

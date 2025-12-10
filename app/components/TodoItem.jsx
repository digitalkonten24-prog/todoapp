"use client";
import { useState } from "react";

export default function TodoItem({ todo, toggleDone, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const saveEdit = () => {
    editTodo(todo.id, newText);
    setIsEditing(false);
  };

  return (
    <li className="flex items-center justify-between p-3 bg-white rounded border shadow">
      {isEditing ? (
        <input
          className="flex-grow px-2 py-1 border rounded mr-2"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <span
          onClick={() => toggleDone(todo.id)}
          className={`flex-grow cursor-pointer ${
            todo.done
              ? "line-through text-gray-500 bg-green-100 px-2 py-1 rounded"
              : ""
          }`}
        >
          {todo.text}
        </span>
      )}

      <div className="flex gap-2 ml-4">
        {isEditing ? (
          <button
            onClick={saveEdit}
            className="px-2 py-1 bg-blue-500 text-white rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="px-2 py-1 bg-yellow-400 text-white rounded"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => deleteTodo(todo.id)}
          className="px-2 py-1 bg-red-500 text-white rounded"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

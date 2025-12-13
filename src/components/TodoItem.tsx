"use client";

import { useTodoStore, Todo } from "@/store/useTodoStore";

export default function TodoItem({ todo }: { todo: Todo }) {
  const { deleteTodo, toggleTodo } = useTodoStore();

  return (
    <div className="group flex items-center justify-between rounded-xl  bg-gray-800 px-4 py-3 shadow-sm ring-1  ring-gray-700 transition hover:shadow-md">
      
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="h-5 w-5 appearance-auto cursor-pointer"
        />

        <span
          className={`text-sm font-medium transition ${
            todo.completed
              ? "line-through  text-gray-500"
              : " text-gray-100"
          }`}
        >
          {todo.text}
        </span>
      </label>

      <button
        onClick={() => deleteTodo(todo.id)}
        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition"
      
      >
        ✕
      </button>
    </div>
  );
}

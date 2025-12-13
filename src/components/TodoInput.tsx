"use client";

import { useState } from "react";
import React from "react";
import { useTodoStore } from "@/store/useTodoStore";

export default function TodoInput() {
    const [text, setText] = useState("");
    const addTodo = useTodoStore((state) => state.addTodo);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();   // prevent the form from submitting and reloading the page
        if (text.trim()) {
            addTodo(text.trim());
            setText("");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-md">
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add a new task for Today"
                className="flex-1 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white bg-gray-800 border-gray-700"
            />
            <button
                type="submit"
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                Add Now
            </button>
        </form>
    );
}

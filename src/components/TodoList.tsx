"use client";

import { useTodoStore } from "@/store/useTodoStore";
import TodoItem from "./TodoItem";

export default function TodoList() {
    const todos = useTodoStore((state) => state.todos);

    if (todos.length === 0) {
        return (
            <div className="text-center text-gray-500 mt-8">
                No tasks yet <br /> Add one to get started
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-6 w-full max-w-md mt-6">
            {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </div>
    );
}

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Todo {
    id: string
    text: string
    completed: boolean
}

interface TodoStore {
    todos: Todo[]
    addTodo: (text: string) => void
    deleteTodo: (id: string) => void
    toggleTodo: (id: string) => void
}
// useTodoStore is a function that returns a store 
export const useTodoStore = create<TodoStore>()(
    persist(
        (set) => ({
            todos: [],
            addTodo: (text) =>
                set((state) => ({
                    todos: [
                        ...state.todos,
                        { id: crypto.randomUUID(), text, completed: false },
                    ],
                })),
            deleteTodo: (id) =>
                set((state) => ({
                    todos: state.todos.filter((todo) => todo.id != id),
                })),
            toggleTodo: (id) =>
                set((state) => ({
                    todos: state.todos.map((todo) =>
                        todo.id === id ? { ...todo, completed: !todo.completed } : todo
                    ),
                })),
        }),
        {
            name: 'todo-storage',
        }
    )
)

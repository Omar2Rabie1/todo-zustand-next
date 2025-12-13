import TodoInput from "@/components/TodoInput";
import TodoList from "@/components/TodoList";

export default function Home() {
    return <>
    
         <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-purple-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 px-4">
  <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 flex flex-col gap-6">
    
    <h1 className="text-3xl font-extrabold text-center text-white">
       Todo List
    </h1>

    <TodoInput />
    <TodoList />

  </div>
</main>

    
    </>

  
}

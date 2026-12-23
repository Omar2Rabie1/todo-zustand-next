# Todo App (Next.js + Zustand)

A todo list where Zustand holds all the state, inside a Next.js App Router project.

**Live demo:** https://todo-zustand-next.vercel.app

## Features

- Add a task from an input at the top
- Mark a task as done and delete it
- One Zustand store (`src/store/useTodoStore.ts`) feeding the list, the items and the input

## Tech

Next.js, React, TypeScript, Zustand, Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

## Structure

```
src/app/          routes and layout
src/components/   TodoInput, TodoItem, TodoList
src/store/        useTodoStore
```

"use client";

import { useEffect, useMemo, useState } from "react";
import { addTodo, clearCompleted, deleteTodo, toggleTodo } from "./actions";
import { TodoFilter } from "@/components/TodoFilter";
import { TodoForm } from "@/components/TodoForm";
import { TodoList } from "@/components/TodoList";
import type { Todo, TodoFilterValue } from "@/types/todo";

const STORAGE_KEY = "momentum-todos";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<TodoFilterValue>("all");
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let isCurrent = true;

    Promise.resolve().then(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved && isCurrent) setTodos(JSON.parse(saved) as Todo[]);
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      } finally {
        if (isCurrent) setIsHydrated(true);
      }
    });

    return () => {
      isCurrent = false;
    };
  }, []);

  useEffect(() => {
    if (isHydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos, isHydrated]);

  const filteredTodos = useMemo(() => todos.filter((todo) => filter === "all" || (filter === "active" ? !todo.completed : todo.completed)), [filter, todos]);
  const pendingCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.length - pendingCount;

  async function handleAdd(title: string) {
    const todo = await addTodo(title);
    setTodos((current) => [todo, ...current]);
  }

  async function handleToggle(id: string, completed: boolean) {
    const result = await toggleTodo(id, completed);
    setTodos((current) => current.map((todo) => todo.id === result.id ? { ...todo, completed: result.completed } : todo));
  }

  async function handleDelete(id: string) {
    const result = await deleteTodo(id);
    setTodos((current) => current.filter((todo) => todo.id !== result.id));
  }

  async function handleClearCompleted() {
    const result = await clearCompleted(todos.filter((todo) => todo.completed).map((todo) => todo.id));
    const deletedIds = new Set(result.ids);
    setTodos((current) => current.filter((todo) => !deletedIds.has(todo.id)));
  }

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-10 sm:px-6 sm:py-16">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-300/30 blur-3xl dark:bg-indigo-900/20" />
      <section className="mx-auto max-w-3xl">
        <header className="mb-8 text-center">
          <div className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border border-indigo-100 bg-white/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 shadow-sm backdrop-blur dark:border-indigo-900 dark:bg-slate-900/70 dark:text-indigo-300"><span className="size-2 rounded-full bg-indigo-500" />Productividad diaria</div>
          <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">Haz que hoy cuente.</h1>
          <p className="mx-auto mt-3 max-w-md text-slate-500 dark:text-slate-400">Organiza tus ideas, enfócate en lo importante y disfruta cada tarea completada.</p>
        </header>

        <div className="rounded-[2rem] border border-white/80 bg-white/85 p-5 shadow-2xl shadow-slate-300/40 backdrop-blur-xl sm:p-8 dark:border-slate-800 dark:bg-slate-950/75 dark:shadow-black/30">
          <TodoForm onAdd={handleAdd} />
          <div className="my-7">
            {!isHydrated ? <div className="grid min-h-64 place-items-center"><span className="size-7 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" aria-label="Cargando tareas" /></div> : <TodoList todos={filteredTodos} hasTodos={todos.length > 0} onToggle={handleToggle} onDelete={handleDelete} />}
          </div>
          <TodoFilter filter={filter} pendingCount={pendingCount} completedCount={completedCount} onFilterChange={setFilter} onClearCompleted={handleClearCompleted} />
        </div>
        <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-600">Tus tareas se guardan automáticamente en este dispositivo.</p>
      </section>
    </main>
  );
}

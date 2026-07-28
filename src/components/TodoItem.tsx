"use client";

import { useTransition } from "react";
import type { Todo } from "@/types/todo";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const dateFormatter = new Intl.DateTimeFormat("es", { day: "numeric", month: "short", year: "numeric" });

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <li className={`group flex items-center gap-3 rounded-2xl border p-4 transition-all duration-300 ${todo.completed ? "border-emerald-100 bg-emerald-50/60 dark:border-emerald-900/50 dark:bg-emerald-950/20" : "border-slate-200/80 bg-white hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md dark:border-slate-700/80 dark:bg-slate-900/70 dark:hover:border-indigo-800"} ${isPending ? "opacity-60" : ""}`}>
      <label className="relative grid size-6 shrink-0 cursor-pointer place-items-center">
        <input
          type="checkbox"
          checked={todo.completed}
          disabled={isPending}
          onChange={() => startTransition(() => onToggle(todo.id, !todo.completed))}
          className="peer size-6 appearance-none rounded-lg border-2 border-slate-300 transition checked:border-indigo-600 checked:bg-indigo-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200 dark:border-slate-600 dark:focus-visible:ring-indigo-900"
          aria-label={`Marcar ${todo.title} como ${todo.completed ? "pendiente" : "completada"}`}
        />
        <svg className="pointer-events-none absolute size-4 scale-50 text-white opacity-0 transition peer-checked:scale-100 peer-checked:opacity-100" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 10 3 3 7-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </label>

      <div className="min-w-0 flex-1">
        <p className={`break-words font-medium transition ${todo.completed ? "text-slate-400 line-through decoration-2 dark:text-slate-500" : "text-slate-800 dark:text-slate-100"}`}>{todo.title}</p>
        <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">Creada el {dateFormatter.format(new Date(todo.createdAt))}</p>
      </div>

      <button
        type="button"
        disabled={isPending}
        onClick={() => startTransition(() => onDelete(todo.id))}
        className="grid size-10 shrink-0 place-items-center rounded-xl text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-100 disabled:cursor-wait dark:hover:bg-rose-950/40 dark:hover:text-rose-400 dark:focus-visible:ring-rose-950"
        aria-label={`Eliminar ${todo.title}`}
      >
        <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </li>
  );
}

"use client";

import { FormEvent, useState, useTransition } from "react";

interface TodoFormProps {
  onAdd: (title: string) => Promise<void>;
}

export function TodoForm({ onAdd }: TodoFormProps) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedTitle = title.trim();

    if (!normalizedTitle) {
      setError("Escribe una tarea antes de añadirla.");
      return;
    }

    setError("");
    startTransition(async () => {
      try {
        await onAdd(normalizedTitle);
        setTitle("");
      } catch {
        setError("No pudimos añadir la tarea. Inténtalo de nuevo.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2" noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="new-todo">Nueva tarea</label>
        <input
          id="new-todo"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            if (error) setError("");
          }}
          disabled={isPending}
          maxLength={120}
          placeholder="¿Qué necesitas hacer?"
          className="h-13 min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white/80 px-4 text-[15px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-indigo-500 dark:focus:ring-indigo-950"
          aria-describedby={error ? "todo-error" : undefined}
          aria-invalid={Boolean(error)}
        />
        <button
          type="submit"
          disabled={isPending || !title.trim()}
          className="flex h-13 items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-6 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-500 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <span className="text-xl leading-none">＋</span>}
          {isPending ? "Añadiendo…" : "Añadir tarea"}
        </button>
      </div>
      {error && <p id="todo-error" role="alert" className="px-1 text-sm text-rose-600 dark:text-rose-400">{error}</p>}
    </form>
  );
}

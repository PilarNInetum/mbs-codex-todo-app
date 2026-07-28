"use client";

import { useTransition } from "react";
import type { TodoFilterValue } from "@/types/todo";

interface TodoFilterProps {
  filter: TodoFilterValue;
  pendingCount: number;
  completedCount: number;
  onFilterChange: (filter: TodoFilterValue) => void;
  onClearCompleted: () => Promise<void>;
}

const filters: { label: string; value: TodoFilterValue }[] = [{ label: "Todas", value: "all" }, { label: "Pendientes", value: "active" }, { label: "Completadas", value: "completed" }];

export function TodoFilter({ filter, pendingCount, completedCount, onFilterChange, onClearCompleted }: TodoFilterProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex flex-col gap-4 border-t border-slate-100 pt-5 dark:border-slate-800 lg:flex-row lg:items-center lg:justify-between">
      <p className="text-sm text-slate-500 dark:text-slate-400"><span className="font-bold text-indigo-600 dark:text-indigo-400">{pendingCount}</span> {pendingCount === 1 ? "tarea pendiente" : "tareas pendientes"}</p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="grid grid-cols-3 rounded-xl bg-slate-100 p-1 dark:bg-slate-800" role="group" aria-label="Filtrar tareas">
          {filters.map(({ label, value }) => <button key={value} type="button" onClick={() => onFilterChange(value)} aria-pressed={filter === value} className={`rounded-lg px-3 py-2 text-xs font-semibold transition sm:text-sm ${filter === value ? "bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-300" : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100"}`}>{label}</button>)}
        </div>
        <button type="button" disabled={!completedCount || isPending} onClick={() => startTransition(onClearCompleted)} className="rounded-xl px-3 py-2 text-sm font-medium text-slate-500 transition hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-400 dark:hover:bg-rose-950/30 dark:hover:text-rose-400">{isPending ? "Limpiando…" : "Limpiar completadas"}</button>
      </div>
    </div>
  );
}

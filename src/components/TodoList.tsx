import type { Todo } from "@/types/todo";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  hasTodos: boolean;
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function TodoList({ todos, hasTodos, onToggle, onDelete }: TodoListProps) {
  if (!todos.length) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-slate-50/60 px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900/30">
        <div className="mb-4 grid size-16 place-items-center rounded-2xl bg-indigo-50 text-indigo-500 shadow-sm dark:bg-indigo-950/60 dark:text-indigo-400">
          <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="3" /><path d="m8 9 1.5 1.5L12 8m2 2h2M8 15h8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <h2 className="font-semibold text-slate-800 dark:text-slate-100">{hasTodos ? "No hay tareas en este filtro" : "Tu lista está lista"}</h2>
        <p className="mt-1 max-w-xs text-sm leading-6 text-slate-500 dark:text-slate-400">{hasTodos ? "Prueba con otra vista para encontrar tus tareas." : "Añade tu primera tarea y empieza a convertir planes en logros."}</p>
      </div>
    );
  }

  return <ul className="space-y-3" aria-live="polite">{todos.map((todo) => <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />)}</ul>;
}

"use server";

import type { Todo } from "@/types/todo";

const wait = () => new Promise((resolve) => setTimeout(resolve, 180));

/**
 * These actions model the server boundary. A database can replace the returned
 * values later without changing the client component contracts.
 */
export async function addTodo(title: string): Promise<Todo> {
  const normalizedTitle = title.trim();

  if (!normalizedTitle) {
    throw new Error("La tarea necesita un título.");
  }

  await wait();
  return {
    id: crypto.randomUUID(),
    title: normalizedTitle,
    completed: false,
    createdAt: new Date().toISOString(),
  };
}

export async function toggleTodo(id: string, completed: boolean): Promise<{ id: string; completed: boolean }> {
  await wait();
  return { id, completed };
}

export async function deleteTodo(id: string): Promise<{ id: string }> {
  await wait();
  return { id };
}

export async function clearCompleted(ids: string[]): Promise<{ ids: string[] }> {
  await wait();
  return { ids };
}

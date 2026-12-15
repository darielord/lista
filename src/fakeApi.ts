import type { ApiError, Result, Todo } from "./types";

let todos: Todo[] = [
  { id: 1, title: "Comprar pan", done: false },
  { id: 2, title: "Estudiar TypeScript", done: false },
  { id: 3, title: "Escribir", done: false },
];

let nextId = 4;

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve();
    }, ms),
  );
}

export function maybeFail(): ApiError | null {
  if (Math.random() < 0.3) {
    if (Math.random() < 0.5) {
      return { kind: "network" };
    } else {
      return { kind: "server", status: 500 };
    }
  }
  return null;
}

export async function fetchTodos(): Promise<Result<Todo[], ApiError>> {
  await delay(800);
  const error = maybeFail();

  if (error !== null) {
    return { ok: false, error };
  } else {
    return { ok: true, value: todos };
  }
}

export async function createTodo(
  title: string,
): Promise<Result<Todo, ApiError>> {
  await delay(500);
  const error = maybeFail();
  if (error !== null) {
    return { ok: false, error };
  }

  const todo: Todo = { id: nextId, title, done: false };

  nextId++;
  todos = [...todos, todo];

  return { ok: true, value: todo };
}

export async function toggleTodo(id: number): Promise<Result<Todo, ApiError>> {
  await delay(500);
  const error = maybeFail();

  if (error !== null) {
    return { ok: false, error };
  }

  const found = todos.find((t) => t.id === id);

  if (found === undefined) {
    return { ok: false, error: { kind: "notFound", id } };
  }

  const updated: Todo = { ...found, done: !found.done };

  todos = todos.map((t) => (t.id === id ? updated : t));

  return { ok: true, value: updated };
}

export async function deleteTodo(
  id: number,
): Promise<Result<number, ApiError>> {
  await delay(500);

  const error = maybeFail();

  if (error !== null) {
    return { ok: false, error };
  }

  const found = todos.find((t) => t.id === id);

  if (found === undefined) {
    return { ok: false, error: { kind: "notFound", id } };
  }

  todos = todos.filter((d) => d.id !== id);

  return { ok: true, value: id };
}

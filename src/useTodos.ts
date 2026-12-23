import { useEffect, useState } from "react";
import type { RequestState } from "./types";
import { createTodo, deleteTodo, fetchTodos, toggleTodo } from "./fakeApi";

import { type ApiError } from "./types";

import { type Todo } from "./types";

export function useTodos() {
  const [state, setState] = useState<RequestState<Todo[], ApiError>>({
    status: "loading",
  });

  const [pendingId, setPendingId] = useState<number | null>(null);

  function flipDone(id: number) {
    setState((prev) =>
      prev.status === "success"
        ? {
            status: "success",
            data: prev.data.map((p) =>
              p.id === id ? { ...p, done: !p.done } : p,
            ),
          }
        : prev,
    );
  }

  function toggle(id: number) {
    setPendingId(id);
    flipDone(id);
    toggleTodo(id).then((result) => {
      setPendingId(null);
      if (result.ok) {
        setState((prev) =>
          prev.status === "success"
            ? {
                status: "success",
                data: prev.data.map((p) =>
                  p.id === result.value.id ? result.value : p,
                ),
              }
            : prev,
        );
      } else {
        flipDone(id);
      }
    });
  }

  function remove(id: number) {
    deleteTodo(id).then((result) => {
      if (result.ok) {
        setState((prev) =>
          prev.status === "success"
            ? {
                status: "success",
                data: prev.data.filter((f) => f.id !== result.value),
              }
            : prev,
        );
      }
    });
  }

  function add(title: string) {
    createTodo(title).then((result) => {
      if (result.ok) {
        setState((prev) =>
          prev.status === "success"
            ? { status: "success", data: [...prev.data, result.value] }
            : prev,
        );
      }
    });
  }

  function retry() {
    setState({ status: "loading" });

    fetchTodos().then((result) => {
      if (result.ok) {
        setState({ status: "success", data: result.value });
      } else {
        setState({ status: "error", error: result.error });
      }
    });
  }

  useEffect(() => {
    let cancelled = false;

    fetchTodos().then((result) => {
      if (cancelled) return;
      if (result.ok) {
        setState({ status: "success", data: result.value });
      } else {
        setState({ status: "error", error: result.error });
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return { state, add, toggle, remove, retry, pendingId };
}

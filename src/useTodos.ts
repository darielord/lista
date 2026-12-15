import { useEffect, useState } from "react";
import type { RequestState } from "./types";
import { fetchTodos } from "./fakeApi";

import { type ApiError } from "./types";

import { type Todo } from "./types";

export function useTodos() {
  const [state, setState] = useState<RequestState<Todo[], ApiError>>({
    status: "idle",
  });

  useEffect(() => {
    setState({ status: "loading" });

    fetchTodos().then((result) => {
      if (result.ok) {
        setState({ status: "success", data: result.value });
      } else {
        setState({ status: "error", error: result.error });
      }
    });
  }, []);

  return state;
}

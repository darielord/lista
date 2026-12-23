import "./App.css";
import { useTodos } from "./useTodos";
import { TodoForm } from "./TodoForm";
import type { ApiError } from "./types";
import { useState } from "react";
import { type Todo } from "./types";

function errorMessage(error: ApiError): string {
  switch (error.kind) {
    case "network":
      return "No hay conexion";
    case "server":
      return `Server fallo ${error.status}`;

    case "notFound":
      return `No encontre tarea ${error.id}`;

    default: {
      const erroritos: never = error;
      throw new Error(`${erroritos}`);
    }
  }
}

export type Filter = "all" | "done" | "pending";

export function matchesFilter(todo: Todo, filter: Filter): boolean {
  switch (filter) {
    case "all":
      return true;

    case "done":
      return todo.done;

    case "pending":
      return !todo.done;
  }
}

function App() {
  const { state, add, toggle, remove, retry, pendingId } = useTodos();

  const [filter, setFilter] = useState<Filter>("all");
  switch (state.status) {
    case "idle":
      return <p> {"Cargando..."} </p>;

    case "loading":
      return <p> {"Cargando..."} </p>;

    case "success":
      return (
        <>
          <TodoForm onAdd={add} />
          <button onClick={() => setFilter("all")}>Todas </button>
          <button onClick={() => setFilter("pending")}>Pendientes </button>

          <button onClick={() => setFilter("done")}>Hechas </button>

          <p> {`Pendientes: ${state.data}`} </p>

          <ul>
            {state.data
              .filter((todo) => matchesFilter(todo, filter))
              .map((todo) => (
                <li
                  style={{
                    textDecoration: todo.done ? "line-through" : "none",
                  }}
                  key={todo.id}
                >
                  {todo.title}{" "}
                  <button
                    onClick={() => toggle(todo.id)}
                    disabled={pendingId === todo.id}
                  >
                    {" "}
                    Alternar{" "}
                  </button>{" "}
                  <button onClick={() => remove(todo.id)}> Borrar </button>{" "}
                </li>
              ))}
          </ul>
        </>
      );

    case "error":
      return (
        <>
          <p> {errorMessage(state.error)} </p>
          <button onClick={() => retry()}> Reintentar </button>
        </>
      );

    default: {
      const exhaustive: never = state;

      throw new Error(`${exhaustive}`);
    }
  }
}

export default App;

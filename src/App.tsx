import "./App.css";
import { useTodos } from "./useTodos";
import { TodoForm } from "./TodoForm";
import type { ApiError } from "./types";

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

function App() {
  const { state, add, toggle, remove, retry, pendingId } = useTodos();

  switch (state.status) {
    case "idle":
      return <p> {"Cargando..."} </p>;

    case "loading":
      return <p> {"Cargando..."} </p>;

    case "success":
      return (
        <>
          <TodoForm onAdd={add} />
          <ul>
            {state.data.map((todo) => (
              <li
                style={{ textDecoration: todo.done ? "line-through" : "none" }}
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

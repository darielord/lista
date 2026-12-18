import "./App.css";
import { useTodos } from "./useTodos";
import { TodoForm } from "./TodoForm";

function App() {
  const { state, add, toggle, remove } = useTodos();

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
                <button onClick={() => toggle(todo.id)}> Alternar </button>{" "}
                <button onClick={() => remove(todo.id)}> Borrar </button>{" "}
              </li>
            ))}
          </ul>
        </>
      );

    case "error":
      switch (state.error.kind) {
        case "network":
          return <p> {"No hay conexion"} </p>;
        case "server":
          return <p> {`Server fallo ${state.error.status}`} </p>;

        case "notFound":
          return <p> {`No encontre tarea ${state.error.id}`} </p>;

        default: {
          const erroritos: never = state.error;
          throw new Error(`${erroritos}`);
        }
      }

    default: {
      const exhaustive: never = state;

      throw new Error(`${exhaustive}`);
    }
  }
}

export default App;

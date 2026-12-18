import "./App.css";
import { useTodos } from "./useTodos";
import { TodoForm } from "./TodoForm";

function App() {
  const { state, add } = useTodos();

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
            {state.data.map((el) =>
              el.done ? (
                <li style={{ textDecoration: "line-through" }} key={el.id}>
                  {" "}
                  {el.title}{" "}
                </li>
              ) : (
                <li key={el.id}> {el.title} </li>
              ),
            )}{" "}
          </ul>
        </>
      );

    case "error":
      return <p> {state.error.kind} </p>;

    default: {
      const exhaustive: never = state;

      throw new Error(`${exhaustive}`);
    }
  }
}

export default App;

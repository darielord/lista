import "./App.css";
import { useTodos } from "./useTodos";

function App() {
  const state = useTodos();

  switch (state.status) {
    case "idle":
      return <p> {"Cargando..."} </p>;

    case "loading":
      return <p> {"Cargando..."} </p>;

    case "success":
      return <p> {state.data.length} </p>;

    case "error":
      return <p> {state.error.kind} </p>;

    default: {
      const exhaustive: never = state;

      throw new Error(`${exhaustive}`);
    }
  }
}

export default App;

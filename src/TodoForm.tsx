import { useState } from "react";

export function TodoForm({ onAdd }: { onAdd: (title: string) => void }) {
  const [text, setText] = useState<string>("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (text.trim() === "") {
          return;
        }

        onAdd(text);
        setText("");
      }}
    >
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit"> Agregar </button>
    </form>
  );
}

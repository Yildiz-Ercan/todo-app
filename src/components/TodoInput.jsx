import { useState } from "react";
import Button from "./Button";

function TodoInput({ onAddTodo }) {
  const [content, setContent] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedContent = content.trim();
    if (!trimmedContent) return;

    onAddTodo(trimmedContent);
    setContent("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="new-todo">
        Neues Todo
      </label>
      <input
        id="new-todo"
        type="text"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Was möchtest du erledigen?"
      />
      <Button type="submit">Hinzufügen</Button>
    </form>
  );
}

export default TodoInput;

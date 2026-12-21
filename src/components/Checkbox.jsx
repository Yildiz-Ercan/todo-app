function Checkbox({ todo, onChange }) {
  function handleChange(event) {
    onChange(todo.id, event.target.checked);
  }

  return (
    <div>
      <input
        id={todo.id}
        type="checkbox"
        checked={todo.done}
        onChange={handleChange}
      />
      <label
        className={todo.done ? "todo-label todo-label--done" : "todo-label"}
        htmlFor={todo.id}
      >
        {todo.content}
      </label>
    </div>
  );
}

export default Checkbox;

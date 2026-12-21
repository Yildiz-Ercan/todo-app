import Button from "./Button";
import Checkbox from "./Checkbox";

function Todo({ todo, onChangeCheckbox, onDeleteTodo }) {
  return (
    <li className="todo-item">
      <Checkbox todo={todo} onChange={onChangeCheckbox} />
      <Button onClick={() => onDeleteTodo(todo.id)}>Löschen</Button>
    </li>
  );
}

export default Todo;

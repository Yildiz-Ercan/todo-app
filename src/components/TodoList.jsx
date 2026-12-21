import Todo from "./Todo";

function TodoList({ todos, onChangeCheckbox, onDeleteTodo }) {
  if (todos.length === 0) {
    return <p>Noch keine Todos.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <Todo
          key={todo.id}
          todo={todo}
          onChangeCheckbox={onChangeCheckbox}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;

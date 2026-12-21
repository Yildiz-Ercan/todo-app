import { useState } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

function TodoWrapper() {
  const [todos, setTodos] = useState([]);

  function handleAddTodo(content) {
    setTodos((currentTodos) => [
      ...currentTodos,
      {
        id: crypto.randomUUID(),
        content,
        done: false,
      },
    ]);
  }

  function handleChangeCheckbox(todoId, checked) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === todoId ? { ...todo, done: checked } : todo,
      ),
    );
  }

  function handleDeleteTodo(todoId) {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== todoId),
    );
  }

  return (
    <main className="todo-app">
      <h1>Meine Todos</h1>
      <TodoInput onAddTodo={handleAddTodo} />
      <TodoList
        todos={todos}
        onChangeCheckbox={handleChangeCheckbox}
        onDeleteTodo={handleDeleteTodo}
      />
    </main>
  );
}

export default TodoWrapper;

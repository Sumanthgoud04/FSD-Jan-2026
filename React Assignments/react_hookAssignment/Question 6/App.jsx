import { useCallback, useState } from "react";
import TodoItem from "./ToDoItem";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (todo.trim() === "") return;

    setTodos((previousTodos) => [
      ...previousTodos,
      {
        id: Date.now(),
        text: todo,
      },
    ]);

    setTodo("");
  };

  /*
    Using the functional form of setState gives us
    the latest todos automatically.

    Therefore, we don't need "todos" in the dependency array.

    If we used "todos" directly,
    the function would change whenever todos changed,
    causing React.memo children to re-render unnecessarily.
  */
  const deleteTodo = useCallback((id) => {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id)
    );
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Q6 - Todo List</h1>

      <input
        type="text"
        value={todo}
        placeholder="Enter Todo"
        onChange={(e) => setTodo(e.target.value)}
      />

      <button onClick={addTodo}>
        Add Todo
      </button>

      <hr />

      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={deleteTodo}
        />
      ))}
    </div>
  );
}

export default App;
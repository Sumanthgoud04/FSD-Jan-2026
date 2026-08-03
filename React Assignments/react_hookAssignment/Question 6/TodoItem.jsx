import React from "react";

const TodoItem = React.memo(({ todo, onDelete }) => {
  console.log("Todo Rendered:", todo.text);

  return (
    <div style={{ marginBottom: "10px" }}>
      <span>{todo.text}</span>

      <button
        onClick={() => onDelete(todo.id)}
        style={{ marginLeft: "10px" }}
      >
        Delete
      </button>
    </div>
  );
});

export default TodoItem;
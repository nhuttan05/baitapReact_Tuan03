import React from "react";

const TodoItem = React.memo(({ todo, onDelete, onToggle }) => { 
  console.log("%c render item", "color: orange", todo.id);

  return (
    <li className={`todo-item ${todo.completed ? "done" : ""}`}>
      <span onClick={() => onToggle(todo.id)}>{todo.text}</span>
      <button onClick={() => onDelete(todo.id)}>Xóa</button>
    </li>
  );
});

export default TodoItem;
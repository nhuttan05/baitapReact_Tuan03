import React from "react";
import TodoItem from "./TodoItem";

const TodoList = React.memo(({ todos, onDelete, onToggle }) => {
  console.log("%c render List Container", "color: blue");
  
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  );
});

export default TodoList;
import React, { useState, useCallback } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";
import "./TodoApp.css";

const TodoApp = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: "Học React Memo", completed: false },
    { id: 2, text: "Học useCallback", completed: false },
  ]); 
  
  const handleAddTodo = useCallback((text) => {
    setTodos((prev) => [...prev, { id: Date.now(), text, completed: false }]);
  }, []);

  const handleDelete = useCallback((id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  const handleToggle = useCallback((id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  return (
    <div className="todo-container">
      <h2>Bài tập 04: Todo Performance</h2>
      <TodoInput onAdd={handleAddTodo} />
      <TodoList 
        todos={todos} 
        onDelete={handleDelete} 
        onToggle={handleToggle} 
      />
    </div>
  );
};

export default TodoApp;
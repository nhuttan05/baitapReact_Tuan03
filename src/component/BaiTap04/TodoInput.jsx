import React, { useState } from "react";

const TodoInput = React.memo(({ onAdd }) => {
  const [text, setText] = useState("");
  console.log("%c render Input", "color: green");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Thêm việc cần làm..."
      />
      <button type="submit">Thêm</button>
    </form>
  );
});

export default TodoInput;
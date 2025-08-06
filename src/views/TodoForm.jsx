// src/views/TodoForm.jsx
import React, { useState, useEffect } from 'react';

export default function TodoForm({ onSubmit, editingTodo, onCancel }) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (editingTodo) {
      setText(editingTodo.text);
    } else {
      setText('');
    }
  }, [editingTodo]);

  const handleSubmit = e => {
    e.preventDefault();
    if (text.trim()) {
      onSubmit(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add or edit a to-do"
      />
      <button type="submit">{editingTodo ? 'Update' : 'Add'}</button>
      {editingTodo && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}

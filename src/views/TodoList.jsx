// src/views/TodoList.jsx
import React from 'react';

export default function TodoList({ todos, onEdit, onDelete, onToggle }) {
  return (
    <ul className="todo-list">
      {todos.map(todo => (
        <li key={todo.id} className={todo.completed ? 'completed' : ''}>
          <span onClick={() => onToggle(todo.id)} style={{ cursor: 'pointer' }}>
            {todo.text}
          </span>
          <button onClick={() => onEdit(todo)}>Edit</button>
          <button onClick={() => onDelete(todo.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

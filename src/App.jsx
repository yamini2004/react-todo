
import React, { useState } from 'react';
import TodoController from './controllers/todoController';
import TodoList from './views/TodoList';
import TodoForm from './views/TodoForm';
import './App.css';

function App() {
  const [todos, setTodos] = useState(TodoController.getTodos());
  const [editingTodo, setEditingTodo] = useState(null);

  const handleAdd = (text) => {
    if (editingTodo) {
      handleUpdate(editingTodo.id, { text });
      setEditingTodo(null);
    } else {
      setTodos(TodoController.addTodo(text));
    }
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
  };

  const handleUpdate = (id, updates) => {
    setTodos(TodoController.updateTodo(id, updates));
    setEditingTodo(null);
  };

  const handleDelete = (id) => {
    setTodos(TodoController.deleteTodo(id));
    if (editingTodo && editingTodo.id === id) setEditingTodo(null);
  };

  const handleToggle = (id) => {
    const todo = todos.find(t => t.id === id);
    if (todo) {
      setTodos(TodoController.updateTodo(id, { completed: !todo.completed }));
    }
  };

  const handleCancel = () => {
    setEditingTodo(null);
  };

  return (
    <div className="app-container">
      <h1>To-Do App</h1>
      <TodoForm
        onSubmit={handleAdd}
        editingTodo={editingTodo}
        onCancel={handleCancel}
      />
      <TodoList
        todos={todos}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />
    </div>
  );
}

export default App;

// src/models/todoModel.js

export default class TodoModel {
  static STORAGE_KEY = 'todos';

  static getTodos() {
    const todos = localStorage.getItem(TodoModel.STORAGE_KEY);
    return todos ? JSON.parse(todos) : [];
  }

  static saveTodos(todos) {
    localStorage.setItem(TodoModel.STORAGE_KEY, JSON.stringify(todos));
  }

  static addTodo(todo) {
    const todos = TodoModel.getTodos();
    todos.push(todo);
    TodoModel.saveTodos(todos);
    return todos;
  }

  static updateTodo(updatedTodo) {
    let todos = TodoModel.getTodos();
    todos = todos.map(todo => todo.id === updatedTodo.id ? updatedTodo : todo);
    TodoModel.saveTodos(todos);
    return todos;
  }

  static deleteTodo(id) {
    let todos = TodoModel.getTodos();
    todos = todos.filter(todo => todo.id !== id);
    TodoModel.saveTodos(todos);
    return todos;
  }
}

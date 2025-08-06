// src/controllers/todoController.js
import TodoModel from '../models/todoModel';

export default class TodoController {
  static getTodos() {
    return TodoModel.getTodos();
  }

  static addTodo(text) {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false
    };
    return TodoModel.addTodo(newTodo);
  }

  static updateTodo(id, updates) {
    const todos = TodoModel.getTodos();
    const todo = todos.find(t => t.id === id);
    if (!todo) return todos;
    const updatedTodo = { ...todo, ...updates };
    return TodoModel.updateTodo(updatedTodo);
  }

  static deleteTodo(id) {
    return TodoModel.deleteTodo(id);
  }
}

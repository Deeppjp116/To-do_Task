import React, { useState, useRef } from 'react';
import './Todo.css';
import TodoList from './TodoList';
import TodoForm from './TodoForm';

// Main Todo Component
const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!description.trim()) {
      newErrors.description = 'Description is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAdd = () => {
    if (validateForm()) {
      const newTodo = {
        id: Date.now(),
        title: title.trim(),
        description: description.trim(),
        createdAt: new Date().toLocaleDateString(),
      };
      setTodos([...todos, newTodo]);
      resetForm();
    }
  };

  const handleEdit = (todo) => {
    setEditingId(todo.id);
    setTitle(todo.title);
    setDescription(todo.description);
    setErrors({});
  };

  const handleUpdate = () => {
    if (validateForm()) {
      setTodos(
        todos.map((todo) =>
          todo.id === editingId
            ? { ...todo, title: title.trim(), description: description.trim() }
            : todo
        )
      );
      resetForm();
    }
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    if (editingId === id) {
      resetForm();
    }
  };

  const handleReorder = (newTodos) => {
    setTodos(newTodos);
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setEditingId(null);
    setErrors({});
  };

  const handleCancel = () => {
    resetForm();
  };

  return (
    <div className='todo-container'>
      <h1 className='todo-header'>Todo List</h1>

      <TodoForm
        title={title}
        setTitle={setTitle}
        description={description}
        setDescription={setDescription}
        editingId={editingId}
        errors={errors}
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        onCancel={handleCancel}
      />

      <TodoList
        todos={todos}
        editingId={editingId}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onReorder={handleReorder}
      />
    </div>
  );
};

export default Todo;

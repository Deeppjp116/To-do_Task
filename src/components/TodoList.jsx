import { useRef, useState } from 'react';

const TodoList = ({ todos, editingId, onEdit, onDelete, onReorder }) => {
  const [draggedItem, setDraggedItem] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);
  const dragCounter = useRef(0);

  const handleDragStart = (e, todo, index) => {
    setDraggedItem({ todo, index });
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', e.target.outerHTML);
    e.target.style.opacity = '0.5';
  };

  const handleDragEnd = (e) => {
    e.target.style.opacity = '1';
    setDraggedItem(null);
    setDragOverIndex(null);
    dragCounter.current = 0;
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDragEnter = (e, index) => {
    e.preventDefault();
    dragCounter.current++;
    setDragOverIndex(index);
  };

  const handleDragLeave = (e) => {
    dragCounter.current--;
    if (dragCounter.current === 0) {
      setDragOverIndex(null);
    }
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    dragCounter.current = 0;
    setDragOverIndex(null);

    if (draggedItem && draggedItem.index !== dropIndex) {
      const newTodos = [...todos];
      const draggedTodo = newTodos[draggedItem.index];
      newTodos.splice(draggedItem.index, 1);
      newTodos.splice(dropIndex, 0, draggedTodo);
      onReorder(newTodos);
    }

    setDraggedItem(null);
  };

  return (
    <div className='list-section'>
      <h2 className='list-title'>Tasks ({todos.length})</h2>

      {todos.length === 0 ? (
        <div className='empty-state'>
          <p className='empty-text'>No tasks yet</p>
          <p className='empty-subtext'>
            Add your first task above to get started
          </p>
        </div>
      ) : (
        <div className='task-list'>
          {todos.map((todo, index) => (
            <div
              key={todo.id}
              draggable={!editingId}
              onDragStart={(e) => handleDragStart(e, todo, index)}
              onDragEnd={handleDragEnd}
              onDragOver={handleDragOver}
              onDragEnter={(e) => handleDragEnter(e, index)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, index)}
              className={`task-card ${
                editingId === todo.id ? 'task-card-editing' : ''
              } ${dragOverIndex === index ? 'task-card-drag-over' : ''} ${
                draggedItem?.index === index ? 'task-card-dragging' : ''
              }`}
            >
              <div className='task-content'>
                <div className='task-info'>
                  <h3 className='task-title'>{todo.title}</h3>
                  <p className='task-description'>{todo.description}</p>
                  <p className='task-date'>Created: {todo.createdAt}</p>
                </div>

                <div className='task-actions'>
                  <button
                    onClick={() => onEdit(todo)}
                    className={`btn btn-edit ${
                      editingId && editingId !== todo.id ? 'btn-disabled' : ''
                    }`}
                    disabled={editingId && editingId !== todo.id}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(todo.id)}
                    className='btn btn-delete'
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default TodoList;

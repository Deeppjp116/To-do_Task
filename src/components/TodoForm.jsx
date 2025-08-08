const TodoForm = ({
  title,
  setTitle,
  description,
  setDescription,
  editingId,
  errors,
  onAdd,
  onUpdate,
  onCancel,
}) => {
  return (
    <div className='form-section'>
      <h2 className='form-title'>{editingId ? 'Edit Task' : 'Add New Task'}</h2>

      <div className='input-group'>
        <label className='input-label'>Title *</label>
        <input
          type='text'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={`input-field ${errors.title ? 'input-error' : ''}`}
          placeholder='Enter task title'
        />
        {errors.title && <p className='error-text'>{errors.title}</p>}
      </div>

      <div className='input-group'>
        <label className='input-label'>Description *</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows='3'
          className={`textarea-field ${
            errors.description ? 'input-error' : ''
          }`}
          placeholder='Enter task description'
        />
        {errors.description && (
          <p className='error-text'>{errors.description}</p>
        )}
      </div>

      <div className='button-container'>
        {editingId ? (
          <>
            <button onClick={onUpdate} className='btn btn-update'>
              Update Task
            </button>
            <button onClick={onCancel} className='btn btn-cancel'>
              Cancel
            </button>
          </>
        ) : (
          <button onClick={onAdd} className='btn btn-add'>
            Add Task
          </button>
        )}
      </div>
    </div>
  );
};
export default TodoForm;

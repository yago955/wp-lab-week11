import { useState } from 'react';

const TodoItem = ({ todo, dispatch }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (editText.trim()) {
      dispatch({ type: 'EDIT_TODO', payload: { id: todo.id, text: editText } });
      setIsEditing(false);
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
          id={`todo-${todo.id}`}
        />
        <label htmlFor={`todo-${todo.id}`} className="checkbox-custom"></label>
      </div>

      {isEditing ? (
        <div className="todo-edit">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleEdit()}
            autoFocus
            className="edit-input"
          />
          <button onClick={handleEdit} className="btn-save">Save</button>
          <button onClick={() => setIsEditing(false)} className="btn-cancel">Cancel</button>
        </div>
      ) : (
        <div className="todo-content">
          <span className="todo-text">{todo.text}</span>
          <div className="todo-actions">
            <button 
              onClick={() => setIsEditing(true)} 
              className="btn-icon edit"
              aria-label="Edit"
            >
              ✏️
            </button>
            <button 
              onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })} 
              className="btn-icon delete"
              aria-label="Delete"
            >
              🗑️
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
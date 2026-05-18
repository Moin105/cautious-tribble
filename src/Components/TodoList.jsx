import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addTodo,
  toggleTodo,
  deleteTodo,
  editTodo,
  selectFilteredTodos,
  selectTodoCount,
  selectCompletedCount,
  selectFilter,
  setFilter,
  clearCompleted,
} from '../redux/slices/todosSlice';
import './TodoList.css';

function TodoList() {
  const [input, setInput] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const dispatch = useDispatch();
  const todos = useSelector(selectFilteredTodos);
  const totalCount = useSelector(selectTodoCount);
  const completedCount = useSelector(selectCompletedCount);
  const filter = useSelector(selectFilter);

  const handleAdd = () => {
    if (input.trim()) {
      dispatch(addTodo(input));
      setInput('');
    }
  };

  const handleEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const handleSaveEdit = (id) => {
    if (editText.trim()) {
      dispatch(editTodo({ id, text: editText }));
      setEditId(null);
      setEditText('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <div className="todo-list-container">
      <h2>✅ Redux Todo Manager</h2>

      <div className="stats">
        <span>📊 Total: {totalCount}</span>
        <span>✔️ Completed: {completedCount}</span>
        <span>📝 Pending: {totalCount - completedCount}</span>
      </div>

      <div className="input-section">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add a new todo..."
          className="todo-input"
        />
        <button onClick={handleAdd} className="add-btn">
          Add Todo
        </button>
      </div>

      <div className="filter-section">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => dispatch(setFilter('all'))}
        >
          All ({totalCount})
        </button>
        <button
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => dispatch(setFilter('active'))}
        >
          Active ({totalCount - completedCount})
        </button>
        <button
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => dispatch(setFilter('completed'))}
        >
          Completed ({completedCount})
        </button>
        {completedCount > 0 && (
          <button
            className="clear-btn"
            onClick={() => dispatch(clearCompleted())}
          >
            Clear Completed
          </button>
        )}
      </div>

      <div className="todos-section">
        {todos.length === 0 ? (
          <p className="no-todos">
            {filter === 'completed' ? '✨ No completed todos!' : '📭 No todos yet. Add one to get started!'}
          </p>
        ) : (
          <ul className="todos-list">
            {todos.map((todo) => (
              <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => dispatch(toggleTodo(todo.id))}
                  className="todo-checkbox"
                />
                {editId === todo.id ? (
                  <div className="edit-mode">
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="edit-input"
                      autoFocus
                    />
                    <button
                      className="save-btn"
                      onClick={() => handleSaveEdit(todo.id)}
                    >
                      Save
                    </button>
                    <button
                      className="cancel-btn"
                      onClick={() => setEditId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="todo-content">
                    <span className="todo-text">{todo.text}</span>
                    <span className="todo-time">{todo.createdAt}</span>
                  </div>
                )}
                <div className="todo-actions">
                  {!todo.completed && editId !== todo.id && (
                    <button
                      className="edit-action-btn"
                      onClick={() => handleEdit(todo)}
                      title="Edit"
                    >
                      ✏️
                    </button>
                  )}
                  <button
                    className="delete-btn"
                    onClick={() => dispatch(deleteTodo(todo.id))}
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default TodoList;

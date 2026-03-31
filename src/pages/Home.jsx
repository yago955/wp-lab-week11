import { useReducer, useState } from 'react';
import { todoReducer, initialState } from '../reducers/todoReducer';
import TodoItem from '../components/TodoItem';
import AddTodo from '../components/AddTodo';
import '../styles/Home.css';

const Home = () => {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [filter, setFilter] = useState('all');

  const filteredTodos = state.todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const stats = {
    total: state.todos.length,
    active: state.todos.filter(t => !t.completed).length,
    completed: state.todos.filter(t => t.completed).length
  };

  return (
    <div className="home-page">
      <div className="home-container">
        <header className="home-header">
          <h1 className="page-title">
            <span className="gradient-text">Your Tasks</span>
          </h1>
          <p className="page-subtitle">Organize your life with elegance</p>
        </header>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📋</div>
            <div className="stat-info">
              <span className="stat-number">{stats.total}</span>
              <span className="stat-text">Total Tasks</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⚡</div>
            <div className="stat-info">
              <span className="stat-number">{stats.active}</span>
              <span className="stat-text">Active</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <span className="stat-number">{stats.completed}</span>
              <span className="stat-text">Completed</span>
            </div>
          </div>
        </div>

        <AddTodo dispatch={dispatch} />

        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button 
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>

        <div className="todos-list">
          {filteredTodos.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🎯</div>
              <h3>No tasks found</h3>
              <p>Add a new task to get started</p>
            </div>
          ) : (
            filteredTodos.map(todo => (
              <TodoItem key={todo.id} todo={todo} dispatch={dispatch} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
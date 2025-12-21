import { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './index.css';

const API_URL = 'http://localhost:5000/api/todos';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [editingTodo, setEditingTodo] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  // Fetch all todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  // Clear success message after 3 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  /**
   * Fetch all todos from the server
   */
  const fetchTodos = async () => {
    try {
      setIsLoading(true);
      setError('');
      const response = await fetch(API_URL);
      const data = await response.json();

      if (data.status === 'success') {
        setTodos(data.data);
      } else {
        setError(data.message || 'Failed to fetch todos');
      }
    } catch (err) {
      setError('Failed to connect to server. Make sure it\'s running on port 5000.');
      console.error('Fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Create a new todo
   */
  const handleCreateTodo = async (todoData) => {
    try {
      setIsLoading(true);
      setError('');

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(todoData)
      });

      const data = await response.json();

      if (data.status === 'success') {
        setTodos([data.data, ...todos]);
        setSuccessMessage('Todo created successfully! ✨');
      } else {
        setError(data.message || 'Failed to create todo');
      }
    } catch (err) {
      setError('Failed to create todo');
      console.error('Create error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Update an existing todo
   */
  const handleUpdateTodo = async (todoData) => {
    if (!editingTodo) return;

    try {
      setIsLoading(true);
      setError('');

      const response = await fetch(`${API_URL}/${editingTodo._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(todoData)
      });

      const data = await response.json();

      if (data.status === 'success') {
        setTodos(todos.map(todo => todo._id === editingTodo._id ? data.data : todo));
        setEditingTodo(null);
        setSuccessMessage('Todo updated successfully! 📝');
      } else {
        setError(data.message || 'Failed to update todo');
      }
    } catch (err) {
      setError('Failed to update todo');
      console.error('Update error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Toggle todo completion status
   */
  const handleToggleTodo = async (todoId, completed) => {
    try {
      setError('');

      const response = await fetch(`${API_URL}/${todoId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ completed })
      });

      const data = await response.json();

      if (data.status === 'success') {
        setTodos(todos.map(todo => todo._id === todoId ? data.data : todo));
        setSuccessMessage(completed ? 'Todo completed! 🎉' : 'Todo marked as pending 📝');
      } else {
        setError(data.message || 'Failed to update todo');
      }
    } catch (err) {
      setError('Failed to update todo');
      console.error('Toggle error:', err);
    }
  };

  /**
   * Delete a todo
   */
  const handleDeleteTodo = async (todoId) => {
    if (!window.confirm('Are you sure you want to delete this todo?')) return;

    try {
      setError('');

      const response = await fetch(`${API_URL}/${todoId}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (data.status === 'success') {
        setTodos(todos.filter(todo => todo._id !== todoId));
        setSuccessMessage('Todo deleted successfully! 🗑️');
      } else {
        setError(data.message || 'Failed to delete todo');
      }
    } catch (err) {
      setError('Failed to delete todo');
      console.error('Delete error:', err);
    }
  };

  /**
   * Start editing a todo
   */
  const handleEditTodo = (todo) => {
    setEditingTodo(todo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /**
   * Cancel editing
   */
  const handleCancelEdit = () => {
    setEditingTodo(null);
  };

  /**
   * Handle form submission (create or update)
   */
  const handleFormSubmit = (todoData) => {
    if (editingTodo) {
      handleUpdateTodo(todoData);
    } else {
      handleCreateTodo(todoData);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">📝 My Todo List</h1>
          <p className="text-gray-600">Organize your tasks and boost productivity</p>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg animate-pulse">
            {successMessage}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {/* Form */}
        <TodoForm
          onSubmit={handleFormSubmit}
          initialData={editingTodo}
          isLoading={isLoading}
        />

        {/* Cancel Edit Button */}
        {editingTodo && (
          <div className="mb-4">
            <button
              onClick={handleCancelEdit}
              className="w-full bg-gray-400 hover:bg-gray-500 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
            >
              Cancel Editing
            </button>
          </div>
        )}

        {/* Stats */}
        {todos.length > 0 && (
          <div className="mb-6 grid grid-cols-3 gap-4">
            <div className="bg-white rounded-lg shadow-md p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{todos.length}</div>
              <div className="text-gray-600 text-sm">Total Todos</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4 text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {todos.filter(t => !t.completed).length}
              </div>
              <div className="text-gray-600 text-sm">Pending</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4 text-center">
              <div className="text-2xl font-bold text-green-600">
                {todos.filter(t => t.completed).length}
              </div>
              <div className="text-gray-600 text-sm">Completed</div>
            </div>
          </div>
        )}

        {/* Todo List */}
        <TodoList
          todos={todos}
          onEdit={handleEditTodo}
          onDelete={handleDeleteTodo}
          onToggle={handleToggleTodo}
          isLoading={isLoading}
        />

        {/* Refresh Button */}
        <button
          onClick={fetchTodos}
          disabled={isLoading}
          className="mt-6 w-full bg-indigo-500 hover:bg-indigo-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Refreshing...' : 'Refresh Todos'}
        </button>
      </div>
    </div>
  );
}


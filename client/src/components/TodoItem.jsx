import { formatDate } from '../utils/dateUtils';

export default function TodoItem({ todo, onEdit, onDelete, onToggle, isLoading = false }) {
  return (
    <div className={`p-4 bg-white rounded-lg shadow-md border-l-4 ${todo.completed ? 'border-green-500 opacity-75' : 'border-blue-500'} mb-3 hover:shadow-lg transition-shadow`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggle(todo._id, !todo.completed)}
              disabled={isLoading}
              className="w-5 h-5 text-blue-600 rounded cursor-pointer disabled:cursor-not-allowed"
            />
            <h3 className={`text-lg font-semibold ${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
              {todo.title}
            </h3>
          </div>

          {todo.description && (
            <p className={`ml-8 text-sm ${todo.completed ? 'text-gray-400' : 'text-gray-600'}`}>
              {todo.description}
            </p>
          )}

          <div className="ml-8 mt-2 flex items-center gap-4 text-xs text-gray-500">
            <span>Created: {formatDate(todo.createdAt)}</span>
            {todo.updatedAt !== todo.createdAt && (
              <span>Updated: {formatDate(todo.updatedAt)}</span>
            )}
          </div>
        </div>

        <div className="flex gap-2 ml-4">
          <button
            onClick={() => onEdit(todo)}
            disabled={isLoading}
            className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white text-sm rounded transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(todo._id)}
            disabled={isLoading}
            className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

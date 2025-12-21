import TodoItem from './TodoItem';

export default function TodoList({ todos, onEdit, onDelete, onToggle, isLoading = false }) {
  if (todos.length === 0) {
    return (
      <div className="text-center py-8 bg-white rounded-lg shadow-md">
        <p className="text-gray-500 text-lg">No todos yet. Create one to get started! 🚀</p>
      </div>
    );
  }

  // Separate completed and pending todos
  const pendingTodos = todos.filter(todo => !todo.completed);
  const completedTodos = todos.filter(todo => todo.completed);

  return (
    <div className="space-y-6">
      {/* Pending Todos */}
      {pendingTodos.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            📋 Tasks ({pendingTodos.length})
          </h2>
          <div>
            {pendingTodos.map(todo => (
              <TodoItem
                key={todo._id}
                todo={todo}
                onEdit={onEdit}
                onDelete={onDelete}
                onToggle={onToggle}
                isLoading={isLoading}
              />
            ))}
          </div>
        </div>
      )}

      {/* Completed Todos */}
      {completedTodos.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-500 mb-3">
            ✅ Completed ({completedTodos.length})
          </h2>
          <div>
            {completedTodos.map(todo => (
              <TodoItem
                key={todo._id}
                todo={todo}
                onEdit={onEdit}
                onDelete={onDelete}
                onToggle={onToggle}
                isLoading={isLoading}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

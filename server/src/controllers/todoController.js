import Todo from '../models/Todo.js';

/**
 * Get all todos
 * GET /api/todos
 */
export const getTodos = async (req, res, next) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });

    res.status(200).json({
      status: 'success',
      message: 'Todos retrieved successfully',
      data: todos,
      count: todos.length
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get todo by ID
 * GET /api/todos/:id
 */
export const getTodoById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid todo ID format'
      });
    }

    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({
        status: 'error',
        message: 'Todo not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Todo retrieved successfully',
      data: todo
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create a new todo
 * POST /api/todos
 */
export const createTodo = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    // Validation
    if (!title || title.trim().length === 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Title is required'
      });
    }

    const todo = new Todo({
      title: title.trim(),
      description: description ? description.trim() : ''
    });

    const savedTodo = await todo.save();

    res.status(201).json({
      status: 'success',
      message: 'Todo created successfully',
      data: savedTodo
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update todo by ID
 * PUT /api/todos/:id
 */
export const updateTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    // Validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid todo ID format'
      });
    }

    // Build update object (only include provided fields)
    const updateData = {};
    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description.trim();
    if (completed !== undefined) updateData.completed = completed;

    const todo = await Todo.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    );

    if (!todo) {
      return res.status(404).json({
        status: 'error',
        message: 'Todo not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Todo updated successfully',
      data: todo
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete todo by ID
 * DELETE /api/todos/:id
 */
export const deleteTodo = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid todo ID format'
      });
    }

    const todo = await Todo.findByIdAndDelete(id);

    if (!todo) {
      return res.status(404).json({
        status: 'error',
        message: 'Todo not found'
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Todo deleted successfully',
      data: null
    });
  } catch (error) {
    next(error);
  }
};


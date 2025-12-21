import express from 'express';
import {
  getTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
} from '../controllers/todoController.js';

const router = express.Router();

/**
 * @route   GET /api/todos
 * @desc    Get all todos
 * @access  Public
 */
router.get('/', getTodos);

/**
 * @route   POST /api/todos
 * @desc    Create a new todo
 * @access  Public
 */
router.post('/', createTodo);

/**
 * @route   GET /api/todos/:id
 * @desc    Get todo by ID
 * @param   id - Todo ID
 * @access  Public
 */
router.get('/:id', getTodoById);

/**
 * @route   PUT /api/todos/:id
 * @desc    Update todo by ID
 * @param   id - Todo ID
 * @access  Public
 */
router.put('/:id', updateTodo);

/**
 * @route   DELETE /api/todos/:id
 * @desc    Delete todo by ID
 * @param   id - Todo ID
 * @access  Public
 */
router.delete('/:id', deleteTodo);

export default router;


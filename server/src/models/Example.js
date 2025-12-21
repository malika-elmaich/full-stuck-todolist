import mongoose from 'mongoose';

/**
 * Todo Schema
 * Represents a todo item with title, description, and completion status
 */
const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
      minlength: [1, 'Title must not be empty']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
      default: ''
    },
    completed: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

// Pre-save middleware to update updatedAt field
todoSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Indexes for better query performance
todoSchema.index({ createdAt: -1 });
todoSchema.index({ completed: 1 });

/**
 * Instance Methods
 */

// Mark as completed
todoSchema.methods.markAsCompleted = function() {
  this.completed = true;
  return this.save();
};

// Mark as pending
todoSchema.methods.markAsPending = function() {
  this.completed = false;
  return this.save();
};

// Statics for common queries
todoSchema.statics.findCompleted = function() {
  return this.find({ completed: true });
};

todoSchema.statics.findPending = function() {
  return this.find({ completed: false });
};

// Create model
const Todo = mongoose.model('Todo', todoSchema);

export default Todo;

/**
 * taskController.js
 * Controller functions for the /api/tasks endpoints.
 * Each function handles one HTTP operation and sends the correct status code.
 */

const Task = require('../models/Task');

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Public
const createTask = async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body;

    // --- Request validation ---
    // Title must be present and a non-empty string
    if (title === undefined || title === null || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Title is required and must be a non-empty string',
      });
    }
    if (title.trim().length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Title cannot be longer than 100 characters',
      });
    }
    if (description !== undefined && typeof description !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'description must be a string',
      });
    }
    if (isCompleted !== undefined && typeof isCompleted !== 'boolean') {
      return res.status(400).json({
        success: false,
        message: 'isCompleted must be a boolean (true or false)',
      });
    }
    if (dueDate !== undefined && dueDate !== null && Number.isNaN(Date.parse(dueDate))) {
      return res.status(400).json({
        success: false,
        message: 'dueDate must be a valid date string',
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description,
      isCompleted,
      dueDate,
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all tasks (optionally filtered by completion status)
// @route   GET /api/tasks?completed=true|false
// @access  Public
const getTasks = async (req, res, next) => {
  try {
    const { completed } = req.query;
    const filter = {};

    // Optional query parameter filtering, e.g. /api/tasks?completed=true
    if (completed !== undefined) {
      // Only the exact strings "true" and "false" are accepted
      if (completed !== 'true' && completed !== 'false') {
        return res.status(400).json({
          success: false,
          message: "Invalid 'completed' query parameter. Only 'true' or 'false' is allowed.",
        });
      }
      filter.isCompleted = completed === 'true';
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    // The assignment specifies a direct JSON array as the response
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single task by id
// @route   GET /api/tasks/:id
// @access  Public
const getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Task with id "${req.params.id}" was not found`,
      });
    }

    res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update (partially) an existing task
// @route   PATCH /api/tasks/:id
// @access  Public
const updateTask = async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body;
    const updates = {};

    // Only validate and apply the fields that were actually sent (PATCH semantics)
    if (title !== undefined) {
      if (typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({
          success: false,
          message: 'Title must be a non-empty string',
        });
      }
      if (title.trim().length > 100) {
        return res.status(400).json({
          success: false,
          message: 'Title cannot be longer than 100 characters',
        });
      }
      updates.title = title.trim();
    }
    if (description !== undefined) {
      if (typeof description !== 'string') {
        return res.status(400).json({
          success: false,
          message: 'description must be a string',
        });
      }
      updates.description = description;
    }
    if (isCompleted !== undefined) {
      if (typeof isCompleted !== 'boolean') {
        return res.status(400).json({
          success: false,
          message: 'isCompleted must be a boolean (true or false)',
        });
      }
      updates.isCompleted = isCompleted;
    }
    if (dueDate !== undefined && dueDate !== null && Number.isNaN(Date.parse(dueDate))) {
      return res.status(400).json({
        success: false,
        message: 'dueDate must be a valid date string',
      });
    }
    if (dueDate !== undefined) updates.dueDate = dueDate;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields were provided to update',
      });
    }

    // returnDocument: 'after' returns the updated document, runValidators re-checks schema rules
    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: 'after',
      runValidators: true,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Task with id "${req.params.id}" was not found`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task by id
// @route   DELETE /api/tasks/:id
// @access  Public
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: `Task with id "${req.params.id}" was not found`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
};

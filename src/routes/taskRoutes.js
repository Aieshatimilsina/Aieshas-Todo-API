/**
 * taskRoutes.js
 * Route definitions for the /api/tasks resource.
 * Keeps the router thin: it only maps HTTP methods + paths to controller functions.
 */

const express = require('express');
const {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

const router = express.Router();

router.post('/', createTask); //    Create a task
router.get('/', getTasks); //       Read all tasks (supports ?completed=)
router.get('/:id', getTask); //     Read one task
router.patch('/:id', updateTask); // Update (partial) a task
router.delete('/:id', deleteTask); // Delete a task

module.exports = router;

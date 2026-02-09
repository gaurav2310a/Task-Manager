const express = require('express');
const router = express.Router();
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
  getTaskStats,
  validateTask
} = require('../controllers/taskController');
const { authenticate, canAccessTask } = require('../middleware/auth');

// All task routes require authentication
router.use(authenticate);

// Task statistics
router.get('/stats', getTaskStats);

// CRUD operations for tasks
router.post('/', validateTask, createTask);
router.get('/', getTasks);
router.get('/:id', getTaskById);
router.put('/:id', validateTask, updateTask);
router.delete('/:id', deleteTask);

// Alternative route for task access control (if needed)
// router.get('/:id', canAccessTask, getTaskById);
// router.put('/:id', canAccessTask, updateTask);
// router.delete('/:id', canAccessTask, deleteTask);

module.exports = router;

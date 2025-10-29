const express = require('express')
const {getTasks, createTask, deleteTask, updateTask } = require('../controllers/taskController');
const auth = require('../middleware/authMiddleware');

const taskRouter = express.Router()

//get all tasks
taskRouter.get('/', getTasks);

// Create a new task
taskRouter.post('/',auth,createTask);

// Update a specific task by ID
taskRouter.put('/:id',auth, updateTask);

// Delete a specific task by ID
taskRouter.delete('/:id',auth, deleteTask);

module.exports = taskRouter
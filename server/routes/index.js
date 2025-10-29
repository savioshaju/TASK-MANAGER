const express = require('express');
const userRouter = require('./userRoutes.js');
const taskRouter = require('./taskRoutes.js');

const router = express.Router();

router.use('/user', userRouter);
router.use('/tasks', taskRouter);

module.exports = router;

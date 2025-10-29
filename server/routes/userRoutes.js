const express = require('express')

const userRouter = express.Router()
const {login,signup,deleteUser,updateUser,getProfile} = require('../controllers/userController.js')
const validateUser = require('../middleware/useMiddlewares.js')
const auth = require('../middleware/authMiddleware.js')

// Signup
userRouter.post('/signup',validateUser,signup)
// Login
userRouter.post('/login',login)

// Delete a user by ID
userRouter.delete('/delete/:id', deleteUser)

// Update a user by ID
userRouter.put('/update/:id',  updateUser)

// Get a user profile by ID
userRouter.get('/profile/:id',  getProfile)
module.exports = userRouter
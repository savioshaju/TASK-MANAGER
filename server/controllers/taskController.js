const statusCodes = require("../helpers/userHelper")
const Task = require("../models/Task")

const getTasks = async (req, res) => {
    try {
        const userId = req.query.userId 
        if (!userId) return res.status(400).json({ success: false, message: "userId is required" })

        const tasks = await Task.find({ user: userId })
        const status = statusCodes.find(item => item.code === 200)
        res.status(status.code).json({ success: true, message: status.message, tasks })
    } catch (error) {
        console.error(error)
        const status = statusCodes.find(item => item.code === 500)
        res.status(status.code).json({ success: false, message: status.message, error: "Error fetching tasks" })
    }
}

const createTask = async (req, res) => {
    try {
        const { name, description, dueDate, userId } = req.body

        if (!name || !dueDate || !userId) {
            const status = statusCodes.find(item => item.code === 400)
            return res.status(status.code).json({ success: false, message: "Name, dueDate, and userId are required" })
        }

        const task = await Task.create({ name, description, dueDate, user: userId })
        const status = statusCodes.find(item => item.code === 201)
        res.status(status.code).json({ success: true, message: status.message, task })
    } catch (error) {
        console.error(error)
        const status = statusCodes.find(item => item.code === 500)
        res.status(status.code).json({ success: false, message: status.message, error: "Error creating task" })
    }
}

const updateTask = async (req, res) => {
    try {
        const taskId = req.params.id
        const { name, description, dueDate, completed, userId } = req.body

        if (!userId) return res.status(400).json({ success: false, message: "userId is required" })

        const task = await Task.findOne({ _id: taskId, user: userId })
        if (!task) return res.status(404).json({ success: false, message: "Task not found" })

        if (name) task.name = name
        if (description) task.description = description
        if (dueDate) task.dueDate = dueDate
        if (typeof completed === "boolean") task.completed = completed

        const updatedTask = await task.save()
        const status = statusCodes.find(item => item.code === 200)
        res.status(status.code).json({ success: true, message: status.message, task: updatedTask })
    } catch (error) {
        console.error(error)
        const status = statusCodes.find(item => item.code === 500)
        res.status(status.code).json({ success: false, message: status.message, error: "Error updating task" })
    }
}

const deleteTask = async (req, res) => {
    try {
        const taskId = req.params.id
        const { userId } = req.body

        if (!userId) return res.status(400).json({ success: false, message: "userId is required" })

        const task = await Task.findOneAndDelete({ _id: taskId, user: userId })
        if (!task) return res.status(404).json({ success: false, message: "Task not found" })

        const status = statusCodes.find(item => item.code === 200)
        res.status(status.code).json({ success: true, message: status.message })
    } catch (error) {
        console.error(error)
        const status = statusCodes.find(item => item.code === 500)
        res.status(status.code).json({ success: false, message: status.message, error: "Error deleting task" })
    }
}

module.exports = { getTasks, createTask, deleteTask, updateTask }

const statusCodes = require("../helpers/userHelper");
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User.js')



const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body || {}

        saltRounds = 10
        const existingUser = await User.findOne({ "email": email });
        if (existingUser) {
            const status = statusCodes.find((item) => item.code === 400);
            return res.status(status.code).json({
                success: false,
                message: "Email already registered. Please use another email.",
                error: "Duplicate email",
            })
        }

        const password_hash = await bcrypt.hash(password, saltRounds);
        const payload = { name, password: password_hash, email };

        const user = await User.create(payload);

        if (!user) {
            const status = statusCodes.find((item) => item.code === 500);
            return res.status(status.code).json({
                success: false,
                message: status.message,
                error: "Failed creating new user",
            });
        }

        const tokenData = {
            name: user.name,
            email: user.email
        };
        const token = jwt.sign(tokenData, process.env.JWT_SECRET, { expiresIn: '1h' });

        const status = statusCodes.find((item) => item.code === 201);
        res.status(status.code).json({
            success: true,
            message: status.message,
            user,
            token
        });

    } catch (error) {
        console.error(error);
        const status = statusCodes.find((item) => item.code === 500);
        res.status(status.code).json({
            success: false, message: status.message, error: "Error adding new user",
        });
    }
}
const login = async (req, res) => {
    try {
        const { email, password } = req.body || {}

        saltRounds = 10;
        const errors = [];

        if (!email) {
            errors.push("Email is required.");
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                errors.push("Invalid email format.");
            }
        }

        if (!password) {
            errors.push("Password is required.");
        }

        if (errors.length > 0) {
            const status = statusCodes.find((item) => item.code === 400) || { code: 400, message: "Bad Request" };
            return res.status(status.code).json({
                success: false,
                message: status.message,
                errors
            });
        }


        const user = await User.findOne({ "email": email });
        if (!user) {
            const status = statusCodes.find((item) => item.code === 401);
            return res.status(status.code).json({ success: false, message: status.message, error: "email or password" });
        }
        console.log(user)

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            const status = statusCodes.find((item) => item.code === 401);
            return res.status(status.code).json({ success: false, message: status.message, error: "Invalid email or password" });
        }

        const tokenData = {
            name: user.name,
            email: user.email
        };
        const token = jwt.sign(tokenData, process.env.JWT_SECRET, { expiresIn: '1h' });

        const status = statusCodes.find((item) => item.code === 201);
        res.status(status.code).json({
            success: true,
            message: status.message,
            user,
            token
        });
    } catch (error) {
        console.error(error);
        const status = statusCodes.find((item) => item.code === 500);
        res.status(status.code).json({
            success: false, message: status.message, error: "Error in  login user",
        });
    }
}

const updateUser = async (req, res) => {
    try {
        const userId = req.params.id
        if (!userId) {
            const status = statusCodes.find(item => item.code === 400)
            return res.status(status.code).json({ success: false, message: status.message || "User ID is required" })
        }

        const user = await User.findById(userId)
        if (!user) {
            const status = statusCodes.find(item => item.code === 404)
            return res.status(status.code).json({ success: false, message: status.message ,error: "User not found" })
        }

        const { newName, newEmail, newPassword } = req.body || {}

        if (newEmail && newEmail !== user.email) {
            const existingUser = await User.findOne({ email: newEmail })
            if (existingUser) {
                const status = statusCodes.find(item => item.code === 400)
                return res.status(status.code).json({ success: false, message: "Email already in use by another account" })
            }
        }

        user.name = newName || user.name
        user.email = newEmail || user.email
        if (newPassword) {
            const saltRounds = 10
            user.password = await bcrypt.hash(newPassword, saltRounds)
        }

        const updatedUser = await user.save()
        const userData = updatedUser.toObject()
        delete userData.password

        const status = statusCodes.find(item => item.code === 200)
        res.status(status.code).json({ success: true, message: status.message ,error: "Profile updated", user: userData })
    } catch (error) {
        console.error(error)
        const status = statusCodes.find(item => item.code === 500)
        res.status(status.code).json({ success: false, message: status.message, error: "Error updating user" })
    }
}

const deleteUser = async (req, res) => {
    try {
        const userId = req.params.id
        if (!userId) {
            const status = statusCodes.find(item => item.code === 400)
            return res.status(status.code).json({ success: false, message: status.message ,error:"User ID is required" })
        }

        const deletedUser = await User.findByIdAndDelete(userId)
        if (!deletedUser) {
            const status = statusCodes.find(item => item.code === 404)
            return res.status(status.code).json({ success: false, message: status.message ,error: "User not found" })
        }

        const status = statusCodes.find(item => item.code === 200)
        res.status(status.code).json({ success: true, message: status.message ,error: "User deleted successfully" })
    } catch (error) {
        console.error(error)
        const status = statusCodes.find(item => item.code === 500)
        res.status(status.code).json({ success: false, message: status.message, error: "Error deleting user" })
    }
}

const getProfile = async (req, res) => {
    try {
        const userId = req.params.id
        if (!userId) {
            const status = statusCodes.find(item => item.code === 400)
            return res.status(status.code).json({ success: false, message: status.message ,error: "User ID is required" })
        }

        const user = await User.findById(userId).select('-password')
        if (!user) {
            const status = statusCodes.find(item => item.code === 404)
            return res.status(status.code).json({ success: false, message: status.message ,error: "User not found" })
        }

        const status = statusCodes.find(item => item.code === 200)
        res.status(status.code).json({ success: true, message: status.message ,error: "User profile fetched", user })
    } catch (error) {
        console.error(error)
        const status = statusCodes.find(item => item.code === 500)
        res.status(status.code).json({ success: false, message: status.message, error: "Error getting user" })
    }
}


module.exports = { signup, login, deleteUser, updateUser, getProfile }
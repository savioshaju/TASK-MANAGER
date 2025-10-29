import React, { useState } from "react"
import { useSelector } from "react-redux"
import axiosInstance from "../Config/axiosInstance"
import { toast } from "react-toastify"

export default function NewTask({ isOpen, onClose, onTaskCreated }) {
    const userId = useSelector((state) => state.user._id)
    const token = useSelector((state) => state.user.token)
    const [formData, setFormData] = useState({ name: "", description: "", dueDate: "" })
    const [loading, setLoading] = useState(false)

    if (!isOpen) return null

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!formData.name || !formData.dueDate) {
            toast.error("Name and Due Date are required")
            return
        }
        setLoading(true)

        axiosInstance({
            method: "POST",
            url: "/tasks",
            headers: { Authorization: `Bearer ${token}` },
            data: { ...formData, userId }
        })
            .then((res) => {
                toast.success("Task created successfully")
                onTaskCreated(res?.data?.task)
                setFormData({ name: "", description: "", dueDate: "" })
                onClose()
            })
            .catch((err) => {
                console.error("Error creating task:", err)
                toast.error("Failed to create task")
            })
            .finally(() => setLoading(false))
    }


    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
                <h2 className="text-xl font-semibold mb-4">New Task</h2>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <div>
                        <label className="block mb-1">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full border px-2 py-1 rounded"
                            required
                        />
                    </div>
                    <div>
                        <label className="block mb-1">Description</label>
                        <input
                            type="text"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            className="w-full border px-2 py-1 rounded"
                        />
                    </div>
                    <div>
                        <label className="block mb-1">Due Date</label>
                        <input
                            type="date"
                            name="dueDate"
                            value={formData.dueDate}
                            onChange={handleChange}
                            className="w-full border px-2 py-1 rounded"
                            required
                        />
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-300"
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500"
                            disabled={loading}
                        >
                            {loading ? "Creating..." : "Create"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

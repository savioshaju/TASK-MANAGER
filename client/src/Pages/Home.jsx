import React, { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import axiosInstance from "../Config/axiosInstance"
import { toast } from "react-toastify"
import NewTask from "../Components/NewTask"
import { useNavigate } from "react-router-dom"

export default function Home() {
    const { _id: userId, token ,isLoggedIn } = useSelector((state) => state.user)
    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(false)
    const [isModalOpen, setIsModalOpen] = useState(false)

    const navigate = useNavigate()
    const fetchTasks = () => {
        if (!userId) return
        setLoading(true)
        axiosInstance({
            method: "GET",
            url: `/tasks?userId=${userId}`,
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => {
                const allTasks = res?.data?.tasks || []
                const userTasks = allTasks.filter((task) => task.user === userId)
                setTasks(userTasks)
                if (userTasks.length === 0) toast.info("No tasks found")
            })
            .catch((err) => {
                console.error("Error fetching tasks:", err)
                toast.error("Failed to fetch tasks")
            })
            .finally(() => setLoading(false))
    }
    useEffect(() => {
    
        if (!isLoggedIn) {
            navigate("/login")
        }
    }, [isLoggedIn, navigate])


    useEffect(() => {
        fetchTasks()
    }, [userId, token])

    const markComplete = (taskId) => {
        setLoading(true)
        axiosInstance({
            method: "PUT",
            url: `/tasks/${taskId}`,
            headers: { Authorization: `Bearer ${token}` },
            data: { completed: true, userId }
        })
            .then((res) => {
                const updatedTask = res?.data?.task
                setTasks((prev) =>
                    prev.map((t) => (t._id === taskId ? updatedTask : t))
                )
                toast.success("Task marked as complete")
            })
            .catch((err) => {
                console.error("Mark complete error:", err)
                toast.error("Failed to mark task complete")
            })
            .finally(() => setLoading(false))
    }

    const handleDelete = (taskId) => {
        if (!window.confirm("Are you sure you want to delete this task?")) return
        setLoading(true)

        axiosInstance({
            method: "DELETE",
            url: `/tasks/${taskId}`,
            headers: { Authorization: `Bearer ${token}` },
            data: { userId }, // backend needs this to validate ownership
        })
            .then((res) => {
                toast.success(res?.data?.message || "Task deleted")
                setTasks((prev) => prev.filter((task) => task._id !== taskId))
            })
            .catch((err) => {
                console.error("Delete task error:", err)
                toast.error("Failed to delete task")
            })
            .finally(() => setLoading(false))
    }

    const handleTaskCreated = (newTask) => {
        setTasks((prev) => [...prev, newTask])
    }

    return (
        <div className="p-5">
            <h1 className="text-3xl mb-5">My Tasks</h1>
            <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500 mb-5"
                onClick={() => setIsModalOpen(true)}
            >
                Add New Task
            </button>

            {loading && <p>Loading...</p>}
            {tasks.length === 0 && !loading && <p>No tasks available</p>}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {tasks.map((task) => (
                    <div
                        key={task._id}
                        className={`border-l-4 p-4 rounded shadow ${task.completed ? "border-green-500" : "border-red-500"
                            } bg-white`}
                    >
                        <p><strong>Name:</strong> {task.name}</p>
                        <p><strong>Description:</strong> {task.description || "-"}</p>
                        <p><strong>Due:</strong> {new Date(task.dueDate).toLocaleDateString()}</p>
                        <p><strong>Completed:</strong> {task.completed ? "Yes" : "No"}</p>

                        <div className="mt-3 flex gap-2">
                            {!task.completed && (
                                <button
                                    onClick={() => markComplete(task._id)}
                                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-500"
                                    disabled={loading}
                                >
                                    Mark Complete
                                </button>
                            )}
                            <button
                                onClick={() => handleDelete(task._id)}
                                className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-500"
                                disabled={loading}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <NewTask
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onTaskCreated={handleTaskCreated}
                userId={userId}
                token={token}
            />
        </div>
    )
}

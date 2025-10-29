import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../store/slice/userSlice'
import { useNavigate } from 'react-router-dom'
import axiosInstance from '../Config/axiosInstance'
import { toast } from 'react-toastify'

const Profile = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const userId = useSelector(state => state.user._id)

    const [formData, setFormData] = useState({ name: '', email: '' })
    const [originalData, setOriginalData] = useState({ name: '', email: '' })
    const [isEditing, setIsEditing] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    // Fetch profile based on userId
    useEffect(() => {
        if (!userId) return
        setIsLoading(true)
        axiosInstance({
            method: 'GET',
            url: `/user/profile/${userId}`
        })
            .then(res => {
                const data = res?.data?.user
                setFormData({ name: data.name || '', email: data.email || '' })
                setOriginalData({ name: data.name || '', email: data.email || '' })
                toast.success('Profile loaded successfully')
            })
            .catch(err => {
                console.error('Profile fetch error:', err)
                toast.error('Failed to load profile')
            })
            .finally(() => setIsLoading(false))
    }, [userId])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleEdit = () => {
        if (!isEditing) {
            setIsEditing(true)
            return
        }

        setIsLoading(true)
        const payload = { name: formData.name.trim(), email: formData.email.trim() }

        axiosInstance({
            method: 'PUT',
            url: `/user/update/${userId}`,
            data: payload
        })
            .then(res => {
                const updatedUser = res?.data?.user
                setFormData({ name: updatedUser.name || '', email: updatedUser.email || '' })
                setOriginalData({ name: updatedUser.name || '', email: updatedUser.email || '' })
                setIsEditing(false)
                toast.success('Profile updated successfully')
            })
            .catch(err => {
                console.error('Failed to update profile:', err)
                toast.error('Failed to update profile')
            })
            .finally(() => setIsLoading(false))
    }

    const handleCancel = () => {
        setFormData(originalData)
        setIsEditing(false)
    }

    const handleDelete = () => {
        if (!window.confirm('Are you sure you want to delete your account?')) return

        setIsLoading(true)
        axiosInstance({
            method: 'DELETE',
            url: `/user/delete/${userId}`
        })
            .then(res => {
                if (res?.data?.success) {
                    dispatch(logout())
                    localStorage.clear()
                    sessionStorage.clear()
                    toast.success('Account deleted successfully')
                    navigate('/signup')
                } else {
                    toast.error('Failed to delete account')
                }
            })
            .catch(err => {
                console.error('Delete error:', err)
                toast.error('Failed to delete account')
            })
            .finally(() => setIsLoading(false))
    }

    return (
        <div className='flex items-center justify-center w-full h-[85vh]'>
            <div className="max-w-2xl mx-auto mt-24 bg-white rounded-xl shadow-xl overflow-hidden w-full">
                <div className="h-32 bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-between px-16">
                    <h2 className="text-white text-2xl font-semibold">{formData.name}</h2>
                    <div className="flex gap-2">
                        {!isEditing && (
                            <button
                                onClick={handleEdit}
                                disabled={isLoading}
                                className="bg-green-600 text-white font-semibold px-4 py-2 rounded hover:bg-green-400 disabled:opacity-50"
                            >
                                Edit
                            </button>
                        )}
                        {!isEditing && (
                            <button
                                onClick={handleDelete}
                                disabled={isLoading}
                                className="bg-red-600 text-white font-semibold px-4 py-2 rounded hover:bg-red-400 disabled:opacity-50"
                            >
                                Delete Account
                            </button>
                        )}
                        {isEditing && (
                            <>
                                <button
                                    onClick={handleEdit}
                                    disabled={isLoading}
                                    className="bg-blue-600 text-white font-semibold px-4 py-2 rounded hover:bg-blue-400 disabled:opacity-50"
                                >
                                    Save
                                </button>
                                <button
                                    onClick={handleCancel}
                                    disabled={isLoading}
                                    className="bg-gray-400 text-white font-semibold px-4 py-2 rounded hover:bg-gray-300 disabled:opacity-50"
                                >
                                    Cancel
                                </button>
                            </>
                        )}
                    </div>
                </div>

                <div className="p-8 space-y-4">
                    <div>
                        <label className="text-gray-600 font-medium block mb-1">Name</label>
                        {isEditing ? (
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="border border-gray-300 rounded px-3 py-2 w-full"
                            />
                        ) : (
                            <p className="text-gray-800">{formData.name}</p>
                        )}
                    </div>
                    <div>
                        <label className="text-gray-600 font-medium block mb-1">Email</label>
                        {isEditing ? (
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="border border-gray-300 rounded px-3 py-2 w-full"
                            />
                        ) : (
                            <p className="text-gray-800">{formData.email}</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile

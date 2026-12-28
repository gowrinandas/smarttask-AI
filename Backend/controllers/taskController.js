
const mongoose = require('mongoose')
const { Task } = require('../models/models')

// Check task ID
const isValidTaskId = (id) => {
    return /^[0-9a-fA-F]{24}$/.test(id)
}

// Validate task data
const validateTaskData = (data) => {

    if (data.title !== undefined) {
        if (
            typeof data.title !== 'string' ||
            !data.title.trim() ||
            data.title.trim().length > 100
        ) {
            return 'Title must be between 1 and 100 characters'
        }
    }

    if (
        data.description !== undefined &&
        typeof data.description !== 'string'
    ) {
        return 'Description must be text'
    }

    if (
        data.status !== undefined &&
        typeof data.status !== 'string'
    ) {
        return 'Invalid task status'
    }

    if (
        data.priority !== undefined &&
        typeof data.priority !== 'string'
    ) {
        return 'Invalid task priority'
    }

    if (data.dueDate !== undefined && data.dueDate !== '') {
        if (isNaN(Date.parse(data.dueDate))) {
            return 'Invalid due date'
        }
    }

    return null
}


// CREATE TASK
exports.createTaskController = async (req, res) => {
    try {
        const {
            title,
            description,
            status,
            priority,
            dueDate
        } = req.body

        if (!title || typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                message: 'Task title is required'
            })
        }

        const validationError = validateTaskData(req.body)

        if (validationError) {
            return res.status(400).json({
                message: validationError
            })
        }

        const task = new Task({
            title: title.trim(),
            description,
            status,
            priority,
            dueDate: dueDate || undefined,
            userId: req.userId
        })

        await task.save()

        res.status(201).json({
            success: true,
            message: 'Task created successfully',
            data: task
        })

    } catch (error) {
        console.error('Create Task Error:', error.message)

        res.status(500).json({
            message: 'Failed to create task'
        })
    }
}


// GET ALL TASKS
exports.getTasksController = async (req, res) => {
    try {
        const { status, priority, search } = req.query

        const filter = {
            userId: req.userId
        }

        if (status) {
            filter.status = status
        }

        if (priority) {
            filter.priority = priority
        }

        if (search) {
            // Escape special regex characters
            const safeSearch = search.replace(
                /[.*+?^${}()|[\]\\]/g,
                '\\$&'
            )

            filter.title = {
                $regex: safeSearch,
                $options: 'i'
            }
        }

        const tasks = await Task.find(filter).sort({
            createdAt: -1
        })

        res.status(200).json({
            success: true,
            data: tasks
        })

    } catch (error) {
        console.error('Get Tasks Error:', error.message)

        res.status(500).json({
            message: 'Failed to fetch tasks'
        })
    }
}


// GET SINGLE TASK
exports.getTaskController = async (req, res) => {
    try {
        const { id } = req.params

        if (!isValidTaskId(id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            })
        }

        const task = await Task.findOne({
            _id: id,
            userId: req.userId
        })

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            })
        }

        res.status(200).json({
            success: true,
            data: task
        })

    } catch (error) {
        console.error('Get Task Error:', error.message)

        res.status(500).json({
            message: 'Failed to fetch task'
        })
    }
}


// UPDATE TASK
exports.updateTaskController = async (req, res) => {
    try {
        const { id } = req.params

        if (!isValidTaskId(id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            })
        }

        const allowedFields = [
            'title',
            'description',
            'status',
            'priority',
            'dueDate'
        ]

        const updates = {}

        Object.keys(req.body).forEach(key => {
            if (allowedFields.includes(key)) {
                updates[key] = req.body[key]
            }
        })

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: 'No valid fields provided for update'
            })
        }

        const validationError = validateTaskData(updates)

        if (validationError) {
            return res.status(400).json({
                message: validationError
            })
        }

        if (updates.title !== undefined) {
            updates.title = updates.title.trim()
        }

        if (updates.dueDate === '') {
            updates.dueDate = null
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: id,
                userId: req.userId
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        )

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            })
        }

        res.status(200).json({
            success: true,
            message: 'Task updated successfully',
            data: task
        })

    } catch (error) {
        console.error('Update Task Error:', error.message)

        res.status(400).json({
            message: 'Failed to update task. Please check your input.'
        })
    }
}


// DELETE TASK
exports.deleteTaskController = async (req, res) => {
    try {
        const { id } = req.params

        if (!isValidTaskId(id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            })
        }

        const task = await Task.findOneAndDelete({
            _id: id,
            userId: req.userId
        })

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            })
        }

        res.status(200).json({
            success: true,
            message: 'Task deleted successfully'
        })

    } catch (error) {
        console.error('Delete Task Error:', error.message)

        res.status(500).json({
            message: 'Failed to delete task'
        })
    }
}

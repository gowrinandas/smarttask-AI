
const express = require('express')

const router = express.Router()

const {
    registerController,
    loginController
} = require('../controllers/authController')

const {
    createTaskController,
    getTasksController,
    getTaskController,
    updateTaskController,
    deleteTaskController
} = require('../controllers/taskController')

const {
    aiTaskController
} = require('../controllers/aiController')

const authMiddleware = require('../middleware/authMiddleware')


// AUTH ROUTES
router.post('/auth/register', registerController)
router.post('/auth/login', loginController)


// TASK ROUTES - PROTECTED
router.post('/tasks', authMiddleware, createTaskController)

router.get('/tasks', authMiddleware, getTasksController)

router.get('/tasks/:id', authMiddleware, getTaskController)

router.put('/tasks/:id', authMiddleware, updateTaskController)

router.delete('/tasks/:id', authMiddleware, deleteTaskController)


// AI ROUTE - PROTECTED
router.post('/ai/task-assist', authMiddleware, aiTaskController)


// UNKNOWN API ROUTE
router.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API route not found'
    })
})


module.exports = router


require('dotenv').config()

const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')

const connectDB = require('./config/db')
const router = require('./routes/routes')

const app = express()

// BASIC SECURITY
app.disable('x-powered-by')

app.use(helmet())


// CORS CONFIGURATION
app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://127.0.0.1:5173'
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))


// REQUEST SIZE LIMIT
app.use(express.json({
    limit: '10kb'
}))

app.use(express.urlencoded({
    extended: false,
    limit: '10kb'
}))


// API RATE LIMITING
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many requests. Please try again later.'
    }
})


// API ROUTES
app.use('/api', apiLimiter, router)


// HOME ROUTE
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'SmartTask AI Backend Running'
    })
})


// UNKNOWN ROUTE
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    })
})


// GLOBAL ERROR HANDLER
app.use((error, req, res, next) => {

    console.error('Server Error:', error.message)

    if (error.type === 'entity.too.large') {
        return res.status(413).json({
            success: false,
            message: 'Request body is too large'
        })
    }

    if (error instanceof SyntaxError && error.status === 400) {
        return res.status(400).json({
            success: false,
            message: 'Invalid JSON data'
        })
    }

    res.status(500).json({
        success: false,
        message: 'Internal server error'
    })
})


// START SERVER
const PORT = process.env.PORT || 3000

const startServer = async () => {

    try {
        await connectDB()

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
        })

    } catch (error) {
        console.error('Server startup failed:', error.message)
        process.exit(1)
    }
}

startServer()

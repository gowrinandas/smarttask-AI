
const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {

    try {

        // Check JWT secret
        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET is not configured')

            return res.status(500).json({
                message: 'Authentication service is not configured'
            })
        }

        // Get authorization header
        const authHeader = req.headers.authorization

        if (!authHeader) {
            return res.status(401).json({
                message: 'Access denied. Please login.'
            })
        }

        // Check Bearer token format
        const parts = authHeader.split(' ')

        if (
            parts.length !== 2 ||
            parts[0] !== 'Bearer' ||
            !parts[1]
        ) {
            return res.status(401).json({
                message: 'Invalid authorization format'
            })
        }

        const token = parts[1]

        // Verify JWT token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ['HS256']
            }
        )

        // Validate decoded user ID
        if (!decoded.userId) {
            return res.status(401).json({
                message: 'Invalid authentication token'
            })
        }

        // Store authenticated user ID
        req.userId = decoded.userId

        next()

    } catch (error) {

        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                message: 'Session expired. Please login again.'
            })
        }

        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                message: 'Invalid authentication token'
            })
        }

        console.error('Authentication Error:', error.message)

        return res.status(500).json({
            message: 'Authentication failed'
        })
    }
}

module.exports = authMiddleware

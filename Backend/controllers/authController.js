
const { User } = require('../models/models')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// REGISTER
exports.registerController = async (req, res) => {
    try {

        const { name, email, password } = req.body

        // Check required fields
        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string'
        ) {
            return res.status(400).json({
                message: 'Please provide valid registration details'
            })
        }

        const cleanName = name.trim()
        const cleanEmail = email.trim().toLowerCase()

        // Validate empty fields
        if (!cleanName || !cleanEmail || !password) {
            return res.status(400).json({
                message: 'All fields are required'
            })
        }

        // Validate name
        if (cleanName.length < 2 || cleanName.length > 50) {
            return res.status(400).json({
                message: 'Name must be between 2 and 50 characters'
            })
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!emailRegex.test(cleanEmail) || cleanEmail.length > 254) {
            return res.status(400).json({
                message: 'Please enter a valid email address'
            })
        }

        // Validate password
        if (password.length < 8 || password.length > 72) {
            return res.status(400).json({
                message: 'Password must be between 8 and 72 characters'
            })
        }

        // Check existing user
        const existingUser = await User.findOne({
            email: cleanEmail
        })

        if (existingUser) {
            return res.status(409).json({
                message: 'Email already registered'
            })
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Create user
        const newUser = new User({
            name: cleanName,
            email: cleanEmail,
            password: hashedPassword
        })

        await newUser.save()

        return res.status(201).json({
            success: true,
            message: 'Registration successful'
        })

    } catch (error) {

        // Handle duplicate email errors
        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Email already registered'
            })
        }

        console.error('Registration Error:', error.message)

        return res.status(500).json({
            message: 'Registration failed'
        })
    }
}


// LOGIN
exports.loginController = async (req, res) => {
    try {

        const { email, password } = req.body

        // Check input types
        if (
            typeof email !== 'string' ||
            typeof password !== 'string'
        ) {
            return res.status(400).json({
                message: 'Email and password are required'
            })
        }

        const cleanEmail = email.trim().toLowerCase()

        if (!cleanEmail || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            })
        }

        // Check JWT secret
        if (!process.env.JWT_SECRET) {
            console.error('JWT_SECRET is not configured')

            return res.status(500).json({
                message: 'Authentication service is not configured'
            })
        }

        // Find user
        const user = await User.findOne({
            email: cleanEmail
        })

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            })
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        )

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid email or password'
            })
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                userId: user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1d',
                algorithm: 'HS256'
            }
        )

        // Send safe user details
        return res.status(200).json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        })

    } catch (error) {

        console.error('Login Error:', error.message)

        return res.status(500).json({
            message: 'Login failed'
        })
    }
}

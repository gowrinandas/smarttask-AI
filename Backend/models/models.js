
const mongoose = require('mongoose')

// USER SCHEMA
const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 50
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        maxlength: 254
    },

    password: {
        type: String,
        required: true
    }

}, { timestamps: true })


// TASK SCHEMA
const taskSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 1,
        maxlength: 100
    },

    description: {
        type: String,
        default: '',
        maxlength: 2000
    },

    status: {
        type: String,
        enum: ['To Do', 'In Progress', 'Done'],
        default: 'To Do'
    },

    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium'
    },

    dueDate: {
        type: Date,
        default: null
    },

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    }

}, { timestamps: true })


// TASK QUERY INDEX
taskSchema.index({
    userId: 1,
    createdAt: -1
})


// CREATE MODELS
const User = mongoose.model('User', userSchema)

const Task = mongoose.model('Task', taskSchema)


// EXPORT MODELS
module.exports = { User, Task }

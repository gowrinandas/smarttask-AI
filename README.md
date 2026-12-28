SmartTask AI – Intelligent Task Management System

SmartTask AI is a full-stack task management application developed using the MERN stack. It helps users organize, manage, track and improve their daily tasks with the assistance of AI-powered suggestions.

The application provides a simple and professional interface where users can create tasks, update task details, manage priorities, track progress and receive AI-generated recommendations to improve productivity.

Features

User Authentication

User registration and login.

Secure password hashing using bcrypt.

JWT-based authentication.

Protected API routes.

User-specific task access.

Task Management

Create new tasks.

View all tasks.

View individual task details.

Edit and update tasks.

Delete tasks.

Manage task status and priority.

Search and filter tasks.

AI Assistant

Generate improved task descriptions.

Get AI-powered task suggestions.

Generate suggested subtasks.

Receive priority recommendations.

Improve task organization and productivity.

User Interface

Responsive design.

Bootstrap-based styling.

Reusable React components.

Simple dashboard.

Task cards and interactive AI assistant.

Technologies Used

Frontend

React.js

JavaScript (ES6+)

Bootstrap

React Router DOM

Axios

React Icons

Vite

Backend

Node.js

Express.js

MongoDB

Mongoose

JWT

bcryptjs

Helmet

Express Rate Limit

AI Integration

OpenAI API

AI-generated task descriptions and suggestions

Development Tools

Visual Studio Code

Git

GitHub

Postman

Project Structure

SmartTask-AI/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── Components/
│   │   ├── Pages/
│   │   ├── Services/
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── Controllers/
│   ├── Models/
│   ├── Routes/
│   ├── Middleware/
│   ├── config/
│   ├── index.js
│   └── package.json
│
├── .gitignore
└── README.md

Note: Folder names may differ slightly depending on the actual project structure.

Installation and Setup

1. Clone the Repository

git clone https://github.com/YOUR_USERNAME/SmartTask-AI.git

2. Navigate to the Project

cd SmartTask-AI

3. Backend Setup

cd backend
npm install

Create a .env file inside the backend folder:

PORT=3000
dbConnection=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_api_key

Start the backend:

npm run dev

4. Frontend Setup

Open another terminal:

cd frontend
npm install

Start the frontend:

npm run dev

Open the application in your browser at:

http://localhost:5173

Environment Variables

Variable

Description

PORT

Backend server port

dbConnection

MongoDB connection string

JWT_SECRET

Secret key used for JWT authentication

OPENAI_API_KEY

API key for AI integration

Keep all environment variables private. Never upload your actual .env file to GitHub.

Application Workflow

A new user registers with their details.

The user logs in using their credentials.

The backend validates the credentials and generates a JWT.

The user accesses the protected dashboard.

The user creates and manages tasks.

Task information is stored in MongoDB.

The AI Assistant generates suggestions to improve task descriptions and break tasks into subtasks.

Users can apply useful suggestions and manage their tasks.

Security

Passwords are hashed before storing.

JWT authentication protects private routes.

Task ownership is checked before performing task operations.

Environment variables are used for sensitive credentials.

Backend validation and error handling help protect API endpoints.

Future Improvements

Task deadline reminders.

Task analytics and productivity reports.

Email notifications.

Enhanced AI productivity recommendations.

Dark mode.

Team collaboration.

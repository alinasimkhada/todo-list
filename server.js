
import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import taskRoutes from './routes/taskRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON requests
app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to the To-Do List REST API'
    });
});

// Task API routes
app.use('/api/tasks', taskRoutes);

// Handle undefined routes
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// Global error-handling middleware
app.use((error, req, res, next) => {
    console.error(error);

    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            message: 'Invalid JSON format'
        });
    }

    if (error.name === 'ValidationError') {
        return res.status(400).json({
            message: error.message
        });
    }

    if (error.name === 'CastError') {
        return res.status(400).json({
            message: 'Invalid data format'
        });
    }

    res.status(500).json({
        message: 'Internal Server Error'
    });
});

// Connect database and start server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();

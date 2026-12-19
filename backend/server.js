import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import taskRoutes from './routes/taskRoutes.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to the To-Do List REST API'
    });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// Global error handler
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

    if (error.code === 11000) {
        return res.status(409).json({
            message: 'Email is already registered'
        });
    }

    res.status(500).json({
        message: 'Internal Server Error'
    });
});

// Start server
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
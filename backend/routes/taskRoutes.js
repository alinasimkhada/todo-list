
import express from 'express';
import mongoose from 'mongoose';
import Task from '../models/task.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// Protect all task routes
router.use(protect);

// POST - Create a new task
router.post('/', async (req, res, next) => {
    try {
        const { title, description, isCompleted, dueDate } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: 'Task title is required'
            });
        }

        const task = await Task.create({
            title,
            description,
            isCompleted,
            dueDate,
            user: req.user._id
        });

        res.status(201).json({
            message: 'Task created successfully',
            task
        });
    } catch (error) {
        next(error);
    }
});

// GET - Retrieve all tasks belonging to the logged-in user
router.get('/', async (req, res, next) => {
    try {
        const filter = {
            user: req.user._id
        };

        if (req.query.completed !== undefined) {
            if (!['true', 'false'].includes(req.query.completed)) {
                return res.status(400).json({
                    message: 'completed must be true or false'
                });
            }

            filter.isCompleted = req.query.completed === 'true';
        }

        const tasks = await Task.find(filter);

        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
});

// GET - Retrieve a single task
router.get('/:id', async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({ task });
    } catch (error) {
        next(error);
    }
});

// PUT - Update a complete task
router.put('/:id', async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        const allowedFields = [
            'title',
            'description',
            'isCompleted',
            'dueDate'
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: 'Please provide at least one valid field to update'
            });
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({
            message: 'Task updated successfully',
            task
        });
    } catch (error) {
        next(error);
    }
});

// PATCH - Partially update a task
router.patch('/:id', async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        const allowedFields = [
            'title',
            'description',
            'isCompleted',
            'dueDate'
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: 'Please provide at least one valid field to update'
            });
        }

        if (
            Object.prototype.hasOwnProperty.call(updates, 'title') &&
            (typeof updates.title !== 'string' || !updates.title.trim())
        ) {
            return res.status(400).json({
                message: 'Task title cannot be empty'
            });
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({
            message: 'Task partially updated successfully',
            task
        });
    } catch (error) {
        next(error);
    }
});

// DELETE - Delete a task
router.delete('/:id', async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.status(200).json({
            message: 'Task deleted successfully'
        });
    } catch (error) {
        next(error);
    }
});

export default router;

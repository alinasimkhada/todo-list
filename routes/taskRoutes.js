
import express from 'express';
import mongoose from 'mongoose';
import Task from '../models/task.js';

const router = express.Router();

// POST - Create a new task
router.post('/', async (req, res, next) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json({
            message: 'Task created successfully',
            task
        });
    } catch (error) {
        next(error);
    }
});

// GET - Retrieve all tasks with optional filtering
router.get('/', async (req, res, next) => {
    try {
        const filter = {};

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

// GET - Retrieve a single task by ID
router.get('/:id', async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        const task = await Task.findById(req.params.id);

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

// PUT - Update an existing task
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

        const task = await Task.findByIdAndUpdate(
            req.params.id,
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

// DELETE - Remove a task
router.delete('/:id', async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid task ID'
            });
        }

        const task = await Task.findByIdAndDelete(req.params.id);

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

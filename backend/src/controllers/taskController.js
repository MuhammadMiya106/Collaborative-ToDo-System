const mongoose = require('mongoose');
const Task = require('../models/Task');

const validId = (id) => mongoose.isValidObjectId(id);

exports.getTasks = async (req, res, next) => {
    try {
        const tasks = await Task.find({ owner: req.user._id })
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: tasks.length,
            tasks
        });
    } catch (error) {
        next(error);
    }
};

exports.getTask = async (req, res, next) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID.'
            });
        }

        const task = await Task.findOne({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });
        }

        res.json({
            success: true,
            task
        });

    } catch (error) {
        next(error);
    }
};

exports.createTask = async (req, res, next) => {
    try {
        const { title, description = '', dueDate = null } = req.body;

        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Task title is required.'
            });
        }

        if (title.trim().length > 120) {
            return res.status(400).json({
                success: false,
                message: 'Title cannot exceed 120 characters.'
            });
        }

        if (typeof description !== 'string' || description.length > 1000) {
            return res.status(400).json({
                success: false,
                message: 'Description must be 1000 characters or fewer.'
            });
        }

        if (dueDate && Number.isNaN(Date.parse(dueDate))) {
            return res.status(400).json({
                success: false,
                message: 'Due date is invalid.'
            });
        }

        const task = await Task.create({
            title: title.trim(),
            description: description.trim(),
            dueDate: dueDate || null,
            owner: req.user._id
        });

        res.status(201).json({
            success: true,
            message: 'Task created.',
            task
        });

    } catch (error) {
        next(error);
    }
};

exports.updateTask = async (req, res, next) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID.'
            });
        }

        const allowed = ['title', 'description', 'dueDate', 'isCompleted'];

        const updates = Object.fromEntries(
            Object.entries(req.body).filter(([key]) => allowed.includes(key))
        );

        if (!Object.keys(updates).length) {
            return res.status(400).json({
                success: false,
                message: 'Provide at least one valid field to update.'
            });
        }

        if (
            updates.title !== undefined &&
            (typeof updates.title !== 'string' ||
                !updates.title.trim() ||
                updates.title.trim().length > 120)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Title must contain 1–120 characters.'
            });
        }

        if (
            updates.description !== undefined &&
            (typeof updates.description !== 'string' ||
                updates.description.length > 1000)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Description must be 1000 characters or fewer.'
            });
        }

        if (
            updates.isCompleted !== undefined &&
            typeof updates.isCompleted !== 'boolean'
        ) {
            return res.status(400).json({
                success: false,
                message: 'isCompleted must be true or false.'
            });
        }

        if (updates.dueDate && Number.isNaN(Date.parse(updates.dueDate))) {
            return res.status(400).json({
                success: false,
                message: 'Due date is invalid.'
            });
        }

        if (updates.title) {
            updates.title = updates.title.trim();
        }

        if (updates.description !== undefined) {
            updates.description = updates.description.trim();
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                owner: req.user._id
            },
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });
        }

        res.json({
            success: true,
            message: 'Task updated.',
            task
        });

    } catch (error) {
        next(error);
    }
};

exports.completeTask = async (req, res, next) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID.'
            });
        }

        const task = await Task.findOne({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });
        }

        task.isCompleted = !task.isCompleted;

        await task.save();

        res.json({
            success: true,
            message: 'Task status updated.',
            task
        });

    } catch (error) {
        next(error);
    }
};

exports.deleteTask = async (req, res, next) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid task ID.'
            });
        }

        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found.'
            });
        }

        res.json({
            success: true,
            message: 'Task deleted successfully.'
        });

    } catch (error) {
        next(error);
    }
};
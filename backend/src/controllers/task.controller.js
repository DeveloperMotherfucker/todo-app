import * as taskService from '../services/task.service.js';

export const getTasks = async (req, res, next) => {
    try {
        const tasks = await taskService.getTasks(req.user.id);
        res.json(tasks);
    } catch (error) {
        next(error);
    }
};

export const getTask = async (req, res, next) => {
    try {
        const task = await taskService.getTaskById(req.user.id, req.params.id);
        res.json(task);
    } catch (error) {
        if (error.message === 'Task not found') {
            return res.status(404).json({ message: error.message });
        }
        next(error);
    }
};

export const createTask = async (req, res, next) => {
    try {
        const task = await taskService.createTask(req.user.id, req.body);
        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
};

export const updateTask = async (req, res, next) => {
    try {
        const task = await taskService.updateTask(req.user.id, req.params.id, req.body);
        res.json(task);
    } catch (error) {
        if (error.message === 'Task not found') {
            return res.status(404).json({ message: error.message });
        }
        next(error);
    }
};

export const deleteTask = async (req, res, next) => {
    try {
        const result = await taskService.deleteTask(req.user.id, req.params.id);
        res.json(result);
    } catch (error) {
        if (error.message === 'Task not found') {
            return res.status(404).json({ message: error.message });
        }
        next(error);
    }
};

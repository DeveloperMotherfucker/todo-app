import { prisma } from '../config/db.js';

export const getTasks = async (userId) => {
    return await prisma.task.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
    });
};

export const getTaskById = async (userId, taskId) => {
    const task = await prisma.task.findFirst({
        where: { id: taskId, userId },
    });
    if (!task) throw new Error('Task not found');
    return task;
};

export const createTask = async (userId, taskData) => {
    return await prisma.task.create({
        data: {
            ...taskData,
            userId,
        },
    });
};

export const updateTask = async (userId, taskId, updates) => {
    await getTaskById(userId, taskId); // Ensure it exists and belongs to user

    return await prisma.task.update({
        where: { id: taskId },
        data: updates,
    });
};

export const deleteTask = async (userId, taskId) => {
    await getTaskById(userId, taskId); // Ensure it exists and belongs to user

    await prisma.task.delete({
        where: { id: taskId },
    });
    return { message: 'Task deleted successfully' };
};

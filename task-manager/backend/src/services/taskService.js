const taskRepository = require('../repositories/taskRepository');
const { v4: uuidv4 } = require('uuid');

class TaskService {
    getTasks(status) {
        return taskRepository.getAll(status);
    }

    createTask(data) {
        if (!data.title) throw new Error('Title is required');

        const now = new Date().toISOString();
        const newTask = {
            id: uuidv4(),
            title: data.title,
            description: data.description || '',
            status: 'PENDING',
            priority: data.priority || 'MEDIUM',
            dueDate: data.dueDate || null,
            createdAt: now,
            updatedAt: now
        };

        return taskRepository.create(newTask);
    }

    updateTask(id, data) {
        const existingTask = taskRepository.getById(id);
        if (!existingTask) throw new Error('Task not found');

        const updates = {
            title: data.title || existingTask.title,
            description: data.description !== undefined ? data.description : existingTask.description,
            priority: data.priority || existingTask.priority,
            dueDate: data.dueDate !== undefined ? data.dueDate : existingTask.dueDate
        };

        return taskRepository.update(id, updates);
    }

    toggleStatus(id, status) {
        const existingTask = taskRepository.getById(id);
        if (!existingTask) throw new Error('Task not found');
        return taskRepository.updateStatus(id, status);
    }

    deleteTask(id) {
        const existingTask = taskRepository.getById(id);
        if (!existingTask) throw new Error('Task not found');
        return taskRepository.delete(id);
    }
}

module.exports = new TaskService();

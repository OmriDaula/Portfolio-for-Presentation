const express = require('express');
const router = express.Router();
const taskService = require('../services/taskService');

// GET /api/tasks
router.get('/', (req, res) => {
    try {
        const tasks = taskService.getTasks(req.query.status);
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST /api/tasks
router.post('/', (req, res) => {
    try {
        const newTask = taskService.createTask(req.body);
        res.status(201).json(newTask);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// PUT /api/tasks/:id
router.put('/:id', (req, res) => {
    try {
        const updatedTask = taskService.updateTask(req.params.id, req.body);
        res.json(updatedTask);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

// PATCH /api/tasks/:id/status
router.patch('/:id/status', (req, res) => {
    try {
        const updatedTask = taskService.toggleStatus(req.params.id, req.body.status);
        res.json(updatedTask);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

// DELETE /api/tasks/:id
router.delete('/:id', (req, res) => {
    try {
        taskService.deleteTask(req.params.id);
        res.status(204).send();
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
});

module.exports = router;

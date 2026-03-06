const express = require('express');
const router = express.Router();
const historyService = require('../services/historyService');

// GET /api/history — get recent search history
router.get('/', (req, res, next) => {
    try {
        const history = historyService.getAll();
        res.json(history);
    } catch (error) {
        next(error);
    }
});

// DELETE /api/history/:id — remove single history item
router.delete('/:id', (req, res, next) => {
    try {
        const deleted = historyService.deleteOne(req.params.id);
        if (!deleted) {
            return res.status(404).json({ error: 'History item not found' });
        }
        res.status(204).send();
    } catch (error) {
        next(error);
    }
});

// DELETE /api/history — clear all history
router.delete('/', (req, res, next) => {
    try {
        historyService.clearAll();
        res.status(204).send();
    } catch (error) {
        next(error);
    }
});

module.exports = router;

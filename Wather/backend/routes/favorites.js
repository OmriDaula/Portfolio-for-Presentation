const express = require('express');
const router = express.Router();
const favoritesService = require('../services/favoritesService');

// GET /api/favorites — list all favorites
router.get('/', (req, res, next) => {
    try {
        const favorites = favoritesService.getAll();
        res.json(favorites);
    } catch (error) {
        next(error);
    }
});

// POST /api/favorites — add city to favorites
router.post('/', (req, res, next) => {
    try {
        const { city, country, lat, lon } = req.body;
        if (!city) {
            return res.status(400).json({ error: 'City name is required' });
        }
        const favorite = favoritesService.add({ city, country, lat, lon });
        res.status(201).json(favorite);
    } catch (error) {
        if (error.message.includes('already in favorites')) {
            return res.status(409).json({ error: error.message });
        }
        next(error);
    }
});

// DELETE /api/favorites/:id — remove from favorites
router.delete('/:id', (req, res, next) => {
    try {
        const deleted = favoritesService.remove(req.params.id);
        if (!deleted) {
            return res.status(404).json({ error: 'Favorite not found' });
        }
        res.status(204).send();
    } catch (error) {
        next(error);
    }
});

module.exports = router;

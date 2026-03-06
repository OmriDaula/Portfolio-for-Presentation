const express = require('express');
const router = express.Router();
const { getCurrentWeather, getForecast } = require('../services/weatherService');
const historyService = require('../services/historyService');

// GET /api/weather/:city — Current weather + auto-save to history
router.get('/:city', async (req, res, next) => {
    try {
        const { city } = req.params;
        const weather = await getCurrentWeather(city);

        // Auto-save to search history
        try {
            historyService.add({
                city: weather.city,
                country: weather.country,
                lat: weather.lat,
                lon: weather.lon,
            });
        } catch (err) {
            console.warn('Failed to save to history:', err.message);
        }

        res.json(weather);
    } catch (error) {
        next(error);
    }
});

// GET /api/forecast/:city — 5-day forecast
router.get('/forecast/:city', async (req, res, next) => {
    try {
        const { city } = req.params;
        const forecast = await getForecast(city);
        res.json(forecast);
    } catch (error) {
        next(error);
    }
});

module.exports = router;

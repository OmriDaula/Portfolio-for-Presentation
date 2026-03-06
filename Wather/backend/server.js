const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const weatherRoutes = require('./routes/weather');
const favoritesRoutes = require('./routes/favorites');
const historyRoutes = require('./routes/history');
const errorHandler = require('./middleware/errorHandler');
const { setApiKey, getApiKey } = require('./services/weatherService');

const app = express();
const PORT = process.env.PORT || 5002;

// ==============================
// Middleware
// ==============================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 200,
    message: { error: 'Too many requests, please try again later' },
});
app.use('/api/', limiter);

// ==============================
// Config — runtime API key
// ==============================
app.post('/api/config', (req, res) => {
    const { apiKey } = req.body;
    if (!apiKey || apiKey.trim().length === 0) {
        return res.status(400).json({ error: 'API key is required' });
    }
    setApiKey(apiKey.trim());
    console.log('🔑 API key configured successfully');
    res.json({ status: 'ok', message: 'API key configured' });
});

app.get('/api/config/status', (req, res) => {
    res.json({ configured: !!getApiKey() });
});

// ==============================
// Routes
// ==============================
app.use('/api/weather', weatherRoutes);
app.use('/api/forecast', weatherRoutes);
app.use('/api/favorites', favoritesRoutes);
app.use('/api/history', historyRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        apiKeyConfigured: !!getApiKey(),
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({ error: `Route ${req.originalUrl} not found` });
});

// Error handler (must be last!)
app.use(errorHandler);

// ==============================
// Start Server
// ==============================
app.listen(PORT, () => {
    console.log(`
🌤️  WeatherScope Backend
================================
🚀 Server running on port ${PORT}
📡 API: http://localhost:${PORT}/api
🔑 API Key: Waiting for configuration via app...
================================
  `);
});

module.exports = app;

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const weatherRoutes = require("./routes/weather");
const favoritesRoutes = require("./routes/favorites");
const historyRoutes = require("./routes/history");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

// ==============================
// Middleware
// ==============================
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting - מניעת שימוש יתר ב-API
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 דקות
  max: 100,
  message: { error: "Too many requests, please try again later" },
});
app.use("/api/", limiter);

// ==============================
// Routes
// ==============================
app.use("/api/weather", weatherRoutes);
app.use("/api/forecast", weatherRoutes); // forecast route בתוך weather router
app.use("/api/favorites", favoritesRoutes);
app.use("/api/history", historyRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({ error: `Route ${req.originalUrl} not found` });
});

// Error handler (חייב להיות אחרון!)
app.use(errorHandler);

// ==============================
// Start Server
// ==============================
app.listen(PORT, () => {
  console.log(`
🌤️  Weather App Backend
================================
🚀 Server running on port ${PORT}
🌍 Environment: ${process.env.NODE_ENV || "development"}
📡 API: http://localhost:${PORT}/api
🔑 API Key: ${process.env.OPENWEATHER_API_KEY ? "✅ Configured" : "❌ Missing!"}
================================
  `);
});

module.exports = app;

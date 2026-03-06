const db = require('../db/database');

const CACHE_TTL_MINUTES = 30;

/**
 * Get cached data by key
 * Returns null if not found or expired
 */
function getCache(key) {
    const stmt = db.prepare(`
        SELECT data FROM weather_cache 
        WHERE cache_key = ? AND expires_at > datetime('now')
    `);
    const row = stmt.get(key);
    if (row) {
        return JSON.parse(row.data);
    }
    // Clean expired entries
    db.prepare(`DELETE FROM weather_cache WHERE expires_at <= datetime('now')`).run();
    return null;
}

/**
 * Set cache data with TTL
 */
function setCache(key, data) {
    const stmt = db.prepare(`
        INSERT OR REPLACE INTO weather_cache (cache_key, data, cached_at, expires_at)
        VALUES (?, ?, datetime('now'), datetime('now', '+${CACHE_TTL_MINUTES} minutes'))
    `);
    stmt.run(key, JSON.stringify(data));
}

/**
 * Clear all cache
 */
function clearCache() {
    db.prepare(`DELETE FROM weather_cache`).run();
}

module.exports = { getCache, setCache, clearCache };

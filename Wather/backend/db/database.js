const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.resolve(__dirname, '../weather.sqlite');
const db = new Database(dbPath);

// Enable WAL mode for better read performance
db.pragma('journal_mode = WAL');

const initializeDB = () => {
    db.exec(`
        CREATE TABLE IF NOT EXISTS search_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            city_name TEXT NOT NULL,
            country_code TEXT,
            lat REAL,
            lon REAL,
            searched_at TEXT DEFAULT (datetime('now'))
        )
    `);

    db.exec(`
        CREATE TABLE IF NOT EXISTS favorite_cities (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            city_name TEXT NOT NULL,
            country_code TEXT,
            lat REAL,
            lon REAL,
            added_at TEXT DEFAULT (datetime('now')),
            UNIQUE(city_name, country_code)
        )
    `);

    db.exec(`
        CREATE TABLE IF NOT EXISTS weather_cache (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            cache_key TEXT UNIQUE NOT NULL,
            data TEXT NOT NULL,
            cached_at TEXT DEFAULT (datetime('now')),
            expires_at TEXT NOT NULL
        )
    `);

    // Create indexes for fast lookups
    db.exec(`CREATE INDEX IF NOT EXISTS idx_cache_key ON weather_cache(cache_key)`);
    db.exec(`CREATE INDEX IF NOT EXISTS idx_cache_expires ON weather_cache(expires_at)`);
    db.exec(`CREATE INDEX IF NOT EXISTS idx_history_searched ON search_history(searched_at)`);
};

initializeDB();

module.exports = db;

const Database = require('better-sqlite3');
const path = require('path');

// Create or connect to the SQLite DB
const dbPath = path.resolve(__dirname, '../../database.sqlite');
const db = new Database(dbPath);

// Initialize Schema
const initializeDB = () => {
    const createTableQuery = `
        CREATE TABLE IF NOT EXISTS tasks (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            description TEXT,
            status TEXT DEFAULT 'PENDING',
            priority TEXT DEFAULT 'MEDIUM',
            dueDate TEXT,
            createdAt TEXT NOT NULL,
            updatedAt TEXT NOT NULL
        )
    `;
    db.exec(createTableQuery);
};

initializeDB();

module.exports = db;

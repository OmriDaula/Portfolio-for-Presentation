const db = require('../db/database');

class HistoryService {
    getAll(limit = 10) {
        const stmt = db.prepare(`
            SELECT * FROM search_history 
            ORDER BY searched_at DESC 
            LIMIT ?
        `);
        return stmt.all(limit);
    }

    add(cityData) {
        const stmt = db.prepare(`
            INSERT INTO search_history (city_name, country_code, lat, lon)
            VALUES (?, ?, ?, ?)
        `);
        const info = stmt.run(
            cityData.city,
            cityData.country,
            cityData.lat,
            cityData.lon
        );
        return { id: info.lastInsertRowid, ...cityData };
    }

    deleteOne(id) {
        const stmt = db.prepare(`DELETE FROM search_history WHERE id = ?`);
        return stmt.run(id).changes > 0;
    }

    clearAll() {
        const stmt = db.prepare(`DELETE FROM search_history`);
        return stmt.run().changes;
    }
}

module.exports = new HistoryService();

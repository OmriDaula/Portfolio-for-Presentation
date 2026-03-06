const db = require('../db/database');

class FavoritesService {
    getAll() {
        const stmt = db.prepare(`
            SELECT * FROM favorite_cities 
            ORDER BY added_at DESC
        `);
        return stmt.all();
    }

    add(cityData) {
        try {
            const stmt = db.prepare(`
                INSERT INTO favorite_cities (city_name, country_code, lat, lon)
                VALUES (?, ?, ?, ?)
            `);
            const info = stmt.run(
                cityData.city,
                cityData.country,
                cityData.lat,
                cityData.lon
            );
            return { id: info.lastInsertRowid, ...cityData };
        } catch (error) {
            if (error.message.includes('UNIQUE constraint')) {
                throw new Error('City is already in favorites');
            }
            throw error;
        }
    }

    remove(id) {
        const stmt = db.prepare(`DELETE FROM favorite_cities WHERE id = ?`);
        return stmt.run(id).changes > 0;
    }
}

module.exports = new FavoritesService();

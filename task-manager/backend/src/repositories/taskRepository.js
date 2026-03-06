const db = require('../config/db');

class TaskRepository {
    getAll(statusFilter = null) {
        if (statusFilter) {
            const stmt = db.prepare('SELECT * FROM tasks WHERE status = ? ORDER BY createdAt DESC');
            return stmt.all(statusFilter);
        }
        const stmt = db.prepare('SELECT * FROM tasks ORDER BY createdAt DESC');
        return stmt.all();
    }

    getById(id) {
        const stmt = db.prepare('SELECT * FROM tasks WHERE id = ?');
        return stmt.get(id);
    }

    create(task) {
        const stmt = db.prepare(`
            INSERT INTO tasks (id, title, description, status, priority, dueDate, createdAt, updatedAt)
            VALUES (@id, @title, @description, @status, @priority, @dueDate, @createdAt, @updatedAt)
        `);
        stmt.run(task);
        return task;
    }

    update(id, updates) {
        const stmt = db.prepare(`
            UPDATE tasks 
            SET title = @title, 
                description = @description, 
                priority = @priority,
                dueDate = @dueDate,
                updatedAt = @updatedAt
            WHERE id = @id
        `);
        stmt.run({ ...updates, id, updatedAt: new Date().toISOString() });
        return this.getById(id);
    }

    updateStatus(id, newStatus) {
        const stmt = db.prepare('UPDATE tasks SET status = ?, updatedAt = ? WHERE id = ?');
        stmt.run(newStatus, new Date().toISOString(), id);
        return this.getById(id);
    }

    delete(id) {
        const stmt = db.prepare('DELETE FROM tasks WHERE id = ?');
        return stmt.run(id).changes > 0;
    }
}

module.exports = new TaskRepository();

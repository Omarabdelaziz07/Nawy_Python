const db = require('../config/database');

class FollowUp {
  static create(clientId, scheduledDate, message) {
    const stmt = db.prepare(`
      INSERT INTO follow_ups (client_id, scheduled_date, message)
      VALUES (?, ?, ?)
    `);
    const result = stmt.run(clientId, scheduledDate, message);
    return this.findById(result.lastInsertRowid);
  }

  static findById(id) {
    const stmt = db.prepare('SELECT * FROM follow_ups WHERE id = ?');
    return stmt.get(id);
  }

  static findByClientId(clientId) {
    const stmt = db.prepare(`
      SELECT * FROM follow_ups 
      WHERE client_id = ? 
      ORDER BY scheduled_date DESC
    `);
    return stmt.all(clientId);
  }

  static getPending() {
    const stmt = db.prepare(`
      SELECT f.*, c.phone_number, c.name 
      FROM follow_ups f
      JOIN clients c ON f.client_id = c.id
      WHERE f.scheduled_date <= datetime('now')
      AND f.status = 'pending'
      ORDER BY f.scheduled_date ASC
    `);
    return stmt.all();
  }

  static updateStatus(id, status) {
    const stmt = db.prepare('UPDATE follow_ups SET status = ? WHERE id = ?');
    stmt.run(status, id);
    return this.findById(id);
  }

  static getAll(limit = 100, offset = 0) {
    const stmt = db.prepare(`
      SELECT f.*, c.name, c.phone_number 
      FROM follow_ups f
      JOIN clients c ON f.client_id = c.id
      ORDER BY f.scheduled_date DESC
      LIMIT ? OFFSET ?
    `);
    return stmt.all(limit, offset);
  }

  static delete(id) {
    const stmt = db.prepare('DELETE FROM follow_ups WHERE id = ?');
    return stmt.run(id);
  }
}

module.exports = FollowUp;

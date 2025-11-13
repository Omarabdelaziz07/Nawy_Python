const db = require('../config/database');

class Meeting {
  static create(clientId, meetingType, scheduledDate, notes = null) {
    const stmt = db.prepare(`
      INSERT INTO meetings (client_id, meeting_type, scheduled_date, notes)
      VALUES (?, ?, ?, ?)
    `);
    const result = stmt.run(clientId, meetingType, scheduledDate, notes);
    return this.findById(result.lastInsertRowid);
  }

  static findById(id) {
    const stmt = db.prepare('SELECT * FROM meetings WHERE id = ?');
    return stmt.get(id);
  }

  static findByClientId(clientId) {
    const stmt = db.prepare(`
      SELECT * FROM meetings 
      WHERE client_id = ? 
      ORDER BY scheduled_date DESC
    `);
    return stmt.all(clientId);
  }

  static getUpcoming(limit = 50) {
    const stmt = db.prepare(`
      SELECT m.*, c.name, c.phone_number 
      FROM meetings m
      JOIN clients c ON m.client_id = c.id
      WHERE m.scheduled_date >= datetime('now')
      AND m.status = 'scheduled'
      ORDER BY m.scheduled_date ASC
      LIMIT ?
    `);
    return stmt.all(limit);
  }

  static updateStatus(id, status) {
    const stmt = db.prepare('UPDATE meetings SET status = ? WHERE id = ?');
    stmt.run(status, id);
    return this.findById(id);
  }

  static getAll(limit = 100, offset = 0) {
    const stmt = db.prepare(`
      SELECT m.*, c.name, c.phone_number 
      FROM meetings m
      JOIN clients c ON m.client_id = c.id
      ORDER BY m.scheduled_date DESC
      LIMIT ? OFFSET ?
    `);
    return stmt.all(limit, offset);
  }

  static delete(id) {
    const stmt = db.prepare('DELETE FROM meetings WHERE id = ?');
    return stmt.run(id);
  }
}

module.exports = Meeting;

const db = require('../config/database');

class Conversation {
  static create(clientId, message, sender) {
    const stmt = db.prepare(`
      INSERT INTO conversations (client_id, message, sender)
      VALUES (?, ?, ?)
    `);
    const result = stmt.run(clientId, message, sender);
    return this.findById(result.lastInsertRowid);
  }

  static findById(id) {
    const stmt = db.prepare('SELECT * FROM conversations WHERE id = ?');
    return stmt.get(id);
  }

  static findByClientId(clientId, limit = 50) {
    const stmt = db.prepare(`
      SELECT * FROM conversations 
      WHERE client_id = ? 
      ORDER BY timestamp DESC 
      LIMIT ?
    `);
    return stmt.all(clientId, limit);
  }

  static getRecentConversations(clientId, count = 10) {
    const conversations = this.findByClientId(clientId, count);
    return conversations.reverse(); // Return in chronological order
  }

  static getAll(limit = 100, offset = 0) {
    const stmt = db.prepare(`
      SELECT c.*, cl.name, cl.phone_number 
      FROM conversations c
      JOIN clients cl ON c.client_id = cl.id
      ORDER BY c.timestamp DESC 
      LIMIT ? OFFSET ?
    `);
    return stmt.all(limit, offset);
  }

  static deleteByClientId(clientId) {
    const stmt = db.prepare('DELETE FROM conversations WHERE client_id = ?');
    return stmt.run(clientId);
  }
}

module.exports = Conversation;

const db = require('../config/database');

class Client {
  static create(phoneNumber, name = null, email = null, preferences = null) {
    const stmt = db.prepare(`
      INSERT INTO clients (phone_number, name, email, preferences)
      VALUES (?, ?, ?, ?)
    `);
    const result = stmt.run(phoneNumber, name, email, preferences);
    return this.findById(result.lastInsertRowid);
  }

  static findById(id) {
    const stmt = db.prepare('SELECT * FROM clients WHERE id = ?');
    return stmt.get(id);
  }

  static findByPhoneNumber(phoneNumber) {
    const stmt = db.prepare('SELECT * FROM clients WHERE phone_number = ?');
    return stmt.get(phoneNumber);
  }

  static findOrCreate(phoneNumber) {
    let client = this.findByPhoneNumber(phoneNumber);
    if (!client) {
      client = this.create(phoneNumber);
    }
    return client;
  }

  static update(id, data) {
    const fields = [];
    const values = [];
    
    if (data.name !== undefined) {
      fields.push('name = ?');
      values.push(data.name);
    }
    if (data.email !== undefined) {
      fields.push('email = ?');
      values.push(data.email);
    }
    if (data.preferences !== undefined) {
      fields.push('preferences = ?');
      values.push(typeof data.preferences === 'object' ? JSON.stringify(data.preferences) : data.preferences);
    }
    
    fields.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    const stmt = db.prepare(`UPDATE clients SET ${fields.join(', ')} WHERE id = ?`);
    stmt.run(...values);
    return this.findById(id);
  }

  static getAll(limit = 100, offset = 0) {
    const stmt = db.prepare('SELECT * FROM clients ORDER BY created_at DESC LIMIT ? OFFSET ?');
    return stmt.all(limit, offset);
  }

  static delete(id) {
    const stmt = db.prepare('DELETE FROM clients WHERE id = ?');
    return stmt.run(id);
  }
}

module.exports = Client;

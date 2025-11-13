const db = require('../config/database');

class AgentSettings {
  static get() {
    const stmt = db.prepare('SELECT * FROM agent_settings ORDER BY id DESC LIMIT 1');
    return stmt.get();
  }

  static update(agentName, companyName) {
    const settings = this.get();
    if (settings) {
      const stmt = db.prepare(`
        UPDATE agent_settings 
        SET agent_name = ?, company_name = ?, updated_at = CURRENT_TIMESTAMP 
        WHERE id = ?
      `);
      stmt.run(agentName, companyName, settings.id);
    } else {
      const stmt = db.prepare(`
        INSERT INTO agent_settings (agent_name, company_name)
        VALUES (?, ?)
      `);
      stmt.run(agentName, companyName);
    }
    return this.get();
  }
}

module.exports = AgentSettings;

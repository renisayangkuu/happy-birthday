const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'messages.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    name      TEXT NOT NULL,
    message   TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = {
  saveMessage: (name, message) => {
    return db.prepare('INSERT INTO messages (name, message) VALUES (?, ?)').run(name, message);
  },
  getMessages: () => {
    return db.prepare('SELECT * FROM messages ORDER BY created_at DESC').all();
  }
};

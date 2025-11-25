const sqlite3 = require('sqlite3').verbose(); 

const db = new sqlite3.Database('./db/travel_wishlist.db', (err) => {
  if (err) {
    console.error('Could not connect to database', err.message);
  } else {
    console.log('Connected to the SQLite database.');
    db.run(`CREATE TABLE IF NOT EXISTS wishlist (
              id INTEGER PRIMARY KEY AUTOINCREMENT, 
              country VARCHAR(64) NOT NULL,
              notes VARCHAR(255) NOT NULL,
              is_visited BOOLEAN NOT NULL
      )`);
  }
});

process.on('SIGINT', () => {
  db.close((err) => {
  if (err) {
    console.error('Error closing the database:', err.message);
  }
    console.log('Database connection closed.');
    process.exit(0);
  });
});

module.exports = db;
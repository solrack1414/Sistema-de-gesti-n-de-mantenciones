const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../database/mantenciones.db');
const initPath = path.join(__dirname, '../database/init.sql');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error conectando a SQLite:', err.message);
  } else {
    console.log('Conectado a SQLite');

    const initSQL = fs.readFileSync(initPath, 'utf8');

    db.exec(initSQL, (err) => {
      if (err) {
        console.error('Error creando tablas:', err.message);
      } else {
        console.log('Tablas verificadas correctamente');
      }
    });
  }
});

module.exports = db;
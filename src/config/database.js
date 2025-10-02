const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const dbPath = process.env.DB_PATH || './database/football.db';
const dbDir = path.dirname(dbPath);

// Crear directorio si no existe
if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
}

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error al conectar con la base de datos:', err.message);
    } else {
        console.log('Conectado a la base de datos SQLite');
        initDatabase();
    }
});

function initDatabase() {
    // Tabla de usuarios
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
                                             id INTEGER PRIMARY KEY AUTOINCREMENT,
                                             nombre TEXT NOT NULL,
                                             username TEXT UNIQUE NOT NULL,
                                             email TEXT UNIQUE NOT NULL,
                                             password TEXT NOT NULL,
                                             created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Tabla de jugadores
    db.run(`
        CREATE TABLE IF NOT EXISTS players (
                                               id INTEGER PRIMARY KEY AUTOINCREMENT,
                                               nombre TEXT NOT NULL,
                                               apellido TEXT NOT NULL,
                                               numero INTEGER NOT NULL,
                                               posicion TEXT NOT NULL,
                                               equipo TEXT NOT NULL,
                                               nacionalidad TEXT NOT NULL,
                                               imagen TEXT,
                                               created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Tabla de equipos de usuarios
    db.run(`
        CREATE TABLE IF NOT EXISTS user_teams (
                                                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                                                  user_id INTEGER NOT NULL,
                                                  nombre_equipo TEXT NOT NULL,
                                                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                                                  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                                                  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
    `);

    // Tabla de jugadores en equipos de usuarios
    db.run(`
        CREATE TABLE IF NOT EXISTS team_players (
                                                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                                                    team_id INTEGER NOT NULL,
                                                    player_id INTEGER NOT NULL,
                                                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                                                    FOREIGN KEY (team_id) REFERENCES user_teams(id) ON DELETE CASCADE,
            FOREIGN KEY (player_id) REFERENCES players(id) ON DELETE CASCADE,
            UNIQUE(team_id, player_id)
            )
    `, () => {
        console.log('Tablas creadas o ya existentes');
    });
}

module.exports = db;
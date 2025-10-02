const db = require('../config/database');

class PlayerModel {
    static async getAll() {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM players ORDER BY apellido, nombre';

            db.all(query, [], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    }

    static async getByPosition(posicion) {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM players WHERE posicion = ? ORDER BY apellido, nombre';

            db.all(query, [posicion], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    }

    static async getById(id) {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM players WHERE id = ?';

            db.get(query, [id], (err, row) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(row);
                }
            });
        });
    }

    static async create(nombre, apellido, numero, posicion, equipo, nacionalidad, imagen) {
        return new Promise((resolve, reject) => {
            const query = `
                INSERT INTO players (nombre, apellido, numero, posicion, equipo, nacionalidad, imagen)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `;

            db.run(query, [nombre, apellido, numero, posicion, equipo, nacionalidad, imagen], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve({ id: this.lastID, nombre, apellido, numero, posicion, equipo, nacionalidad, imagen });
                }
            });
        });
    }

    static async searchByName(searchTerm) {
        return new Promise((resolve, reject) => {
            const query = `
                SELECT * FROM players
                WHERE nombre LIKE ? OR apellido LIKE ?
                ORDER BY apellido, nombre
            `;
            const term = `%${searchTerm}%`;

            db.all(query, [term, term], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    }

    static async update(id, nombre, apellido, numero, posicion, equipo, nacionalidad, imagen) {
        return new Promise((resolve, reject) => {
            const query = `
        UPDATE players 
        SET nombre = ?, apellido = ?, numero = ?, posicion = ?, equipo = ?, nacionalidad = ?, imagen = ?
        WHERE id = ?
      `;

            db.run(query, [nombre, apellido, numero, posicion, equipo, nacionalidad, imagen, id], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve({ changes: this.changes });
                }
            });
        });
    }

    static async delete(id) {
        return new Promise((resolve, reject) => {
            const query = 'DELETE FROM players WHERE id = ?';

            db.run(query, [id], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve({ changes: this.changes });
                }
            });
        });
    }
}

module.exports = PlayerModel;
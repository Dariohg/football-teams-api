const db = require('../config/database');
const bcrypt = require('bcryptjs');

class UserModel {
    static async create(nombre, username, email, password) {
        return new Promise(async (resolve, reject) => {
            try {
                const hashedPassword = await bcrypt.hash(password, 10);

                const query = `
          INSERT INTO users (nombre, username, email, password)
          VALUES (?, ?, ?, ?)
        `;

                db.run(query, [nombre, username, email, hashedPassword], function(err) {
                    if (err) {
                        reject(err);
                    } else {
                        resolve({ id: this.lastID, nombre, username, email });
                    }
                });
            } catch (error) {
                reject(error);
            }
        });
    }

    static async findByUsername(username) {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM users WHERE username = ?';

            db.get(query, [username], (err, row) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(row);
                }
            });
        });
    }

    static async findByEmail(email) {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM users WHERE email = ?';

            db.get(query, [email], (err, row) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(row);
                }
            });
        });
    }

    static async findById(id) {
        return new Promise((resolve, reject) => {
            const query = 'SELECT id, nombre, username, email, created_at FROM users WHERE id = ?';

            db.get(query, [id], (err, row) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(row);
                }
            });
        });
    }

    static async comparePassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }
}

module.exports = UserModel;
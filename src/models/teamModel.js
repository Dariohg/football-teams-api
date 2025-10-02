const db = require('../config/database');

class TeamModel {
    static async create(userId, nombreEquipo) {
        return new Promise((resolve, reject) => {
            const query = `
        INSERT INTO user_teams (user_id, nombre_equipo)
        VALUES (?, ?)
      `;

            db.run(query, [userId, nombreEquipo], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve({ id: this.lastID, user_id: userId, nombre_equipo: nombreEquipo });
                }
            });
        });
    }

    static async getByUserId(userId) {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM user_teams WHERE user_id = ?';

            db.all(query, [userId], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    }

    static async getById(teamId) {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM user_teams WHERE id = ?';

            db.get(query, [teamId], (err, row) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(row);
                }
            });
        });
    }

    static async getTeamWithPlayers(teamId) {
        return new Promise((resolve, reject) => {
            const query = `
        SELECT 
          ut.id as team_id,
          ut.nombre_equipo,
          ut.user_id,
          ut.created_at,
          ut.updated_at,
          p.id as player_id,
          p.nombre,
          p.apellido,
          p.numero,
          p.posicion,
          p.equipo,
          p.nacionalidad,
          p.imagen
        FROM user_teams ut
        LEFT JOIN team_players tp ON ut.id = tp.team_id
        LEFT JOIN players p ON tp.player_id = p.id
        WHERE ut.id = ?
      `;

            db.all(query, [teamId], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    if (rows.length === 0) {
                        resolve(null);
                        return;
                    }

                    const team = {
                        id: rows[0].team_id,
                        nombre_equipo: rows[0].nombre_equipo,
                        user_id: rows[0].user_id,
                        created_at: rows[0].created_at,
                        updated_at: rows[0].updated_at,
                        jugadores: rows
                            .filter(row => row.player_id !== null)
                            .map(row => ({
                                id: row.player_id,
                                nombre: row.nombre,
                                apellido: row.apellido,
                                numero: row.numero,
                                posicion: row.posicion,
                                equipo: row.equipo,
                                nacionalidad: row.nacionalidad,
                                imagen: row.imagen
                            }))
                    };

                    resolve(team);
                }
            });
        });
    }

    static async addPlayer(teamId, playerId) {
        return new Promise((resolve, reject) => {
            const query = `
        INSERT INTO team_players (team_id, player_id)
        VALUES (?, ?)
      `;

            db.run(query, [teamId, playerId], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve({ id: this.lastID, team_id: teamId, player_id: playerId });
                }
            });
        });
    }

    static async removePlayer(teamId, playerId) {
        return new Promise((resolve, reject) => {
            const query = 'DELETE FROM team_players WHERE team_id = ? AND player_id = ?';

            db.run(query, [teamId, playerId], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve({ changes: this.changes });
                }
            });
        });
    }

    static async update(teamId, nombreEquipo) {
        return new Promise((resolve, reject) => {
            const query = `
        UPDATE user_teams 
        SET nombre_equipo = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `;

            db.run(query, [nombreEquipo, teamId], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve({ changes: this.changes });
                }
            });
        });
    }

    static async delete(teamId) {
        return new Promise((resolve, reject) => {
            const query = 'DELETE FROM user_teams WHERE id = ?';

            db.run(query, [teamId], function(err) {
                if (err) {
                    reject(err);
                } else {
                    resolve({ changes: this.changes });
                }
            });
        });
    }

    static async getTeamPlayers(teamId) {
        return new Promise((resolve, reject) => {
            const query = `
        SELECT p.* FROM players p
        INNER JOIN team_players tp ON p.id = tp.player_id
        WHERE tp.team_id = ?
      `;

            db.all(query, [teamId], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        });
    }
}

module.exports = TeamModel;
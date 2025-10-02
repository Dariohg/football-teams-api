const TeamModel = require('../models/teamModel');
const PlayerModel = require('../models/playerModel');

class TeamController {
    // Crear un nuevo equipo
    static async createTeam(req, res) {
        try {
            const { nombre_equipo } = req.body;
            const userId = req.user.id;

            if (!nombre_equipo || nombre_equipo.trim() === '') {
                return res.status(400).json({
                    success: false,
                    message: 'El nombre del equipo es obligatorio'
                });
            }

            const team = await TeamModel.create(userId, nombre_equipo);

            res.status(201).json({
                success: true,
                message: 'Equipo creado exitosamente',
                data: { team }
            });
        } catch (error) {
            console.error('Error al crear equipo:', error);
            res.status(500).json({
                success: false,
                message: 'Error al crear equipo',
                error: error.message
            });
        }
    }

    // Obtener todos los equipos del usuario autenticado
    static async getMyTeams(req, res) {
        try {
            const userId = req.user.id;
            const teams = await TeamModel.getByUserId(userId);

            res.status(200).json({
                success: true,
                data: {
                    count: teams.length,
                    teams
                }
            });
        } catch (error) {
            console.error('Error al obtener equipos:', error);
            res.status(500).json({
                success: false,
                message: 'Error al obtener equipos',
                error: error.message
            });
        }
    }

    // Obtener un equipo con sus jugadores
    static async getTeamById(req, res) {
        try {
            const { id } = req.params;
            const userId = req.user.id;

            const team = await TeamModel.getTeamWithPlayers(id);

            if (!team) {
                return res.status(404).json({
                    success: false,
                    message: 'Equipo no encontrado'
                });
            }

            // Verificar que el equipo pertenezca al usuario autenticado
            if (team.user_id !== userId) {
                return res.status(403).json({
                    success: false,
                    message: 'No tienes permiso para acceder a este equipo'
                });
            }

            res.status(200).json({
                success: true,
                data: { team }
            });
        } catch (error) {
            console.error('Error al obtener equipo:', error);
            res.status(500).json({
                success: false,
                message: 'Error al obtener equipo',
                error: error.message
            });
        }
    }

    // Agregar jugador al equipo
    static async addPlayerToTeam(req, res) {
        try {
            const { id } = req.params; // Team ID
            const { player_id } = req.body;
            const userId = req.user.id;

            if (!player_id) {
                return res.status(400).json({
                    success: false,
                    message: 'El ID del jugador es obligatorio'
                });
            }

            // Verificar que el equipo existe y pertenece al usuario
            const team = await TeamModel.getById(id);
            if (!team) {
                return res.status(404).json({
                    success: false,
                    message: 'Equipo no encontrado'
                });
            }

            if (team.user_id !== userId) {
                return res.status(403).json({
                    success: false,
                    message: 'No tienes permiso para modificar este equipo'
                });
            }

            // Verificar que el jugador existe
            const player = await PlayerModel.getById(player_id);
            if (!player) {
                return res.status(404).json({
                    success: false,
                    message: 'Jugador no encontrado'
                });
            }

            // Agregar jugador al equipo
            await TeamModel.addPlayer(id, player_id);

            // Obtener equipo actualizado
            const updatedTeam = await TeamModel.getTeamWithPlayers(id);

            res.status(200).json({
                success: true,
                message: 'Jugador agregado al equipo exitosamente',
                data: { team: updatedTeam }
            });
        } catch (error) {
            if (error.message.includes('UNIQUE constraint failed')) {
                return res.status(400).json({
                    success: false,
                    message: 'El jugador ya está en este equipo'
                });
            }

            console.error('Error al agregar jugador al equipo:', error);
            res.status(500).json({
                success: false,
                message: 'Error al agregar jugador al equipo',
                error: error.message
            });
        }
    }

    // Eliminar jugador del equipo
    static async removePlayerFromTeam(req, res) {
        try {
            const { id, player_id } = req.params;
            const userId = req.user.id;

            // Verificar que el equipo existe y pertenece al usuario
            const team = await TeamModel.getById(id);
            if (!team) {
                return res.status(404).json({
                    success: false,
                    message: 'Equipo no encontrado'
                });
            }

            if (team.user_id !== userId) {
                return res.status(403).json({
                    success: false,
                    message: 'No tienes permiso para modificar este equipo'
                });
            }

            // Eliminar jugador del equipo
            const result = await TeamModel.removePlayer(id, player_id);

            if (result.changes === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Jugador no encontrado en este equipo'
                });
            }

            // Obtener equipo actualizado
            const updatedTeam = await TeamModel.getTeamWithPlayers(id);

            res.status(200).json({
                success: true,
                message: 'Jugador eliminado del equipo exitosamente',
                data: { team: updatedTeam }
            });
        } catch (error) {
            console.error('Error al eliminar jugador del equipo:', error);
            res.status(500).json({
                success: false,
                message: 'Error al eliminar jugador del equipo',
                error: error.message
            });
        }
    }

    // Actualizar nombre del equipo
    static async updateTeam(req, res) {
        try {
            const { id } = req.params;
            const { nombre_equipo } = req.body;
            const userId = req.user.id;

            if (!nombre_equipo || nombre_equipo.trim() === '') {
                return res.status(400).json({
                    success: false,
                    message: 'El nombre del equipo es obligatorio'
                });
            }

            // Verificar que el equipo existe y pertenece al usuario
            const team = await TeamModel.getById(id);
            if (!team) {
                return res.status(404).json({
                    success: false,
                    message: 'Equipo no encontrado'
                });
            }

            if (team.user_id !== userId) {
                return res.status(403).json({
                    success: false,
                    message: 'No tienes permiso para modificar este equipo'
                });
            }

            // Actualizar equipo
            await TeamModel.update(id, nombre_equipo);

            // Obtener equipo actualizado
            const updatedTeam = await TeamModel.getTeamWithPlayers(id);

            res.status(200).json({
                success: true,
                message: 'Equipo actualizado exitosamente',
                data: { team: updatedTeam }
            });
        } catch (error) {
            console.error('Error al actualizar equipo:', error);
            res.status(500).json({
                success: false,
                message: 'Error al actualizar equipo',
                error: error.message
            });
        }
    }

    // Eliminar equipo
    static async deleteTeam(req, res) {
        try {
            const { id } = req.params;
            const userId = req.user.id;

            // Verificar que el equipo existe y pertenece al usuario
            const team = await TeamModel.getById(id);
            if (!team) {
                return res.status(404).json({
                    success: false,
                    message: 'Equipo no encontrado'
                });
            }

            if (team.user_id !== userId) {
                return res.status(403).json({
                    success: false,
                    message: 'No tienes permiso para eliminar este equipo'
                });
            }

            // Eliminar equipo
            await TeamModel.delete(id);

            res.status(200).json({
                success: true,
                message: 'Equipo eliminado exitosamente'
            });
        } catch (error) {
            console.error('Error al eliminar equipo:', error);
            res.status(500).json({
                success: false,
                message: 'Error al eliminar equipo',
                error: error.message
            });
        }
    }
}

module.exports = TeamController;
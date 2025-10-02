const PlayerModel = require('../models/playerModel');

class PlayerController {
    // Obtener todos los jugadores
    static async getAllPlayers(req, res) {
        try {
            const players = await PlayerModel.getAll();

            res.status(200).json({
                success: true,
                data: {
                    count: players.length,
                    players
                }
            });
        } catch (error) {
            console.error('Error al obtener jugadores:', error);
            res.status(500).json({
                success: false,
                message: 'Error al obtener jugadores',
                error: error.message
            });
        }
    }

    // Obtener jugadores por posición
    static async getPlayersByPosition(req, res) {
        try {
            const { posicion } = req.params;

            const posicionesValidas = ['Portero', 'Defensa', 'Mediocampista', 'Delantero'];

            if (!posicionesValidas.includes(posicion)) {
                return res.status(400).json({
                    success: false,
                    message: 'Posición inválida. Opciones: Portero, Defensa, Mediocampista, Delantero'
                });
            }

            const players = await PlayerModel.getByPosition(posicion);

            res.status(200).json({
                success: true,
                data: {
                    posicion,
                    count: players.length,
                    players
                }
            });
        } catch (error) {
            console.error('Error al obtener jugadores por posición:', error);
            res.status(500).json({
                success: false,
                message: 'Error al obtener jugadores',
                error: error.message
            });
        }
    }

    // Obtener un jugador por ID
    static async getPlayerById(req, res) {
        try {
            const { id } = req.params;

            const player = await PlayerModel.getById(id);

            if (!player) {
                return res.status(404).json({
                    success: false,
                    message: 'Jugador no encontrado'
                });
            }

            res.status(200).json({
                success: true,
                data: { player }
            });
        } catch (error) {
            console.error('Error al obtener jugador:', error);
            res.status(500).json({
                success: false,
                message: 'Error al obtener jugador',
                error: error.message
            });
        }
    }

    // Crear un nuevo jugador (admin)
    static async createPlayer(req, res) {
        try {
            const { nombre, apellido, numero, posicion, equipo, nacionalidad, imagen } = req.body;

            // Validaciones
            if (!nombre || !apellido || !numero || !posicion || !equipo || !nacionalidad) {
                return res.status(400).json({
                    success: false,
                    message: 'Todos los campos son obligatorios (excepto imagen)'
                });
            }

            const posicionesValidas = ['Portero', 'Defensa', 'Mediocampista', 'Delantero'];
            if (!posicionesValidas.includes(posicion)) {
                return res.status(400).json({
                    success: false,
                    message: 'Posición inválida. Opciones: Portero, Defensa, Mediocampista, Delantero'
                });
            }

            const player = await PlayerModel.create(
                nombre,
                apellido,
                numero,
                posicion,
                equipo,
                nacionalidad,
                imagen || null
            );

            res.status(201).json({
                success: true,
                message: 'Jugador creado exitosamente',
                data: { player }
            });
        } catch (error) {
            console.error('Error al crear jugador:', error);
            res.status(500).json({
                success: false,
                message: 'Error al crear jugador',
                error: error.message
            });
        }
    }

    // Buscar jugadores por nombre
    static async searchPlayers(req, res) {
        try {
            const { q } = req.query;

            if (!q || q.trim() === '') {
                return res.status(400).json({
                    success: false,
                    message: 'Parámetro de búsqueda requerido (q)'
                });
            }

            const players = await PlayerModel.searchByName(q);

            res.status(200).json({
                success: true,
                data: {
                    searchTerm: q,
                    count: players.length,
                    players
                }
            });
        } catch (error) {
            console.error('Error al buscar jugadores:', error);
            res.status(500).json({
                success: false,
                message: 'Error al buscar jugadores',
                error: error.message
            });
        }
    }

    // Actualizar un jugador
    static async updatePlayer(req, res) {
        try {
            const { id } = req.params;
            const { nombre, apellido, numero, posicion, equipo, nacionalidad, imagen } = req.body;

            // Validaciones
            if (!nombre || !apellido || !numero || !posicion || !equipo || !nacionalidad) {
                return res.status(400).json({
                    success: false,
                    message: 'Todos los campos son obligatorios (excepto imagen)'
                });
            }

            const posicionesValidas = ['Portero', 'Defensa', 'Mediocampista', 'Delantero'];
            if (!posicionesValidas.includes(posicion)) {
                return res.status(400).json({
                    success: false,
                    message: 'Posición inválida. Opciones: Portero, Defensa, Mediocampista, Delantero'
                });
            }

            // Verificar que el jugador existe
            const existingPlayer = await PlayerModel.getById(id);
            if (!existingPlayer) {
                return res.status(404).json({
                    success: false,
                    message: 'Jugador no encontrado'
                });
            }

            // Actualizar jugador
            await PlayerModel.update(
                id,
                nombre,
                apellido,
                numero,
                posicion,
                equipo,
                nacionalidad,
                imagen || null
            );

            // Obtener jugador actualizado
            const updatedPlayer = await PlayerModel.getById(id);

            res.status(200).json({
                success: true,
                message: 'Jugador actualizado exitosamente',
                data: { player: updatedPlayer }
            });
        } catch (error) {
            console.error('Error al actualizar jugador:', error);
            res.status(500).json({
                success: false,
                message: 'Error al actualizar jugador',
                error: error.message
            });
        }
    }

    // Eliminar un jugador
    static async deletePlayer(req, res) {
        try {
            const { id } = req.params;

            // Verificar que el jugador existe
            const existingPlayer = await PlayerModel.getById(id);
            if (!existingPlayer) {
                return res.status(404).json({
                    success: false,
                    message: 'Jugador no encontrado'
                });
            }

            // Eliminar jugador
            await PlayerModel.delete(id);

            res.status(200).json({
                success: true,
                message: 'Jugador eliminado exitosamente',
                data: {
                    deletedPlayer: {
                        id: existingPlayer.id,
                        nombre: existingPlayer.nombre,
                        apellido: existingPlayer.apellido
                    }
                }
            });
        } catch (error) {
            console.error('Error al eliminar jugador:', error);
            res.status(500).json({
                success: false,
                message: 'Error al eliminar jugador',
                error: error.message
            });
        }
    }
}

module.exports = PlayerController;
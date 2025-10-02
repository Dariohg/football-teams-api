const express = require('express');
const router = express.Router();
const TeamController = require('../controllers/teamController');
const authMiddleware = require('../middlewares/authMiddleware');

// Todas las rutas de equipos requieren autenticación
router.use(authMiddleware);

// Rutas de equipos
router.post('/', TeamController.createTeam);
router.get('/', TeamController.getMyTeams);
router.get('/:id', TeamController.getTeamById);
router.put('/:id', TeamController.updateTeam);
router.delete('/:id', TeamController.deleteTeam);

// Rutas para gestionar jugadores en equipos
router.post('/:id/players', TeamController.addPlayerToTeam);
router.delete('/:id/players/:player_id', TeamController.removePlayerFromTeam);

module.exports = router;
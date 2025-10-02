const express = require('express');
const router = express.Router();
const PlayerController = require('../controllers/playerController');
const authMiddleware = require('../middlewares/authMiddleware');

// Todas las rutas de jugadores requieren autenticación
router.use(authMiddleware);

// Rutas de jugadores
router.get('/', PlayerController.getAllPlayers);
router.get('/search', PlayerController.searchPlayers);
router.get('/position/:posicion', PlayerController.getPlayersByPosition);
router.get('/:id', PlayerController.getPlayerById);
router.post('/', PlayerController.createPlayer);
router.put('/:id', PlayerController.updatePlayer);
router.delete('/:id', PlayerController.deletePlayer);

module.exports = router;
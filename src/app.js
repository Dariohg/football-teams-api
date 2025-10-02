const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

// Importar rutas
const authRoutes = require('./routes/authRoutes');
const playerRoutes = require('./routes/playerRoutes');
const teamRoutes = require('./routes/teamRoutes');

// Crear aplicación
const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Ruta de bienvenida
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'API de Equipos de Fútbol',
        version: '1.0.0',
        endpoints: {
            auth: {
                register: 'POST /api/auth/register',
                login: 'POST /api/auth/login',
                profile: 'GET /api/auth/profile'
            },
            players: {
                getAll: 'GET /api/players',
                search: 'GET /api/players/search?q=nombre',
                byPosition: 'GET /api/players/position/:posicion',
                byId: 'GET /api/players/:id',
                create: 'POST /api/players'
            },
            teams: {
                create: 'POST /api/teams',
                getMyTeams: 'GET /api/teams',
                getById: 'GET /api/teams/:id',
                update: 'PUT /api/teams/:id',
                delete: 'DELETE /api/teams/:id',
                addPlayer: 'POST /api/teams/:id/players',
                removePlayer: 'DELETE /api/teams/:id/players/:player_id'
            }
        }
    });
});

// Rutas de la API
app.use('/api/auth', authRoutes);
app.use('/api/players', playerRoutes);
app.use('/api/teams', teamRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Ruta no encontrada'
    });
});

// Manejo de errores global
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: err.message
    });
});

module.exports = app;
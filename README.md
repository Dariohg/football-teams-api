# API de Equipos de Fútbol ⚽

API REST completa con arquitectura MVC para gestionar equipos de fútbol personalizados.

## 🚀 Instalación y Configuración

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar variables de entorno
Edita el archivo `.env` con tus configuraciones:
```
PORT=3000
JWT_SECRET=tu_clave_secreta_super_segura
DB_PATH=./database/football.db
```

### 3. Iniciar el servidor
```bash
# Modo desarrollo (con nodemon)
npm run dev

# Modo producción
npm start
```

El servidor estará disponible en: `http://localhost:3000`

## 📋 Endpoints de la API

### 🔐 Autenticación (`/api/auth`)

#### Registro de Usuario
```http
POST /api/auth/register
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "username": "juanp",
  "email": "juan@email.com",
  "password": "contraseña123"
}
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Usuario registrado exitosamente",
  "data": {
    "user": {
      "id": 1,
      "nombre": "Juan Pérez",
      "username": "juanp",
      "email": "juan@email.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "juanp",
  "password": "contraseña123"
}
```

#### Obtener Perfil
```http
GET /api/auth/profile
Authorization: Bearer {token}
```

---

### ⚽ Jugadores (`/api/players`)

**Nota:** Todos los endpoints de jugadores requieren autenticación (token).

#### Obtener todos los jugadores
```http
GET /api/players
Authorization: Bearer {token}
```

#### Buscar jugadores por nombre
```http
GET /api/players/search?q=messi
Authorization: Bearer {token}
```

#### Obtener jugadores por posición
```http
GET /api/players/position/Delantero
Authorization: Bearer {token}
```

Posiciones válidas:
- `Portero`
- `Defensa`
- `Mediocampista`
- `Delantero`

#### Obtener un jugador específico
```http
GET /api/players/1
Authorization: Bearer {token}
```

#### Crear un nuevo jugador
```http
POST /api/players
Authorization: Bearer {token}
Content-Type: application/json

{
  "nombre": "Cristiano",
  "apellido": "Ronaldo",
  "numero": 7,
  "posicion": "Delantero",
  "equipo": "Al Nassr",
  "nacionalidad": "Portugal",
  "imagen": "https://example.com/cr7.jpg"
}
```

---

### 🏆 Equipos (`/api/teams`)

**Nota:** Todos los endpoints de equipos requieren autenticación (token).

#### Crear un equipo
```http
POST /api/teams
Authorization: Bearer {token}
Content-Type: application/json

{
  "nombre_equipo": "Mi Dream Team"
}
```

#### Obtener mis equipos
```http
GET /api/teams
Authorization: Bearer {token}
```

#### Obtener un equipo con sus jugadores
```http
GET /api/teams/1
Authorization: Bearer {token}
```

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "team": {
      "id": 1,
      "nombre_equipo": "Mi Dream Team",
      "user_id": 1,
      "created_at": "2024-01-15 10:30:00",
      "updated_at": "2024-01-15 10:30:00",
      "jugadores": [
        {
          "id": 1,
          "nombre": "Lionel",
          "apellido": "Messi",
          "numero": 10,
          "posicion": "Delantero",
          "equipo": "Inter Miami",
          "nacionalidad": "Argentina",
          "imagen": "https://example.com/messi.jpg"
        }
      ]
    }
  }
}
```

#### Actualizar nombre del equipo
```http
PUT /api/teams/1
Authorization: Bearer {token}
Content-Type: application/json

{
  "nombre_equipo": "Los Galácticos"
}
```

#### Agregar jugador al equipo
```http
POST /api/teams/1/players
Authorization: Bearer {token}
Content-Type: application/json

{
  "player_id": 5
}
```

#### Eliminar jugador del equipo
```http
DELETE /api/teams/1/players/5
Authorization: Bearer {token}
```

#### Eliminar equipo
```http
DELETE /api/teams/1
Authorization: Bearer {token}
```

---

## 🗂️ Estructura del Proyecto

```
football-teams-api/
├── src/
│   ├── config/
│   │   └── database.js           # Configuración de SQLite
│   ├── controllers/
│   │   ├── authController.js     # Controlador de autenticación
│   │   ├── playerController.js   # Controlador de jugadores
│   │   └── teamController.js     # Controlador de equipos
│   ├── models/
│   │   ├── userModel.js          # Modelo de usuarios
│   │   ├── playerModel.js        # Modelo de jugadores
│   │   └── teamModel.js          # Modelo de equipos
│   ├── routes/
│   │   ├── authRoutes.js         # Rutas de autenticación
│   │   ├── playerRoutes.js       # Rutas de jugadores
│   │   └── teamRoutes.js         # Rutas de equipos
│   ├── middlewares/
│   │   └── authMiddleware.js     # Middleware de autenticación JWT
│   └── app.js                    # Configuración de Express
├── database/
│   └── football.db               # Base de datos SQLite
├── .env                          # Variables de entorno
├── .gitignore
├── package.json
└── server.js                     # Punto de entrada
```

---

## 🗄️ Estructura de la Base de Datos

### Tabla: users
- `id`: INTEGER (PK, AUTO_INCREMENT)
- `nombre`: TEXT
- `username`: TEXT (UNIQUE)
- `email`: TEXT (UNIQUE)
- `password`: TEXT (hash bcrypt)
- `created_at`: DATETIME

### Tabla: players
- `id`: INTEGER (PK, AUTO_INCREMENT)
- `nombre`: TEXT
- `apellido`: TEXT
- `numero`: INTEGER
- `posicion`: TEXT
- `equipo`: TEXT
- `nacionalidad`: TEXT
- `imagen`: TEXT
- `created_at`: DATETIME

### Tabla: user_teams
- `id`: INTEGER (PK, AUTO_INCREMENT)
- `user_id`: INTEGER (FK → users)
- `nombre_equipo`: TEXT
- `created_at`: DATETIME
- `updated_at`: DATETIME

### Tabla: team_players
- `id`: INTEGER (PK, AUTO_INCREMENT)
- `team_id`: INTEGER (FK → user_teams)
- `player_id`: INTEGER (FK → players)
- `created_at`: DATETIME

---

## 🔒 Autenticación

La API utiliza JWT (JSON Web Tokens) para la autenticación.

**Pasos:**
1. Registrarse o hacer login para obtener el token
2. Incluir el token en el header de cada petición:
   ```
   Authorization: Bearer {tu_token_aquí}
   ```

**Duración del token:** 7 días

---

## 🧪 Ejemplos de Uso con cURL

### Registro
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan Pérez",
    "username": "juanp",
    "email": "juan@email.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "juanp",
    "password": "password123"
  }'
```

### Obtener jugadores (requiere token)
```bash
curl -X GET http://localhost:3000/api/players \
  -H "Authorization: Bearer tu_token_aquí"
```

### Crear equipo
```bash
curl -X POST http://localhost:3000/api/teams \
  -H "Authorization: Bearer tu_token_aquí" \
  -H "Content-Type: application/json" \
  -d '{
    "nombre_equipo": "Mi Dream Team"
  }'
```

### Agregar jugador al equipo
```bash
curl -X POST http://localhost:3000/api/teams/1/players \
  -H "Authorization: Bearer tu_token_aquí" \
  -H "Content-Type: application/json" \
  -d '{
    "player_id": 14
  }'
```

---

## 📊 Jugadores Precargados

La base de datos incluye 20 jugadores famosos:

**Porteros:**
- Thibaut Courtois (Real Madrid)
- Marc-André ter Stegen (Barcelona)
- Ederson (Manchester City)

**Defensas:**
- Virgil van Dijk (Liverpool)
- Sergio Ramos (PSG)
- Marquinhos (PSG)
- Alphonso Davies (Bayern Munich)
- Trent Alexander-Arnold (Liverpool)

**Mediocampistas:**
- Kevin De Bruyne (Manchester City)
- Luka Modrić (Real Madrid)
- Bruno Fernandes (Manchester United)
- Frenkie de Jong (Barcelona)
- Joshua Kimmich (Bayern Munich)

**Delanteros:**
- Kylian Mbappé (Real Madrid)
- Erling Haaland (Manchester City)
- Robert Lewandowski (Barcelona)
- Vinícius Júnior (Real Madrid)
- Mohamed Salah (Liverpool)
- Harry Kane (Bayern Munich)
- Lionel Messi (Inter Miami)

---

## 💡 Flujo de Trabajo Típico

1. **Registro/Login del usuario**
   ```
   POST /api/auth/register o /api/auth/login
   → Obtener token
   ```

2. **Ver jugadores disponibles**
   ```
   GET /api/players
   → Ver todos los jugadores
   
   GET /api/players/position/Delantero
   → Filtrar por posición
   ```

3. **Crear tu equipo**
   ```
   POST /api/teams
   → Crear equipo con nombre
   ```

4. **Agregar jugadores a tu equipo**
   ```
   POST /api/teams/{id}/players
   → Agregar jugadores uno por uno
   ```

5. **Ver tu equipo completo**
   ```
   GET /api/teams/{id}
   → Ver equipo con todos los jugadores
   ```

6. **Editar tu equipo**
   ```
   PUT /api/teams/{id}
   → Cambiar nombre del equipo
   
   DELETE /api/teams/{id}/players/{player_id}
   → Eliminar jugador del equipo
   ```

---

## ⚠️ Códigos de Estado HTTP

- `200` - OK (petición exitosa)
- `201` - Created (recurso creado exitosamente)
- `400` - Bad Request (datos inválidos)
- `401` - Unauthorized (no autenticado o token inválido)
- `403` - Forbidden (no tiene permisos)
- `404` - Not Found (recurso no encontrado)
- `500` - Internal Server Error (error del servidor)

---

## 🛠️ Tecnologías Utilizadas

- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **SQLite3** - Base de datos embebida
- **JWT** - Autenticación con tokens
- **bcryptjs** - Hash de contraseñas
- **dotenv** - Variables de entorno
- **cors** - Cross-Origin Resource Sharing
- **body-parser** - Parseo de peticiones

---

## 🔧 Scripts Disponibles

```bash
# Iniciar en modo desarrollo (con recarga automática)
npm run dev

# Iniciar en modo producción
npm start
```

---

## 📝 Notas Importantes

1. **Seguridad:**
    - Las contraseñas se almacenan hasheadas con bcrypt
    - Los tokens JWT expiran en 7 días
    - Cambiar `JWT_SECRET` en producción

2. **Base de Datos:**
    - SQLite crea automáticamente el archivo de base de datos
    - Los jugadores iniciales se cargan automáticamente
    - La base de datos se guarda en `/database/football.db`

3. **Permisos:**
    - Los usuarios solo pueden ver/editar sus propios equipos
    - Todos los jugadores son visibles para todos los usuarios autenticados

4. **Validaciones:**
    - Los campos obligatorios son validados
    - No se pueden duplicar usernames ni emails
    - No se puede agregar el mismo jugador dos veces al mismo equipo

---

## 🐛 Solución de Problemas

### Error: "Module not found"
```bash
npm install
```

### Error: "Cannot find module 'sqlite3'"
```bash
npm install sqlite3
```

### La base de datos no se crea
- Verificar que la carpeta `/database` existe
- El servidor la crea automáticamente al iniciar

### Token inválido o expirado
- Hacer login nuevamente para obtener un nuevo token

---

## 📞 Soporte

Para reportar problemas o sugerencias, crea un issue en el repositorio del proyecto.

---

## 📄 Licencia

ISC

---

**¡Listo para armar tu equipo de ensueño! ⚽🏆**
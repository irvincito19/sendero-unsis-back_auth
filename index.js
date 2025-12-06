require('dotenv').config();
const express = require('express');
const conexion = require('./bd/conexion');
const rutasUsuarios = require('./rutas/rutasUsuarios'); 
const authRutas = require('./rutas/rutasAuth');
const { swaggerUi, specs } = require('./swagger');
const verificarToken = require('./middlewares/verificarToken'); // <-- IMPORTAR middleware

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const port = process.env.PORT;

// Configuración de Swagger
const swaggerOptions = {
    swaggerOptions: {
        authAction: {
            JWT: {
                name: "JWT",
                schema: {
                    type: "apiKey",
                    in: "header",
                    name: "Authorization",
                    description: "Ingresa: Bearer {token}"
                },
                value: "Bearer <tu_token>"
            }
        }
    }
};

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, swaggerOptions));

// ============================================
// RUTAS PÚBLICAS (sin protección)
// ============================================
app.use('/api/v1/auth', authRutas);  // Login público

app.get('/', (req, res) => {
    res.send('¡Este es el microservicio de autenticación!');
});

app.get('/api', (req, res) => {
    return res.json({ 
        message: 'API de autenticación funcionando correctamente',
        endpoints: {
            publicos: ['/api/v1/auth/login'],
            protegidos: ['/api/v1/usuarios/*']
        }
    });
});

// ============================================
// RUTAS PROTEGIDAS (requieren token JWT)
// ============================================
app.use('/api/v1/usuarios', verificarToken, rutasUsuarios); // <-- ¡AQUÍ LA PROTECCIÓN!

app.listen(port, () => {
    console.log(`🚀 Servidor corriendo en puerto ${port}`);
    console.log(`📚 Swagger: http://localhost:${port}/api-docs`);
    console.log(`🔒 Rutas protegidas: /api/v1/usuarios/*`);
    console.log(`🔓 Rutas públicas: /api/v1/auth/*`);
});

module.exports = { conexion };
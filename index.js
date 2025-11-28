require('dotenv').config();
const express = require('express');
const conexion = require('./bd/conexion');
const rutasUsuarios = require('./rutas/rutasUsuarios'); 
const { swaggerUi, specs } = require('./swagger');


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // <- Necesario si usas formularios

const port = process.env.PORT;

//Configuración de Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.use('/api/v1/usuarios', rutasUsuarios);

/**
 * @swagger
 * /:
 *   get:
 *     summary: Página de inicio del microservicio
 *     description: Retorna un mensaje de bienvenida
 *     responses:
 *       200:
 *         description: Mensaje de bienvenida
 *         content:
 *           text/plain:
 *             schema:
 *               type: string
 *               example: "¡Este es el microservicio de autenticación!"
 */
app.get('/',(req, res) => {
        res.send('!Este es el microservicio de autenticación!');
    }
)

/**
 * @swagger
 * /api:
 *   get:
 *     summary: Verificar estado de la API
 *     description: Retorna el estado de la API de autenticación
 *     responses:
 *       200:
 *         description: API funcionando correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "API de autenticación funcionando correctamente"
 */
app.get('/api',(req, res) => {
        return res.json({message: 'API de autenticación funcionando correctamente'});
    }
)

app.listen(port,() => {
        console.log(` 🚀 Servidor de autenticación corriendo en el puerto ${port}`);
        console.log(` 📚 Documentación disponible en http://localhost:${port}/api-docs`);
    }
);  

module.exports = {
    conexion
}








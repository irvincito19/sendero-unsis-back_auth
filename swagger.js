// swagger.js
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Autenticación',
      version: '1.0.0',
      description: 'Microservicio de autenticación de usuarios - Proyecto Sendero UNSIS',
      contact: {
        name: 'Irving Ulises Hernández Miguel',
        email: 'irving.u.h.m@gmail.com'
      }
    },
    servers: [
      {
        url: `http://localhost:3000`,
        description: 'Servidor local'
      }
    ]
  },
  apis: ['./rutas/*.js'], // Ruta donde buscarás la documentación
};

const specs = swaggerJsdoc(options);

module.exports = { swaggerUi, specs };
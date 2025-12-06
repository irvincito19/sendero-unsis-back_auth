const express = require('express');
const router = express.Router();

const controladorUsuario = require('../controladores/usuarioControlador');


/**
 * @swagger
 * components:
 *   schemas:
 *     Usuario:
 *       type: object
 *       required:
 *         - nombre
 *       properties:
 *         id:
 *           type: integer
 *           description: ID auto-generado del usuario
 *         username:
 *           type: string
 *           description: Nombre completo del usuario
 *         password:
 *           type: string
 *           format: password
 *           description: Contraseña del usuario
 *         nombre_completo:
 *           type: string
 *           description: Nombre completo del usuario
 *         id_carrera:
 *           type: integer
 *           description: ID de la Carrera al que pertenece
 *         es_admin:
 *           type: integer
 *           description: Si es administrador del sistema o no
 *           default: 0
 *         activo:
 *           type: integer
 *           description: Si el usuario está activo en el sistema o no
 *           default: 1
 *         fecha_registro:
 *           type: string
 *           description: Fecha en que se registra el usuario por primera vez
 *         ultimo_login:
 *           type: string
 *           description: Fecha en que se loguea por última vez
 *       example:
 *         id: 1
 *         usernamer: "irvin123"
 *         password: "12345678"
 *         nombre_completo: "Irving Ulises Hernández Miguel"
 *         id_carrera: 8
 *         es_admin: 1
 *         activo: 1
 *         fecha_registro: "2025-01-15"
 *         ultimo_login: "2025-01-15 10:30:00"
 *   parameters:
 *     idUsuario:
 *       in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: integer
 *       description: ID del usuario
 */

/**
 * @swagger
 * tags:
 *   name: Usuarios
 *   description: Endpoints para gestión de usuarios
 */

// Definición de rutas para usuarios

// Crear un nuevo usuario
/**
 * @swagger
 * /api/v1/usuarios:
 *   post:
 *     summary: Crear un nuevo usuario
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     description: Registra un nuevo usuario en el sistema
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Usuario'
 *           example:
 *             username: "ali123"
 *             password: "246810"
 *             nombre_completo: "Alicia Miguel Vásquez"
 *             id_carrera: 2
 *             es_admin: 0
 *             activo: 1
 *             fecha_registro: "2025-01-15"
 *             ultimo_login: "2025-01-15 10:30:00"
 *     responses:
 *       201:
 *         description: Usuario creado exitosamente
 *         content:
 *           application/json:
 *             example:
 *               usuario: "89"
 *               nombre: "ali123"
 *       400:
 *         description: Datos de entrada inválidos
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             example:
 *               error: "Error al crear usuario: características del error"
 */
router.post('/',controladorUsuario.crearUsuario);

// Listar todos los usuarios
/**
 * @swagger
 * /api/v1/usuarios:
 *   get:
 *     summary: Listar todos los usuarios
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     description: Obtiene una lista de todos los usuarios registrados 
 *     responses:
 *       200:
 *         description: Lista de usuarios obtenida exitosamente
 *         content:
 *           application/json:
 *             example:
 *                   - id: 1
 *                     username: "juan"
 *                     password: "juan123"
 *                     nombre_completo: "Juan Pérez"
 *                     id_carrera: null
 *                     es_admin: 1
 *                     activo: 1
 *                     fecha_registro: "2025-01-15"
 *                     ultimo_login: "2025-01-15 10:30:00"
 *                     nombre_carrera: null
 *                   - id: 2
 *                     usernamer: "ali123"
 *                     password: "246810"
 *                     nombre_completo: "Alicia Miguel Vásquez"
 *                     id_carrera: 2
 *                     es_admin: 0
 *                     activo: 1
 *                     fecha_registro: "2025-01-15"
 *                     ultimo_login: null
 *                     nombre_carrera: "LICENCIATURA EN ENFERMERÍA"
 *                   - id: 1
 *                     usernamer: "irvin123"
 *                     password: "12345678"
 *                     nombre_completo: "Irving Ulises Hernández Miguel"
 *                     id_carrera: 8
 *                     es_admin: 1
 *                     activo: 1
 *                     fecha_registro: "2025-01-15"
 *                     ultimo_login: "2025-01-15 10:30:00"
 *                     nombre_carrera: "LICENCIATURA EN INFORMÁTICA"
 *       500:
 *         description: Error al obtener usuarios
 */
router.get('/',controladorUsuario.listarUsuarios);

// Obtener un usuario por ID
/**
 * @swagger
 * /api/v1/usuarios/{id}:
 *   get:
 *     summary: Obtener un usuario por ID
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     description: Obtiene la información de un usuario específico mediante su ID
 *     parameters:
 *       - $ref: '#/components/parameters/idUsuario'
 *     responses:
 *       200:
 *         description: Usuario encontrado exitosamente
 *         content:
 *           application/json:
 *             example:
 *               id: 3
 *               username: "maria"
 *               password: "maria123"
 *               nombre_completo: "María López García"
 *               id_carrera: null
 *               es_admin: 0
 *               activo: 1
 *               fecha_registro: "2025-11-24T06:00:00.000Z"
 *               ultimo_login: null
 *               nombre: "LICENCIATURA EN ADMINISTRACIÓN PÚBLICA"
 *       404:
 *         description: Usuario no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Usuario con el ID __ no encontrado"
 *       500:
 *         description: ID inválido
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "ID inválido"
 */
router.get('/:id',controladorUsuario.obtenerUsuarioPorId);

// Obtener un usuario por Nombre
/**
 * @swagger
 * /api/v1/usuarios/nombre/{nombre}:
 *   get:
 *     summary: Obtener un usuario por nombre
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     description: Obtiene la información de un usuario específico mediante su nombre
 *     parameters:
 *       - in: path
 *         name: nombre
 *         required: true
 *         schema:
 *           type: string
 *         description: Nombre del usuario
 *     responses:
 *       200:
 *         description: Usuario encontrado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Usuario'
 *       500:
 *         description: Usuario no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "No existe el usuario"
 */
router.get('/nombre/:nom',controladorUsuario.obtenerUsuarioPorNombre);

// Actualizar un usuario por ID
/**
 * @swagger
 * /api/v1/usuarios/{id}:
 *   put:
 *     summary: Actualizar un usuario por ID
 *     tags: [Usuarios]
 *     security:
 *      - bearerAuth: []
 *     description: Actualiza la información de un usuario existente
 *     parameters:
 *       - $ref: '#/components/parameters/idUsuario'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           examples:
 *              ejemploBasico:
 *               summary: "Usuario normal"
 *               value:
 *                 id: 3
 *                 username: "luis"
 *                 password: "luis321"
 *                 nombre_completo: "Luis Ríos García"
 *                 id_carrera: null
 *                 es_admin: 0
 *                 activo: 1
 *                 fecha_registro: "2025-11-24T06:00:00.000Z"
 *                 ultimo_login: null
 *              ejemploSoloNombre:
 *               summary: "Usuario con solo el nombre actualizado"
 *               value:
 *                 id: 3
 *                 username: "luis"
 *              ejemploConCarrera:
 *                summary: "Usuario con campos opcionales vacíos u erróneos"
 *                value:
 *                 id: 3
 *                 password: "luis321"
 *                 nombre_completo: "Luis Ríos García"
 *                 fecha_registro: "2025-11-24T06:00:00.000Z"
 *                 correo: null
 *     responses:
 *       200:
 *         description: Usuario actualizado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Usuario con el ID __ actualizado exitosamente"
 *       404:
 *         description: Usuario no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Usuario con el ID __ no encontrado"
 *       500:
 *         description: Error en el servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Error al actualizar usuario: _Error de servidor_"
 */
router.put('/:id',controladorUsuario.actualizarUsuarioPorId);

// Eliminar un usuario por ID
/**
 * @swagger
 * /api/v1/usuarios/{id}:
 *   delete:
 *     summary: Eliminar un usuario por ID
 *     tags: [Usuarios]
 *     security:
 *       - bearerAuth: []
 *     description: Elimina un usuario del sistema mediante su ID
 *     parameters:
 *       - $ref: '#/components/parameters/idUsuario'
 *     responses:
 *       200:
 *         description: Usuario eliminado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Usuario con el ID __ eliminado exitosamente"
 *       404:
 *         description: Usuario no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Usuario con el ID __ no encontrado"
 *       500:
 *         description: Error interno del servidor
 */
router.delete('/:id',controladorUsuario.eliminarUsuarioPorId);

module.exports = router;
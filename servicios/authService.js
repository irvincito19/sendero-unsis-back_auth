// servicios/authService.js
const jwt = require('jsonwebtoken');
//const bcrypt = require('bcryptjs');

module.exports = {
    // Generar token con datos del usuario
    generarToken(usuario) {
        return jwt.sign(
            {
                id: usuario.id,
                username: usuario.username,
                es_admin: usuario.es_admin
            },
            process.env.JWT_SECRET,   // Clave secreta del .env
            { expiresIn: process.env.JWT_EXPIRES_IN }       // Tiempo de expiración
        );
    },

    // Comparar la contraseña recibida vs la almacenada
    verificarPassword(passwordPlano, passwordHash) {
        // SI llegara a usar hashing, aquí se compara
        //console.log('Comparando contraseñas:', passwordPlano, passwordHash, bcrypt.compareSync(passwordPlano, passwordHash));
        //return bcrypt.compareSync(passwordPlano, passwordHash);
        return passwordPlano === passwordHash;
    }
};

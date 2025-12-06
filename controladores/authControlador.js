// controladores/authControlador.js
const Usuario = require('../modelos/Usuario');
const authService = require('../servicios/authService');

const login = async (req, res) => {
    const { username, password } = req.body;

    try {
        // 1. Buscar usuario por username
        const usuario = await Usuario.obtenerPorUsername(username);

        if (!usuario) {
            return res.status(404).json({ error: "Usuario no encontrado" });
        }

        // 2. Comparar contraseñas
        const passwordValida = authService.verificarPassword(password, usuario.password);

        if (!passwordValida) {
            return res.status(401).json({ error: "Contraseña incorrecta" });
        }

        // 3. Generar token
        const token = authService.generarToken(usuario);

        // 4. Enviar respuesta al cliente
        return res.json({
            message: "Inicio de sesión exitoso",
            token
        });

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

module.exports = { login };

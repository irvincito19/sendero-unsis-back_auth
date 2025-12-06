// middlewares/verificarToken.js
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    const header = req.headers['authorization'];

    if (!header) {
        return res.status(401).json({ error: "Token no proporcionado" });
    }

    const token = header.split(" ")[1]; // formato: Bearer token123

    jwt.verify(token, process.env.JWT_SECRET, (err, usuarioDecodificado) => {
        if (err) {
            return res.status(403).json({ error: "Token inválido" });
        }

        req.usuario = usuarioDecodificado; // Guardamos datos del usuario
        next();
    });
};

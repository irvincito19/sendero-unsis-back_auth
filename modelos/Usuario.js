const { json } = require('express');
const db = require('../bd/conexion');

class Usuario {
    ///////////////////////OPTIMIZAR Y HACER MÁS LEGIBLE ESTA FUNCIÓN////////////////////////////////
    // Constructor
    constructor(usuario = {}) {
        this.id = usuario.id || null;
        this.username = usuario.username || '';
        this.password = usuario.password || '';
        this.nombre_completo = usuario.nombre_completo || '';
        this.id_carrera = usuario.id_carrera || null;
        this.es_admin = usuario.es_admin || false;
        this.activo = usuario.activo !== undefined ? usuario.activo : true;
        this.fecha_registro = usuario.fecha_registro || null;
        this.ultimo_login = usuario.ultimo_login || null;
    }

    // Método para crear un nuevo usuario
    static async crear(usuarioData) {
        //Recibir un objeto con los datos del usuario
        const nuevoUsuario = usuarioData;
        try {
            const sql = `
                INSERT INTO usuarios (username, password, nombre_completo, id_carrera, es_admin, activo, fecha_registro, ultimo_login)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `;
            
            const valores = [
                usuarioData.username,
                usuarioData.password,
                usuarioData.nombre_completo,
                usuarioData.id_carrera,
                usuarioData.es_admin || false,
                usuarioData.activo !== undefined ? usuarioData.activo : true,
                usuarioData.fecha_registro || new Date().toISOString().split('T')[0],
                usuarioData.ultimo_login
            ];
            
            const [resultado] = await db.execute(sql, valores);
            return (resultado.insertId);

            /*
            return({mensaje: 'Usuario creado exitosamente en la BD', 
                 id: "Id simulado en función async y await",
                 nuevoUsuario 
            });*/ // Retornar el usuario creado (simulado)
        } catch (error) {
            throw new Error(`Error al crear usuario: ${error.message}`);
        }
    }

    // Método para obtener todos los usuarios
    static async obtenerTodos() {
        try {
            const sql = `
                SELECT usuarios.*, carreras.nombre AS nombre_carrera
                FROM usuarios
                LEFT JOIN carreras
                    ON usuarios.id_carrera = carreras.id
                WHERE usuarios.activo = true;
            `;
            const [usuarios] = await db.execute(sql);
            return usuarios;
        } catch (error) {
            throw new Error(`Error al obtener usuarios: ${error.message}`);
        }
    }

    // Método para obtener usuario por ID
    static async obtenerPorId(id) { 
        // Validación simple
        if (!id || isNaN(id)) {
            throw new Error('ID inválido');
        }
        try {
            const sql = `SELECT u.*, c.nombre AS carrera FROM usuarios u LEFT JOIN carreras c ON u.id_carrera = c.id WHERE u.id =?;`;
            const [usuarios] = await db.execute(sql, [id]);
            return usuarios[0] || null;
        } catch (error) {
            throw new Error(`Error al obtener usuario: ${error.message}`);
        }
    }

    // Método para obtener usuario por username
    static async obtenerPorUsername(username) {
        try {
            const sql = ` SELECT u.*, c.nombre AS carrera 
                            FROM usuarios u LEFT JOIN carreras c 
                            ON u.id_carrera = c.id WHERE u.username = ?; `;
            const [rows] = await db.execute(sql, [username]);

            if (rows.length === 0) {
                return { mensaje: "No existe el usuario" };
            }

            return rows[0];

        } catch (error) {
            throw new Error(`Error al obtener usuario por username: ${error.message}`);
        }
    }

    // Método para actualizar usuario
    static async actualizarPorId(id, usuarioData) {
        // Validación simple
        try {
            if (!id || isNaN(id)) {
                throw new Error('ID inválido');
            }
            if (!usuarioData || typeof usuarioData !== 'object') {
                throw new Error('Datos de usuario inválidos');
            }
            const campos = [];
            const valores = [];
            // Construir dinámicamente la consulta
            if (usuarioData.username !== undefined) {
                campos.push('username = ?');
                valores.push(usuarioData.username);
            }
            if (usuarioData.password !== undefined) {
                campos.push('password = ?');
                valores.push(usuarioData.password);
            }
            if (usuarioData.nombre_completo !== undefined) {
                campos.push('nombre_completo = ?');
                valores.push(usuarioData.nombre_completo);
            }
            if (usuarioData.id_carrera !== undefined) {
                campos.push('id_carrera = ?');
                valores.push(usuarioData.id_carrera);
            }
            if (usuarioData.es_admin !== undefined) {
                campos.push('es_admin = ?');
                valores.push(usuarioData.es_admin);
            }
            if (usuarioData.activo !== undefined) {
                campos.push('activo = ?');
                valores.push(usuarioData.activo);
            }
            if (usuarioData.ultimo_login !== undefined) {
                campos.push('ultimo_login = ?');
                valores.push(usuarioData.ultimo_login);
            }

            if (campos.length === 0) {
                throw new Error('No hay campos para actualizar');
            }            
            valores.push(id);
            //console.log(usuarioData);
            //console.log(valores);
            //console.log(campos);
            //console.log(`UPDATE usuarios SET ${campos.join(', ')} WHERE id = ?`);
            
            const sql = `UPDATE usuarios SET ${campos.join(', ')} WHERE id = ?`;

            const [resultado] = await db.execute(sql, valores);
            //console.log(resultado);
            
            return resultado.affectedRows > 0;
        } catch (error) {
            throw new Error(`Error al actualizar usuario: ${error.message}`);
        }

    }

    // Método para eliminar usuario
    static async eliminaUsuario(id) {
        try {
            const sql = 'DELETE FROM usuarios WHERE id = ?';
            const [resultado] = await db.execute(sql, [id]);
            return resultado.affectedRows > 0;
        } catch (error) {
            throw new Error(`Error al eliminar usuario: ${error.message}`);
        }
    }

}

module.exports = Usuario;
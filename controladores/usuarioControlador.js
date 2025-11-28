const Usuario = require('../modelos/Usuario');

const crearUsuario = async (req, res) => {
    //res.send('Crear un nuevo usuario desde el controlador');
    //IMprimir solo lo que se recibe
    const datosUsuario = req.body;

    //Regresar lo que recibimos
    //return res.json({message: 'Usuario creado', usuario: datosUsuario});

    //Crear el usuario en la base de datos  
    try {
        let nuevoUsuario = await Usuario.crear(datosUsuario);
        return res.status(201).json({
            usuario: nuevoUsuario,
            nombre: datosUsuario.username
            //message: `Usuario creado = ${ datosUsuario}`
        });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

const listarUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.obtenerTodos();   // await en vez de .then
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ error: error.message });  // catch normal
    }
}

const obtenerUsuarioPorNombre = async (req, res) => {
    const nombre =req.params.nom;
    try {
        const usuarios = await Usuario.obtenerPorUsername(nombre);   // await en vez de .then
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ error: error.message });  // catch normal
    }
}

const obtenerUsuarioPorId = async (req, res) => {
    const userId = req.params.id;
    //res.send(`Detalles del usuario con ID: ${userId}`);
    //return res.json({message: `Detalles del usuario con ID: ${userId}`});
    try {
        const usuario = await Usuario.obtenerPorId(userId);
        if (usuario!=null) {
            return res.json(usuario);
        } else {
            return res.status(404).json({ message: `Usuario con el ID ${userId} no encontrado` });
        }           
    } catch (error) {
        return res.status(500).json({ error: error.message });          
    }   
}

const actualizarUsuarioPorId = async (req, res) => {
    const userId = req.params.id;
    const datosUsuario = req.body;
    //res.json({message: `Actualizar usuario con ID: ${userId}`, datosUsuario});
    try {
        const usuarioActualizado = await Usuario.actualizarPorId(userId, datosUsuario);
        if (usuarioActualizado) {
            return res.json({ message: `Usuario con el ID ${userId} actualizado exitosamente`});
        } else {
            return res.status(404).json({ message: `Usuario con el ID ${userId} no encontrado` });
        }
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}

const eliminarUsuarioPorId = async (req, res) => {
    const userId = req.params.id;
    //res.send(`Eliminar usuario con ID: ${userId}`);
    try {
        const usuario = await Usuario.eliminaUsuario(userId);
        if (usuario==true) {
            return res.json({ message: `Usuario con el ID ${userId} eliminado exitosamente` });
        } else {
            return res.status(404).json({ message: `Usuario con el ID ${userId} no encontrado` });
        }
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}


module.exports = {
    crearUsuario,
    obtenerUsuarioPorNombre,       
    listarUsuarios,
    obtenerUsuarioPorId,
    actualizarUsuarioPorId,
    eliminarUsuarioPorId
};
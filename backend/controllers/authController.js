
// controllers/authController.js
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// POST /auth/registro - Registrar un cliente nuevo
const registrar = async (req, res) => {
    try {
        const { nombre, email, password } = req.body || {}

        // Validaciones de los campos, deben existir, ser texto y no estar vacíos
        if (
            typeof nombre !== 'string' || !nombre.trim() ||
            typeof email !== 'string' || !email.trim() ||
            typeof password !== 'string' || !password
        ) {
            return res.status(400).json({ mensaje: 'Los campos nombre, email y password son obligatorios' })
        }

        // La contraseña debe tener mínimo 6 caracteres
        if (password.length < 6) {
            return res.status(400).json({ mensaje: 'La contraseña debe tener al menos 6 caracteres' })
        }

        // El email se guarda siempre en minúsculas y sin espacios
        const emailNormalizado = email.trim().toLowerCase()

        // Si ya existe un usuario con ese email, responde 409
        const existente = await Usuario.findOne({ email: emailNormalizado })
        if (existente) {
            return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email' })
        }

        // Nunca se guarda la contraseña en texto plano: se encripta con bcrypt (10 rondas)
        const passwordEncriptada = await bcrypt.hash(password, 10)

        // El rol siempre es "cliente": se ignora cualquier rol que venga en el body
        const nuevoUsuario = await Usuario.create({
            nombre: nombre.trim(),
            email: emailNormalizado,
            password: passwordEncriptada,
            rol: 'cliente'
        })

        // Responde 201 con los datos del usuario SIN la contraseña
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email,
                rol: nuevoUsuario.rol
            }
        })
    } catch (error) {
        // Error de índice único de MongoDB, detectó un email repetido (dos registros simultáneos)
        if (error.code === 11000) {
            return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email' })
        }
        res.status(500).json({ mensaje: 'Error al registrar el usuario' })
    }
}

// POST /auth/login - Iniciar sesión y recibir el token
const iniciarSesion = async (req, res) => {
    try {
        // En Express 5, req.body es undefined si la petición llega sin cuerpo JSON
        const { email, password } = req.body || {}

        // Validaciones de los campos, deben existir, ser texto y no estar vacíos
        if (
            typeof email !== 'string' || !email.trim() ||
            typeof password !== 'string' || !password
        ) {
            return res.status(400).json({ mensaje: 'Los campos email y password son obligatorios' })
        }

        // El email se busca en minúsculas, igual que se guardó al registrarse
        const usuario = await Usuario.findOne({ email: email.trim().toLowerCase() })

        // Se compara la contraseña enviada con el hash guardado
        // (si el usuario no existe, passwordValida queda en null)
        const passwordValida = usuario && await bcrypt.compare(password, usuario.password)

        // Mismo mensaje si el email no existe o la contraseña es incorrecta,
        // para no revelar si un correo está registrado
        if (!passwordValida) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        // Token con el id y el rol del usuario, firmado con la clave del .env y válido por 1 día
        const token = jwt.sign(
            { id: usuario._id, rol: usuario.rol },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )

        // Responde 200 con el formato del contrato compartido, SIN la contraseña
        res.status(200).json({
            token,
            usuario: {
                id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email,
                rol: usuario.rol
            }
        })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al iniciar sesion' })
    }
}

module.exports = { registrar, iniciarSesion }
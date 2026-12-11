// middlewares/roles.js

// Deja pasar solo a usuarios con rol "admin" , va después de verificarToken
const soloAdmin = (req, res, next) => {
    if (!req.usuario || req.usuario.rol !== 'admin') {
        return res.status(403).json({ mensaje: 'Acceso denegado: se requiere rol admin' })
    }
    next()
}

// Deja pasar solo a usuarios con rol "cliente" , va después de verificarToken
const soloCliente = (req, res, next) => {
    if (!req.usuario || req.usuario.rol !== 'cliente') {
        return res.status(403).json({ mensaje: 'Acceso denegado: se requiere rol cliente' })
    }
    next()
}

module.exports = { soloAdmin, soloCliente }
// app.js
require('dotenv').config({ quiet: true })

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()

// Middlewares globales
app.use(cors())
app.use(express.json())

// Conexión a MongoDB con mensaje de éxito o error
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch((error) => console.log('Error al conectar a MongoDB:', error.message))

// Rutas
app.use('/auth', require('./routes/authRoutes'))
// app.use('/productos', require('./routes/productoRoutes'))   
// app.use('/pedidos', require('./routes/pedidoRoutes'))       

// 404: ninguna ruta anterior coincidió
app.use((req, res) => {
    res.status(404).json({ mensaje: 'Ruta no encontrada' })
})

// Manejador de errores (debe ir al final y tener 4 parámetros)
app.use((err, req, res, next) => {
    // JSON mal formado en el cuerpo de la petición
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ mensaje: 'JSON invalido en el cuerpo de la peticion' })
    }

    // Cualquier otro error inesperado
    console.error(err)
    res.status(500).json({ mensaje: 'Error interno del servidor' })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
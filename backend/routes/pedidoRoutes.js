// routes/pedidoRoutes.js
const express = require('express')
const router = express.Router()
const { verificarToken } = require('../middlewares/auth')
const { soloAdmin, soloCliente } = require('../middlewares/roles')
const {
  crearPedido,
  misPedidos,
  listarPedidos,
  cambiarEstado
} = require('../controllers/pedidoController')

// Cliente
router.post('/', verificarToken, soloCliente, crearPedido)
router.get('/mis-pedidos', verificarToken, soloCliente, misPedidos)

// Admin
router.get('/', verificarToken, soloAdmin, listarPedidos)
router.put('/:id/estado', verificarToken, soloAdmin, cambiarEstado)

module.exports = router

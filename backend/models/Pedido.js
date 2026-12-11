// models/Pedido.js
const mongoose = require('mongoose')

// Cada linea del pedido guarda el nombre y el precio del momento de la compra.
// Asi, si despues cambian o borran el producto, el historial no se rompe.
const itemSchema = new mongoose.Schema({
  producto: { type: mongoose.Schema.Types.ObjectId, ref: 'Producto', required: true },
  nombre: { type: String, required: true },
  precio: { type: Number, required: true },
  cantidad: { type: Number, required: true, min: 1 },
  imagen: { type: String } // campo extra: la foto para mostrarla en el historial
}, { _id: false })

const pedidoSchema = new mongoose.Schema({
  usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  items: [itemSchema],
  total: { type: Number, required: true },
  estado: {
    type: String,
    enum: ['pendiente', 'enviado', 'entregado'],
    default: 'pendiente'
  },
  fecha: { type: Date, default: Date.now }
}, { versionKey: false })

module.exports = mongoose.model('Pedido', pedidoSchema)

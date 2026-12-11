// controllers/pedidoController.js
const mongoose = require('mongoose')
const Pedido = require('../models/Pedido')
const Producto = require('../models/Producto')

const ESTADOS = ['pendiente', 'enviado', 'entregado']

// Devuelve el stock que ya se habia descontado (si algo falla a mitad del pedido)
const devolverStock = async (descontados) => {
  for (const item of descontados) {
    await Producto.updateOne({ _id: item.producto }, { $inc: { stock: item.cantidad } })
  }
}

// POST /pedidos - Crear un pedido desde el carrito (solo cliente)
const crearPedido = async (req, res, next) => {
  const descontados = [] // productos a los que ya se les quito stock

  try {
    const { items } = req.body || {}

    // 1. Validar que lleguen items
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ mensaje: 'El pedido debe tener al menos un producto' })
    }

    // 2. Validar cada item y sumar los productos repetidos
    //    Del navegador solo se usa { producto, cantidad }. Precio, nombre o total se ignoran.
    const cantidades = {} // { idProducto: cantidadTotal }
    for (const item of items) {
      const id = item && item.producto
      const cantidad = item && item.cantidad

      if (typeof id !== 'string' || !mongoose.isObjectIdOrHexString(id)) {
        return res.status(404).json({ mensaje: 'Uno de los productos no existe' })
      }
      if (!Number.isInteger(cantidad) || cantidad <= 0) {
        return res.status(400).json({ mensaje: 'La cantidad debe ser un numero entero mayor que 0' })
      }
      cantidades[id] = (cantidades[id] || 0) + cantidad
    }

    // 3. Buscar los productos en la base de datos
    const ids = Object.keys(cantidades)
    const productos = await Producto.find({ _id: { $in: ids } })
    if (productos.length !== ids.length) {
      return res.status(404).json({ mensaje: 'Uno de los productos no existe' })
    }

    // 4. Revisar el stock ANTES de tocar nada
    for (const producto of productos) {
      const cantidad = cantidades[producto._id.toString()]
      if (producto.stock < cantidad) {
        return res.status(400).json({
          mensaje: `No hay stock suficiente de ${producto.nombre} (quedan ${producto.stock})`
        })
      }
    }

    // 5. Descontar el stock de forma segura: solo se descuenta si todavia alcanza
    for (const producto of productos) {
      const cantidad = cantidades[producto._id.toString()]
      const actualizado = await Producto.findOneAndUpdate(
        { _id: producto._id, stock: { $gte: cantidad } },
        { $inc: { stock: -cantidad } }
      )

      if (!actualizado) {
        // Otro cliente compro antes: se devuelve lo ya descontado y se rechaza
        await devolverStock(descontados)
        return res.status(400).json({ mensaje: `No hay stock suficiente de ${producto.nombre}` })
      }
      descontados.push({ producto: producto._id, cantidad })
    }

    // 6. Armar los items con el nombre y el precio de la BASE DE DATOS y calcular el total
    const itemsPedido = productos.map((producto) => ({
      producto: producto._id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: cantidades[producto._id.toString()],
      imagen: producto.imagen
    }))
    const total = itemsPedido.reduce((suma, item) => suma + item.precio * item.cantidad, 0)

    // 7. Guardar el pedido (estado inicial: pendiente)
    const pedido = await Pedido.create({
      usuario: req.usuario.id,
      items: itemsPedido,
      total
    })
    await pedido.populate('usuario', 'nombre email')

    res.status(201).json(pedido)
  } catch (error) {
    // Si algo falla despues de descontar, se devuelve el stock
    await devolverStock(descontados)
    next(error)
  }
}

// GET /pedidos/mis-pedidos - Historial del cliente autenticado
const misPedidos = async (req, res, next) => {
  try {
    const pedidos = await Pedido.find({ usuario: req.usuario.id })
      .populate('usuario', 'nombre email')
      .sort({ fecha: -1 })

    res.status(200).json(pedidos)
  } catch (error) {
    next(error)
  }
}

// GET /pedidos - Todos los pedidos (solo admin)
const listarPedidos = async (req, res, next) => {
  try {
    const pedidos = await Pedido.find()
      .populate('usuario', 'nombre email')
      .sort({ fecha: -1 })

    res.status(200).json(pedidos)
  } catch (error) {
    next(error)
  }
}

// PUT /pedidos/:id/estado - Cambiar el estado (solo admin)
const cambiarEstado = async (req, res, next) => {
  try {
    const { estado } = req.body || {}

    if (!ESTADOS.includes(estado)) {
      return res.status(400).json({ mensaje: 'Estado no valido. Usa pendiente, enviado o entregado' })
    }

    // Un id con formato invalido se trata igual que uno que no existe
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
      return res.status(404).json({ mensaje: 'Pedido no encontrado' })
    }

    const pedido = await Pedido.findByIdAndUpdate(
      req.params.id,
      { estado },
      { returnDocument: 'after', runValidators: true }
    ).populate('usuario', 'nombre email')

    if (!pedido) {
      return res.status(404).json({ mensaje: 'Pedido no encontrado' })
    }

    res.status(200).json(pedido)
  } catch (error) {
    next(error)
  }
}

module.exports = { crearPedido, misPedidos, listarPedidos, cambiarEstado }

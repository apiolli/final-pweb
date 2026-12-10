import type { EstadoPedido, ItemPedidoInput, Pedido } from '@/types/types'
import { ESTADOS_PEDIDO } from '@/lib/labels'
import { getToken } from '@/lib/token'

import { ApiError } from './errors'
import { db, newId, save, usuarioDesdeToken } from './mock/db'
import { delay } from './mock/delay'

const exigirSesion = () => {
  const usuario = usuarioDesdeToken(getToken())
  if (!usuario) throw new ApiError(401, 'Inicia sesión para continuar')
  return usuario
}

const exigirAdmin = () => {
  const usuario = exigirSesion()
  if (usuario.rol !== 'admin') throw new ApiError(403, 'No tienes permiso para esta acción')
  return usuario
}

const porFecha = (a: Pedido, b: Pedido) => b.fecha.localeCompare(a.fecha)

// POST /pedidos
export const crear = async (items: ItemPedidoInput[]): Promise<Pedido> => {
  await delay()
  const usuario = exigirSesion()
  if (usuario.rol !== 'cliente') throw new ApiError(403, 'Solo los clientes pueden hacer pedidos')
  if (items.length === 0) throw new ApiError(400, 'El carrito está vacío')

  // Se recalcula todo con los datos del "db": el precio del carrito no se usa.
  const lineas = items.map((item) => {
    const producto = db.productos.find((p) => p._id === item.producto)
    if (!producto) throw new ApiError(400, 'Uno de los productos ya no está disponible')
    if (!Number.isInteger(item.cantidad) || item.cantidad < 1) {
      throw new ApiError(400, `Cantidad no válida para ${producto.nombre}`)
    }
    if (producto.stock < item.cantidad) {
      throw new ApiError(400, `No hay stock suficiente de ${producto.nombre} (quedan ${producto.stock})`)
    }
    return { producto, cantidad: item.cantidad }
  })

  lineas.forEach(({ producto, cantidad }) => {
    producto.stock -= cantidad
  })

  const pedido: Pedido = {
    _id: newId(),
    usuario: { _id: usuario._id, nombre: usuario.nombre, email: usuario.email },
    items: lineas.map(({ producto, cantidad }) => ({
      producto: producto._id,
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad,
      imagen: producto.imagen,
    })),
    total: lineas.reduce((suma, { producto, cantidad }) => suma + producto.precio * cantidad, 0),
    estado: 'pendiente',
    fecha: new Date().toISOString(),
  }
  db.pedidos.push(pedido)
  save()
  return structuredClone(pedido)
}

// GET /pedidos/mis-pedidos
export const misPedidos = async (): Promise<Pedido[]> => {
  await delay()
  const usuario = exigirSesion()
  return db.pedidos
    .filter((p) => p.usuario._id === usuario._id)
    .toSorted(porFecha)
    .map((p) => structuredClone(p))
}

// GET /pedidos
export const listar = async (): Promise<Pedido[]> => {
  await delay()
  exigirAdmin()
  return db.pedidos.toSorted(porFecha).map((p) => structuredClone(p))
}

// PUT /pedidos/:id/estado
export const cambiarEstado = async (id: string, estado: EstadoPedido): Promise<Pedido> => {
  await delay()
  exigirAdmin()
  if (!ESTADOS_PEDIDO.includes(estado)) throw new ApiError(400, 'Estado no válido')
  const pedido = db.pedidos.find((p) => p._id === id)
  if (!pedido) throw new ApiError(404, 'Este pedido no existe')
  pedido.estado = estado
  save()
  return structuredClone(pedido)
}

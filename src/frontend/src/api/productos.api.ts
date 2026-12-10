import type { FiltrosProductos, Producto, ProductoInput } from '@/types/types'
import { normalize } from '@/lib/format'
import { getToken } from '@/lib/token'

import { ApiError } from './errors'
import { db, newId, save, usuarioDesdeToken } from './mock/db'
import { delay } from './mock/delay'

const exigirAdmin = () => {
  const usuario = usuarioDesdeToken(getToken())
  if (!usuario) throw new ApiError(401, 'Inicia sesión para continuar')
  if (usuario.rol !== 'admin') throw new ApiError(403, 'No tienes permiso para esta acción')
}

const validar = (data: ProductoInput) => {
  if (!(data.precio > 0)) throw new ApiError(400, 'El precio debe ser mayor que 0')
  if (!Number.isInteger(data.stock) || data.stock < 0) {
    throw new ApiError(400, 'El stock debe ser un número entero mayor o igual a 0')
  }
}

const limpiar = (data: ProductoInput): ProductoInput => ({
  ...data,
  nombre: data.nombre.trim(),
  descripcion: data.descripcion.trim(),
  categoria: normalize(data.categoria),
})

// GET /productos?buscar=&categoria=
export const listar = async (filtros: FiltrosProductos = {}): Promise<Producto[]> => {
  await delay()
  const buscar = normalize(filtros.buscar ?? '')
  return db.productos
    .filter((p) => !buscar || normalize(p.nombre).includes(buscar))
    .filter((p) => !filtros.categoria || p.categoria === filtros.categoria)
    .toSorted((a, b) => b.fechaCreacion.localeCompare(a.fechaCreacion))
    .map((p) => structuredClone(p))
}

// Derivado de GET /productos: lista única y ordenada.
export const categorias = async (): Promise<string[]> => {
  await delay()
  return [...new Set(db.productos.map((p) => p.categoria))].toSorted((a, b) => a.localeCompare(b, 'es'))
}

// GET /productos/:id
export const obtener = async (id: string): Promise<Producto> => {
  await delay()
  const producto = db.productos.find((p) => p._id === id)
  if (!producto) throw new ApiError(404, 'Este producto no existe o fue eliminado')
  return structuredClone(producto)
}

// POST /productos
export const crear = async (data: ProductoInput): Promise<Producto> => {
  await delay()
  exigirAdmin()
  validar(data)
  const producto: Producto = { ...limpiar(data), _id: newId(), fechaCreacion: new Date().toISOString() }
  db.productos.push(producto)
  save()
  return structuredClone(producto)
}

// PUT /productos/:id
export const actualizar = async (id: string, data: ProductoInput): Promise<Producto> => {
  await delay()
  exigirAdmin()
  validar(data)
  const indice = db.productos.findIndex((p) => p._id === id)
  if (indice === -1) throw new ApiError(404, 'Este producto no existe o fue eliminado')
  db.productos[indice] = { ...db.productos[indice], ...limpiar(data) }
  save()
  return structuredClone(db.productos[indice])
}

// DELETE /productos/:id
export const eliminar = async (id: string): Promise<void> => {
  await delay()
  exigirAdmin()
  const indice = db.productos.findIndex((p) => p._id === id)
  if (indice === -1) throw new ApiError(404, 'Este producto no existe o fue eliminado')
  db.productos.splice(indice, 1)
  save()
}

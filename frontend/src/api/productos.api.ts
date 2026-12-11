import type { FiltrosProductos, Producto, ProductoInput } from '@/types/types'

import { toApiError } from './errors'
import { nodoApi } from './nodo-api'

// Todas las funciones llaman al backend real (VITE_API_URL).
// Si algo falla, el error se convierte en ApiError para que la UI
// pueda leer el status (404, 400...) y el mensaje del backend.

// GET /productos?buscar=&categoria=
export const listar = async (filtros: FiltrosProductos = {}): Promise<Producto[]> => {
  try {
    const params: FiltrosProductos = {}
    if (filtros.buscar?.trim()) params.buscar = filtros.buscar.trim()
    if (filtros.categoria) params.categoria = filtros.categoria
    const { data } = await nodoApi.get<Producto[]>('/productos', { params })
    return data
  } catch (error) {
    throw toApiError(error)
  }
}

// No hay ruta extra para categorias: se sacan del listado completo.
export const categorias = async (): Promise<string[]> => {
  const productos = await listar()
  return [...new Set(productos.map((p) => p.categoria))].toSorted((a, b) => a.localeCompare(b, 'es'))
}

// GET /productos/:id
export const obtener = async (id: string): Promise<Producto> => {
  try {
    const { data } = await nodoApi.get<Producto>(`/productos/${id}`)
    return data
  } catch (error) {
    throw toApiError(error)
  }
}

// POST /productos (solo admin, el token lo agrega nodoApi)
export const crear = async (producto: ProductoInput): Promise<Producto> => {
  try {
    const { data } = await nodoApi.post<Producto>('/productos', producto)
    return data
  } catch (error) {
    throw toApiError(error)
  }
}

// PUT /productos/:id (solo admin)
export const actualizar = async (id: string, producto: ProductoInput): Promise<Producto> => {
  try {
    const { data } = await nodoApi.put<Producto>(`/productos/${id}`, producto)
    return data
  } catch (error) {
    throw toApiError(error)
  }
}

// DELETE /productos/:id (solo admin)
export const eliminar = async (id: string): Promise<void> => {
  try {
    await nodoApi.delete(`/productos/${id}`)
  } catch (error) {
    throw toApiError(error)
  }
}

import type { EstadoPedido, ItemPedidoInput, Pedido } from '@/types/types'

import { toApiError } from './errors'
import { nodoApi } from './nodo-api'

// Todas las rutas de pedidos necesitan token: nodoApi lo agrega solo.

// POST /pedidos (cliente). Solo se envia { producto, cantidad }:
// el backend calcula precios y total con los datos de la base de datos.
export const crear = async (items: ItemPedidoInput[]): Promise<Pedido> => {
  try {
    const { data } = await nodoApi.post<Pedido>('/pedidos', { items })
    return data
  } catch (error) {
    throw toApiError(error)
  }
}

// GET /pedidos/mis-pedidos (cliente)
export const misPedidos = async (): Promise<Pedido[]> => {
  try {
    const { data } = await nodoApi.get<Pedido[]>('/pedidos/mis-pedidos')
    return data
  } catch (error) {
    throw toApiError(error)
  }
}

// GET /pedidos (admin)
export const listar = async (): Promise<Pedido[]> => {
  try {
    const { data } = await nodoApi.get<Pedido[]>('/pedidos')
    return data
  } catch (error) {
    throw toApiError(error)
  }
}

// PUT /pedidos/:id/estado (admin)
export const cambiarEstado = async (id: string, estado: EstadoPedido): Promise<Pedido> => {
  try {
    const { data } = await nodoApi.put<Pedido>(`/pedidos/${id}/estado`, { estado })
    return data
  } catch (error) {
    throw toApiError(error)
  }
}

import type { EstadoPedido, Rol } from '@/types/types'

export const ESTADOS_PEDIDO: EstadoPedido[] = ['pendiente', 'enviado', 'entregado']

export const ESTADO_LABEL: Record<EstadoPedido, string> = {
  pendiente: 'Pendiente',
  enviado: 'Enviado',
  entregado: 'Entregado',
}

// Para frases como "No tienes pedidos pendientes".
export const ESTADO_PLURAL: Record<EstadoPedido, string> = {
  pendiente: 'pendientes',
  enviado: 'enviados',
  entregado: 'entregados',
}

export const ROL_LABEL: Record<Rol, string> = {
  cliente: 'Cliente',
  admin: 'Administrador',
}

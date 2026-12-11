import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import type { EstadoPedido, Pedido } from '@/types/types'
import * as pedidosApi from '@/api/pedidos.api'
import { toApiError } from '@/api/errors'
import { orderNumber } from '@/lib/format'
import { ESTADO_LABEL } from '@/lib/labels'
import { queryKeys } from '@/lib/query-keys'

interface Variables {
  id: string
  estado: EstadoPedido
}

// Actualización optimista con rollback si el servicio falla.
export const useChangeOrderStatus = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, estado }: Variables) => pedidosApi.cambiarEstado(id, estado),
    onMutate: async ({ id, estado }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.pedidos })
      const anteriores = queryClient.getQueryData<Pedido[]>(queryKeys.pedidos)
      queryClient.setQueryData<Pedido[]>(queryKeys.pedidos, (pedidos) =>
        pedidos?.map((p) => (p._id === id ? { ...p, estado } : p)),
      )
      return { anteriores }
    },
    onError: (error, _variables, contexto) => {
      if (contexto?.anteriores) queryClient.setQueryData(queryKeys.pedidos, contexto.anteriores)
      toast.error(toApiError(error).message, { duration: 5000 })
    },
    onSuccess: (pedido) => {
      toast.success(`Pedido #${orderNumber(pedido._id)} marcado como ${ESTADO_LABEL[pedido.estado].toLowerCase()}`)
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: queryKeys.todosLosPedidos }),
  })
}

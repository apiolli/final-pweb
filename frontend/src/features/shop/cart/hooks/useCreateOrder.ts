import { useMutation, useQueryClient } from '@tanstack/react-query'

import type { ItemPedidoInput } from '@/types/types'
import * as pedidosApi from '@/api/pedidos.api'
import { queryKeys } from '@/lib/query-keys'

export const useCreateOrder = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (items: ItemPedidoInput[]) => pedidosApi.crear(items),
    // El pedido cambia el stock: se invalidan pedidos y productos.
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todosLosPedidos })
      queryClient.invalidateQueries({ queryKey: queryKeys.todosLosProductos })
      queryClient.invalidateQueries({ queryKey: ['producto'] })
    },
  })
}

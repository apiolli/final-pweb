import { useMutation, useQueryClient } from '@tanstack/react-query'

import * as productosApi from '@/api/productos.api'
import { queryKeys } from '@/lib/query-keys'

export const useDeleteProduct = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => productosApi.eliminar(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todosLosProductos })
      queryClient.invalidateQueries({ queryKey: queryKeys.categorias })
      queryClient.removeQueries({ queryKey: queryKeys.producto(id) })
    },
  })
}

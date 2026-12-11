import { useMutation, useQueryClient } from '@tanstack/react-query'

import type { ProductoInput } from '@/types/types'
import * as productosApi from '@/api/productos.api'
import { queryKeys } from '@/lib/query-keys'

// Crea si no hay id; si lo hay, actualiza.
export const useSaveProduct = (id?: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: ProductoInput) => (id ? productosApi.actualizar(id, data) : productosApi.crear(data)),
    onSuccess: (producto) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todosLosProductos })
      queryClient.invalidateQueries({ queryKey: queryKeys.categorias })
      queryClient.setQueryData(queryKeys.producto(producto._id), producto)
    },
  })
}

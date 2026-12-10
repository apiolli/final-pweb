import { keepPreviousData, useQuery } from '@tanstack/react-query'

import type { FiltrosProductos } from '@/types/types'
import * as productosApi from '@/api/productos.api'
import { queryKeys } from '@/lib/query-keys'

export const useAdminProducts = (filtros: FiltrosProductos = {}) =>
  useQuery({
    queryKey: queryKeys.productos(filtros),
    queryFn: () => productosApi.listar(filtros),
    placeholderData: keepPreviousData,
  })

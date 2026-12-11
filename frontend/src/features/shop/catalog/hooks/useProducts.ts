import { keepPreviousData, useQuery } from '@tanstack/react-query'

import type { FiltrosProductos } from '@/types/types'
import * as productosApi from '@/api/productos.api'
import { queryKeys } from '@/lib/query-keys'

// Mantiene la grilla anterior mientras llegan los nuevos resultados.
export const useProducts = (filtros: FiltrosProductos = {}) =>
  useQuery({
    queryKey: queryKeys.productos(filtros),
    queryFn: () => productosApi.listar(filtros),
    placeholderData: keepPreviousData,
  })

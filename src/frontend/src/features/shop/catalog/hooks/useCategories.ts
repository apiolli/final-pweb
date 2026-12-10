import { useQuery } from '@tanstack/react-query'

import * as productosApi from '@/api/productos.api'
import { queryKeys } from '@/lib/query-keys'

export const useCategories = () =>
  useQuery({
    queryKey: queryKeys.categorias,
    queryFn: productosApi.categorias,
  })

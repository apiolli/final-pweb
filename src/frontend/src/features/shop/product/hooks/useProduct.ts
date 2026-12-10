import { useQuery } from '@tanstack/react-query'

import * as productosApi from '@/api/productos.api'
import { isApiError } from '@/api/errors'
import { queryKeys } from '@/lib/query-keys'

export const useProduct = (id: string) =>
  useQuery({
    queryKey: queryKeys.producto(id),
    queryFn: () => productosApi.obtener(id),
    // Un 404 no se reintenta: el producto no existe.
    retry: (intentos, error) => !(isApiError(error) && error.status === 404) && intentos < 1,
  })

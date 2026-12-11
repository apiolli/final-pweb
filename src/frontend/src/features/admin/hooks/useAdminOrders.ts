import { useQuery } from '@tanstack/react-query'

import * as pedidosApi from '@/api/pedidos.api'
import { queryKeys } from '@/lib/query-keys'

export const useAdminOrders = () =>
  useQuery({
    queryKey: queryKeys.pedidos,
    queryFn: pedidosApi.listar,
  })

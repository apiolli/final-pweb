import { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'

import * as productosApi from '@/api/productos.api'
import { queryKeys } from '@/lib/query-keys'
import { useCart } from '@/stores/cart.store'

// Al entrar al carrito consulta los productos y ajusta cantidades y stock.
// Devuelve los productos cuya cantidad se recortó, para avisar en la fila.
export const useCartStockSync = () => {
  const sincronizarStock = useCart((s) => s.sincronizarStock)
  const query = useQuery({
    queryKey: queryKeys.productos({}),
    queryFn: () => productosApi.listar({}),
    refetchOnMount: 'always',
  })
  const [ajustados, setAjustados] = useState<Record<string, number>>({})

  useEffect(() => {
    if (!query.data) return
    const items = useCart.getState().items
    const recortes: Record<string, number> = {}
    for (const item of items) {
      const producto = query.data.find((p) => p._id === item.productoId)
      if (producto && producto.stock > 0 && item.cantidad > producto.stock) recortes[item.productoId] = producto.stock
    }
    if (Object.keys(recortes).length > 0) setAjustados((prev) => ({ ...prev, ...recortes }))
    sincronizarStock(query.data)
  }, [query.data, sincronizarStock])

  return { ajustados, sincronizado: query.isSuccess && !query.isFetching, refetch: query.refetch }
}

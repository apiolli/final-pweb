import { useQuery } from '@tanstack/react-query'

import * as productosApi from '@/api/productos.api'
import { useCart } from '@/stores/cart.store'

// Al entrar al carrito consulta los productos, ajusta cantidades y stock en el
// store y devuelve los productos cuya cantidad se recortó, para avisar en la fila.
export const useCartStockSync = () => {
  const query = useQuery({
    queryKey: ['carrito', 'stock'],
    queryFn: async () => {
      const productos = await productosApi.listar({})
      const { items, sincronizarStock } = useCart.getState()
      const ajustados: Record<string, number> = {}
      for (const item of items) {
        const producto = productos.find((p) => p._id === item.productoId)
        if (producto && producto.stock > 0 && item.cantidad > producto.stock) ajustados[item.productoId] = producto.stock
      }
      sincronizarStock(productos)
      return ajustados
    },
    refetchOnMount: 'always',
    staleTime: 0,
  })

  return { ajustados: query.data ?? {}, sincronizado: query.isSuccess && !query.isFetching, refetch: query.refetch }
}

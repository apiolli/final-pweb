import { useState } from 'react'
import { ShoppingBag } from 'lucide-react'

import type { Producto } from '@/types/types'
import QuantityStepper from '@/components/custom/QuantityStepper'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/format'
import { useCantidadEnCarrito } from '@/stores/cart.store'
import { useAddToCart } from '@/features/shop/catalog/hooks/useAddToCart'

export default function BuyPanel({ producto }: { producto: Producto }) {
  const enCarrito = useCantidadEnCarrito(producto._id)
  const addToCart = useAddToCart()
  const disponibles = Math.max(0, producto.stock - enCarrito)
  const [cantidad, setCantidad] = useState(1)
  const cantidadValida = Math.min(cantidad, Math.max(1, disponibles))

  if (producto.stock === 0) {
    return (
      <Button size="xl" className="w-full" disabled>
        Agotado
      </Button>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {disponibles > 0 && (
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium">Cantidad</span>
          <QuantityStepper value={cantidadValida} max={disponibles} onChange={setCantidad} productName={producto.nombre} />
        </div>
      )}
      <Button
        size="xl"
        className="w-full"
        disabled={disponibles === 0}
        onClick={() => {
          if (addToCart(producto, cantidadValida)) setCantidad(1)
        }}
      >
        <ShoppingBag strokeWidth={1.75} aria-hidden />
        Agregar al carrito
      </Button>
      {disponibles === 0 ? (
        <p className="text-sm text-muted-foreground">Ya tienes todas las unidades disponibles en tu carrito.</p>
      ) : (
        <p className="text-sm text-muted-foreground">
          Subtotal:{' '}
          <span className="font-medium text-foreground tabular-nums">{formatPrice(producto.precio * cantidadValida)}</span>
          {enCarrito > 0 && <> · ya tienes {enCarrito} en tu carrito</>}
        </p>
      )}
    </div>
  )
}

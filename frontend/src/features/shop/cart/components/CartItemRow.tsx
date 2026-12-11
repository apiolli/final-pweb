import { useState } from 'react'
import { Link } from 'react-router'
import { Trash2 } from 'lucide-react'
import { toast } from 'sonner'

import ProductImage from '@/components/custom/ProductImage'
import QuantityStepper from '@/components/custom/QuantityStepper'
import { Button } from '@/components/ui/button'
import { capitalize, formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useCart, type CartItem } from '@/stores/cart.store'

interface CartItemRowProps {
  item: CartItem
  // Stock al que se recortó la cantidad al sincronizar.
  ajustadoA?: number
}

export default function CartItemRow({ item, ajustadoA }: CartItemRowProps) {
  const actualizarCantidad = useCart((s) => s.actualizarCantidad)
  const quitar = useCart((s) => s.quitar)
  const restaurar = useCart((s) => s.restaurar)
  const [saliendo, setSaliendo] = useState(false)
  const agotado = item.stock === 0

  // Tras la animación de colapso se quita del store y se ofrece deshacer.
  const terminarSalida = () => {
    const quitado = quitar(item.productoId)
    if (quitado) {
      toast('Producto quitado', { action: { label: 'Deshacer', onClick: () => restaurar(quitado) } })
    }
  }

  return (
    <li
      className={cn(
        'grid transition-[grid-template-rows,opacity] duration-200 ease-in-soft',
        saliendo ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100',
      )}
      onTransitionEnd={(e) => {
        if (saliendo && e.target === e.currentTarget && e.propertyName === 'opacity') terminarSalida()
      }}
    >
      <div className="overflow-hidden">
        <div className="flex gap-4 border-b py-5">
          <Link to={`/productos/${item.productoId}`} className="shrink-0 rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none" tabIndex={-1}>
            <ProductImage src={item.imagen} alt={item.nombre} compact dimmed={agotado} className="size-20" />
          </Link>
          <div className={cn('flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between', agotado && 'opacity-60')}>
            <div className="flex min-w-0 flex-col gap-1">
              <Link
                to={`/productos/${item.productoId}`}
                className="line-clamp-2 font-medium hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {item.nombre}
              </Link>
              <p className="text-sm text-muted-foreground">
                {capitalize(item.categoria)} · <span className="tabular-nums">{formatPrice(item.precio)}</span> c/u
              </p>
              {agotado ? (
                <p className="text-sm font-medium text-destructive">Agotado · quítalo para continuar</p>
              ) : (
                ajustadoA !== undefined && (
                  <p className="text-sm text-destructive">
                    Solo quedan {ajustadoA} {ajustadoA === 1 ? 'unidad' : 'unidades'}
                  </p>
                )
              )}
            </div>
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              {!agotado && (
                <QuantityStepper
                  value={item.cantidad}
                  max={item.stock}
                  onChange={(cantidad) => actualizarCantidad(item.productoId, cantidad)}
                  productName={item.nombre}
                />
              )}
              <span className="w-28 text-right font-display font-semibold tabular-nums">
                {agotado ? '—' : formatPrice(item.precio * item.cantidad)}
              </span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 text-muted-foreground hover:text-destructive"
            aria-label={`Quitar ${item.nombre}`}
            disabled={saliendo}
            onClick={() => setSaliendo(true)}
          >
            <Trash2 strokeWidth={1.75} aria-hidden />
          </Button>
        </div>
      </div>
    </li>
  )
}

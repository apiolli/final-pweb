import { useEffect, useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'

import type { Pedido } from '@/types/types'
import ProductImage from '@/components/custom/ProductImage'
import { OrderStatusBadge } from '@/components/custom/StatusBadges'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { formatDate, formatPrice, orderNumber } from '@/lib/format'
import { cn } from '@/lib/utils'

import OrderItemsTable from './OrderItemsTable'
import OrderTimeline from './OrderTimeline'

interface OrderCardProps {
  pedido: Pedido
  // Pedido recién creado: aparece expandido y con un borde que se desvanece.
  nuevo?: boolean
}

export default function OrderCard({ pedido, nuevo = false }: OrderCardProps) {
  const [abierto, setAbierto] = useState(nuevo)
  const [resaltado, setResaltado] = useState(nuevo)
  const detalleId = useId()

  useEffect(() => {
    if (!nuevo) return
    const id = setTimeout(() => setResaltado(false), 150)
    return () => clearTimeout(id)
  }, [nuevo])

  const miniaturas = pedido.items.slice(0, 3)
  const extra = pedido.items.length - miniaturas.length
  const resumen = pedido.items.map((i) => `${i.nombre} ×${i.cantidad}`).join(', ')

  return (
    <Card
      className={cn(
        'gap-0 p-0 transition-shadow duration-[2000ms] ease-out',
        resaltado ? 'ring-2 ring-primary' : 'ring-0 ring-transparent',
      )}
    >
      <div className="flex flex-col gap-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h2 className="font-sans text-base font-semibold">
            Pedido <span className="tabular-nums">#{orderNumber(pedido._id)}</span>
            <span className="font-normal text-muted-foreground"> · {formatDate(pedido.fecha)}</span>
          </h2>
          <div className="flex items-center gap-3">
            <OrderStatusBadge estado={pedido.estado} />
            <span className="font-display text-lg font-semibold tabular-nums">{formatPrice(pedido.total)}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex shrink-0 -space-x-3">
            {miniaturas.map((item) => (
              <ProductImage
                key={item.producto}
                src={item.imagen ?? ''}
                alt={item.nombre}
                compact
                className="size-11 bg-muted ring-2 ring-card"
              />
            ))}
            {extra > 0 && (
              <span className="flex size-11 items-center justify-center rounded-md bg-secondary text-sm font-medium ring-2 ring-card tabular-nums">
                +{extra}
              </span>
            )}
          </div>
          <p className="min-w-0 flex-1 truncate text-sm text-muted-foreground">{resumen}</p>
          <Button
            variant="ghost"
            size="icon"
            aria-expanded={abierto}
            aria-controls={detalleId}
            aria-label={abierto ? 'Ocultar detalle del pedido' : 'Ver detalle del pedido'}
            onClick={() => setAbierto((v) => !v)}
          >
            <ChevronDown className={cn('transition-transform duration-200', abierto && 'rotate-180')} strokeWidth={1.75} aria-hidden />
          </Button>
        </div>
      </div>
      {abierto && (
        <div id={detalleId} className="flex animate-fade-up flex-col gap-6 border-t p-5">
          <OrderItemsTable pedido={pedido} />
          <OrderTimeline estado={pedido.estado} />
        </div>
      )}
    </Card>
  )
}

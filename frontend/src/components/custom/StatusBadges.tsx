import { CircleCheck, Clock, Truck, type LucideIcon } from 'lucide-react'

import type { EstadoPedido } from '@/types/types'
import { Badge } from '@/components/ui/badge'
import { ESTADO_LABEL } from '@/lib/labels'
import { cn } from '@/lib/utils'

interface StockBadgeProps {
  stock: number
  // En la tarjeta del catálogo solo se muestra si está agotado o con pocas unidades.
  onlyWarnings?: boolean
  className?: string
}

export function StockBadge({ stock, onlyWarnings = false, className }: StockBadgeProps) {
  if (stock === 0) {
    return (
      <Badge variant="destructive" className={className}>
        Agotado
      </Badge>
    )
  }
  if (stock <= 5) {
    return (
      <Badge variant="highlight" className={cn('tabular-nums', className)}>
        {stock === 1 ? 'Última unidad' : `Últimas ${stock} unidades`}
      </Badge>
    )
  }
  if (onlyWarnings) return null
  return <span className={cn('text-sm text-muted-foreground tabular-nums', className)}>{stock} disponibles</span>
}

const ESTADO_ESTILO: Record<EstadoPedido, { icon: LucideIcon; variant: 'warning' | 'info' | 'success'; dot: string }> = {
  pendiente: { icon: Clock, variant: 'warning', dot: 'bg-warning' },
  enviado: { icon: Truck, variant: 'info', dot: 'bg-info' },
  entregado: { icon: CircleCheck, variant: 'success', dot: 'bg-success' },
}

export function OrderStatusBadge({ estado, className }: { estado: EstadoPedido; className?: string }) {
  const { icon: Icon, variant, dot } = ESTADO_ESTILO[estado]
  return (
    <Badge variant={variant} className={cn('h-6 gap-1.5 px-2.5', className)}>
      <span className={cn('size-1.5 rounded-full', dot)} aria-hidden />
      <Icon strokeWidth={1.75} aria-hidden />
      {ESTADO_LABEL[estado]}
    </Badge>
  )
}

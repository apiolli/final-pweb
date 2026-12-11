import { CircleCheck, Clock, Truck } from 'lucide-react'

import type { EstadoPedido } from '@/types/types'
import { ESTADO_LABEL, ESTADOS_PEDIDO } from '@/lib/labels'
import { cn } from '@/lib/utils'

const ICONOS = { pendiente: Clock, enviado: Truck, entregado: CircleCheck } as const

// Línea de tiempo de 3 pasos: actual y anteriores en primary, siguientes en muted.
export default function OrderTimeline({ estado }: { estado: EstadoPedido }) {
  const actual = ESTADOS_PEDIDO.indexOf(estado)

  return (
    <ol className="flex items-start" aria-label="Estado del pedido">
      {ESTADOS_PEDIDO.map((paso, i) => {
        const Icon = ICONOS[paso]
        const hecho = i <= actual
        return (
          <li key={paso} className="flex flex-1 flex-col items-center gap-2 last:flex-none" aria-current={i === actual ? 'step' : undefined}>
            <div className="flex w-full items-center">
              <span
                className={cn(
                  'flex size-9 shrink-0 items-center justify-center rounded-full border-2',
                  hecho ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-muted text-muted-foreground',
                )}
              >
                <Icon className="size-4" strokeWidth={1.75} aria-hidden />
              </span>
              {i < ESTADOS_PEDIDO.length - 1 && (
                <span className={cn('mx-2 h-0.5 flex-1 rounded-full', i < actual ? 'bg-primary' : 'bg-border')} aria-hidden />
              )}
            </div>
            <span className={cn('self-start text-xs font-medium', hecho ? 'text-foreground' : 'text-muted-foreground')}>
              {ESTADO_LABEL[paso]}
              <span className="sr-only">{i < actual ? ' (completado)' : i === actual ? ' (actual)' : ' (pendiente)'}</span>
            </span>
          </li>
        )
      })}
    </ol>
  )
}

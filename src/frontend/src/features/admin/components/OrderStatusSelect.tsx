import type { EstadoPedido, Pedido } from '@/types/types'
import { OrderStatusBadge } from '@/components/custom/StatusBadges'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ESTADO_LABEL, ESTADOS_PEDIDO } from '@/lib/labels'
import { orderNumber } from '@/lib/format'

import { useChangeOrderStatus } from '../hooks/useChangeOrderStatus'

const items = ESTADOS_PEDIDO.map((estado) => ({ value: estado, label: ESTADO_LABEL[estado] }))

// Solo se permite avanzar: pendiente → enviado → entregado. Para permitir
// retroceder basta con quitar la condición `disabled` de cada opción.
export default function OrderStatusSelect({ pedido }: { pedido: Pedido }) {
  const cambiar = useChangeOrderStatus()
  const actual = ESTADOS_PEDIDO.indexOf(pedido.estado)

  return (
    // Evita que el clic abra el detalle de la fila (los eventos cruzan el portal).
    <div onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
      <Select
        items={items}
        value={pedido.estado}
        onValueChange={(estado) => {
          if (estado && estado !== pedido.estado) cambiar.mutate({ id: pedido._id, estado: estado as EstadoPedido })
        }}
      >
        <SelectTrigger
          className="h-10 w-36 border-transparent bg-transparent px-1.5 hover:border-input"
          aria-label={`Estado del pedido #${orderNumber(pedido._id)}`}
        >
          <SelectValue>{(estado: EstadoPedido) => <OrderStatusBadge estado={estado} />}</SelectValue>
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false} align="start">
          {ESTADOS_PEDIDO.map((estado, i) => (
            <SelectItem key={estado} value={estado} disabled={i < actual}>
              <OrderStatusBadge estado={estado} />
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

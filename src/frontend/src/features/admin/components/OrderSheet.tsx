import type { Pedido } from '@/types/types'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { formatDate, orderNumber } from '@/lib/format'
import OrderItemsTable from '@/features/orders/components/OrderItemsTable'
import OrderTimeline from '@/features/orders/components/OrderTimeline'

import OrderStatusSelect from './OrderStatusSelect'

interface OrderSheetProps {
  pedido: Pedido | null
  onOpenChange: (open: boolean) => void
}

// Detalle lateral del pedido: cliente, items, total y estado.
export default function OrderSheet({ pedido, onOpenChange }: OrderSheetProps) {
  return (
    <Sheet open={pedido !== null} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full overflow-y-auto data-[side=right]:w-full data-[side=right]:sm:max-w-lg">
        {pedido && (
          <>
            <SheetHeader className="gap-1">
              <SheetTitle className="font-display text-xl">Pedido #{orderNumber(pedido._id)}</SheetTitle>
              <SheetDescription>{formatDate(pedido.fecha)}</SheetDescription>
            </SheetHeader>
            <div className="flex flex-col gap-6 px-4 pb-6">
              <section className="flex flex-col gap-1 rounded-xl bg-muted p-4 text-sm" aria-label="Cliente">
                <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">Cliente</p>
                <p className="font-medium">{pedido.usuario.nombre}</p>
                <p className="text-muted-foreground">{pedido.usuario.email}</p>
              </section>
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium">Estado</span>
                <OrderStatusSelect pedido={pedido} />
              </div>
              <OrderTimeline estado={pedido.estado} />
              <OrderItemsTable pedido={pedido} />
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

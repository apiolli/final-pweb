import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Spinner } from '@/components/ui/spinner'
import { formatPrice } from '@/lib/format'
import type { CartItem } from '@/stores/cart.store'

interface CheckoutDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  items: CartItem[]
  total: number
  pending: boolean
  onConfirm: () => void
}

export default function CheckoutDialog({ open, onOpenChange, items, total, pending, onConfirm }: CheckoutDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(abierto) => !pending && onOpenChange(abierto)}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Confirmar pedido</DialogTitle>
          <DialogDescription>Revisa los productos antes de confirmar. El pago es contra entrega.</DialogDescription>
        </DialogHeader>
        <ul className="flex max-h-64 flex-col gap-2 overflow-y-auto text-sm">
          {items.map((item) => (
            <li key={item.productoId} className="flex justify-between gap-4">
              <span className="min-w-0 truncate">
                {item.nombre} <span className="text-muted-foreground tabular-nums">× {item.cantidad}</span>
              </span>
              <span className="shrink-0 tabular-nums">{formatPrice(item.precio * item.cantidad)}</span>
            </li>
          ))}
        </ul>
        <div className="flex items-baseline justify-between border-t pt-3">
          <span className="font-medium">Total</span>
          <span className="font-display text-2xl font-semibold tabular-nums">{formatPrice(total)}</span>
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" disabled={pending} />}>Cancelar</DialogClose>
          <Button onClick={onConfirm} disabled={pending}>
            {pending && <Spinner />}
            {pending ? 'Confirmando…' : 'Confirmar pedido'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

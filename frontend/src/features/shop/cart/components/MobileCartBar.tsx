import { Button } from '@/components/ui/button'
import { formatPrice } from '@/lib/format'

interface MobileCartBarProps {
  total: number
  disabled: boolean
  onCheckout: () => void
}

// Barra fija inferior con total y botón en pantallas < 1024 px.
export default function MobileCartBar({ total, disabled, onCheckout }: MobileCartBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t bg-background/90 backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground">Total</span>
          <span className="font-display text-lg font-semibold tabular-nums">{formatPrice(total)}</span>
        </div>
        <Button size="lg" disabled={disabled} onClick={onCheckout}>
          Realizar pedido
        </Button>
      </div>
    </div>
  )
}

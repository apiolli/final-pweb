import { Link } from 'react-router'

import { Button, buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { formatPrice } from '@/lib/format'

interface CartSummaryProps {
  total: number
  disabled: boolean
  aviso?: string
  onCheckout: () => void
}

export default function CartSummary({ total, disabled, aviso, onCheckout }: CartSummaryProps) {
  return (
    <Card className="gap-4 p-5 lg:sticky lg:top-24">
      <h2 className="font-display text-xl font-semibold">Resumen</h2>
      <dl className="flex flex-col gap-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd className="tabular-nums">{formatPrice(total)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Envío</dt>
          <dd className="font-medium text-success-foreground">Gratis</dd>
        </div>
        <Separator className="my-1" />
        <div className="flex items-baseline justify-between">
          <dt className="font-medium">Total</dt>
          <dd className="font-display text-2xl font-semibold tabular-nums">{formatPrice(total)}</dd>
        </div>
      </dl>
      <Button size="xl" className="w-full" disabled={disabled} onClick={onCheckout}>
        Realizar pedido
      </Button>
      {aviso && <p className="text-center text-sm text-destructive">{aviso}</p>}
      <Link to="/" className={buttonVariants({ variant: 'link', className: 'mx-auto' })}>
        Seguir comprando
      </Link>
    </Card>
  )
}

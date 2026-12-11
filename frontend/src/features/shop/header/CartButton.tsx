import { Link } from 'react-router'
import { ShoppingBag } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useCantidadTotal } from '@/stores/cart.store'

export default function CartButton() {
  const cantidad = useCantidadTotal()

  return (
    <Link
      to="/carrito"
      viewTransition
      aria-label={`Carrito, ${cantidad} ${cantidad === 1 ? 'producto' : 'productos'}`}
      className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'relative')}
    >
      <ShoppingBag className="size-5" strokeWidth={1.75} aria-hidden />
      {cantidad > 0 && (
        // La key cambia con el total: remonta el nodo y reinicia la animación.
        <span
          key={cantidad}
          className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 animate-pop items-center justify-center rounded-full bg-primary px-1 text-[0.6875rem] font-semibold text-primary-foreground tabular-nums"
          aria-hidden
        >
          {cantidad > 99 ? '99+' : cantidad}
        </span>
      )}
    </Link>
  )
}

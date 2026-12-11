import type { Producto } from '@/types/types'
import ProductCard from '@/features/shop/catalog/components/ProductCard'

// Tarjeta real (no interactiva) que se actualiza con lo que se escribe.
export default function ProductPreview({ producto }: { producto: Producto }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">Vista previa de tarjeta</p>
      <div className="pointer-events-none max-w-64 select-none" aria-hidden>
        <ProductCard producto={producto} preview />
      </div>
    </div>
  )
}

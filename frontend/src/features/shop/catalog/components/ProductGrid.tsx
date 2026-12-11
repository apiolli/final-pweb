import type { CSSProperties } from 'react'

import type { Producto } from '@/types/types'
import { ProductCardSkeleton } from '@/components/custom/Skeletons'
import { cn } from '@/lib/utils'

import ProductCard from './ProductCard'

interface ProductGridProps {
  productos?: Producto[]
  loading?: boolean
  // Mientras llegan nuevos resultados se atenúa la grilla anterior.
  stale?: boolean
  skeletons?: number
  className?: string
}

const gridClass = 'grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4'

export default function ProductGrid({ productos, loading, stale, skeletons = 8, className }: ProductGridProps) {
  if (loading) {
    return (
      <div className={cn(gridClass, className)} aria-busy="true" aria-label="Cargando productos">
        {Array.from({ length: skeletons }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  return (
    <ul
      // La key cambia con los resultados para repetir la entrada escalonada.
      key={productos?.map((p) => p._id).join()}
      className={cn(gridClass, 'stagger transition-opacity duration-200', stale && 'opacity-60', className)}
    >
      {productos?.map((producto, index) => (
        <li key={producto._id} style={{ '--i': index } as CSSProperties}>
          <ProductCard producto={producto} />
        </li>
      ))}
    </ul>
  )
}

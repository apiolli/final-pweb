import { Boxes, PackageX, TriangleAlert, type LucideIcon } from 'lucide-react'

import type { Producto } from '@/types/types'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

interface Stat {
  label: string
  valor: number
  icon: LucideIcon
  tono?: string
}

// Resumen rápido del inventario encima de la tabla.
export default function StatCards({ productos }: { productos?: Producto[] }) {
  if (!productos) {
    return (
      <div className="grid gap-4 sm:grid-cols-3" aria-hidden>
        {Array.from({ length: 3 }, (_, i) => (
          <Skeleton key={i} className="h-20 rounded-xl" />
        ))}
      </div>
    )
  }

  const sinStock = productos.filter((p) => p.stock === 0).length
  const stockBajo = productos.filter((p) => p.stock > 0 && p.stock <= 5).length
  const stats: Stat[] = [
    { label: 'Productos', valor: productos.length, icon: Boxes },
    { label: 'Sin stock', valor: sinStock, icon: PackageX, tono: sinStock > 0 ? 'text-destructive' : undefined },
    { label: 'Stock bajo (≤ 5)', valor: stockBajo, icon: TriangleAlert, tono: stockBajo > 0 ? 'text-highlight-foreground dark:text-highlight' : undefined },
  ]

  return (
    <dl className="grid gap-4 sm:grid-cols-3">
      {stats.map(({ label, valor, icon: Icon, tono }) => (
        <div key={label} className="flex items-center justify-between rounded-xl border bg-card p-4 shadow-xs">
          <div className="flex flex-col gap-1">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className={cn('font-display text-2xl font-semibold tabular-nums', tono)}>{valor}</dd>
          </div>
          <Icon className={cn('size-5 text-muted-foreground', tono)} strokeWidth={1.75} aria-hidden />
        </div>
      ))}
    </dl>
  )
}

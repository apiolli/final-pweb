import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { TableCell, TableRow } from '@/components/ui/table'

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-card p-3 shadow-xs" aria-hidden>
      <Skeleton className="aspect-square w-full rounded-lg" />
      <div className="flex flex-col gap-2 px-1 pb-1">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-4 w-4/5" />
        <div className="mt-1 flex items-center justify-between">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="size-10 rounded-full" />
        </div>
      </div>
    </div>
  )
}

export function TableRowsSkeleton({ rows = 6, columns = 5 }: { rows?: number; columns?: number }) {
  return Array.from({ length: rows }, (_, fila) => (
    <TableRow key={fila} aria-hidden>
      {Array.from({ length: columns }, (_, columna) => (
        <TableCell key={columna}>
          <Skeleton className={columna === 0 ? 'size-12 rounded-md' : 'h-4 w-full max-w-32'} />
        </TableCell>
      ))}
    </TableRow>
  ))
}

export function OrderCardSkeleton() {
  return (
    <Card className="gap-4 p-5" aria-hidden>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-6 w-28 rounded-full" />
      </div>
      <div className="flex items-center gap-3">
        <div className="flex -space-x-3">
          {Array.from({ length: 3 }, (_, i) => (
            <Skeleton key={i} className="size-11 rounded-md ring-2 ring-card" />
          ))}
        </div>
        <Skeleton className="h-4 w-1/2" />
      </div>
    </Card>
  )
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-2" aria-hidden>
      <Skeleton className="aspect-square w-full rounded-xl" />
      <div className="flex flex-col gap-4">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-9 w-3/4" />
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-6 w-28 rounded-full" />
        <Skeleton className="mt-4 h-24 w-full" />
        <Skeleton className="mt-4 h-12 w-full" />
      </div>
    </div>
  )
}

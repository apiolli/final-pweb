import { ChevronLeft, ChevronRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface PaginationProps {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
  className?: string
}

// Paginación en cliente para las tablas del panel.
export default function Pagination({ page, pageCount, onPageChange, className }: PaginationProps) {
  if (pageCount <= 1) return null
  const paginas = Array.from({ length: pageCount }, (_, i) => i + 1)

  return (
    <nav aria-label="Paginación" className={cn('flex items-center justify-end gap-1', className)}>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Página anterior"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeft strokeWidth={1.75} aria-hidden />
      </Button>
      {paginas.map((n) => (
        <Button
          key={n}
          variant={n === page ? 'outline' : 'ghost'}
          size="icon"
          aria-label={`Página ${n}`}
          aria-current={n === page ? 'page' : undefined}
          className="tabular-nums"
          onClick={() => onPageChange(n)}
        >
          {n}
        </Button>
      ))}
      <Button
        variant="ghost"
        size="icon"
        aria-label="Página siguiente"
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        <ChevronRight strokeWidth={1.75} aria-hidden />
      </Button>
    </nav>
  )
}

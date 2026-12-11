import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import { Skeleton } from '@/components/ui/skeleton'
import { capitalize } from '@/lib/format'
import { cn } from '@/lib/utils'

interface CategoryChipsProps {
  categorias?: string[]
  activa?: string
  onChange: (categoria?: string) => void
}

export default function CategoryChips({ categorias, activa, onChange }: CategoryChipsProps) {
  if (!categorias) {
    return (
      <div className="flex gap-2" aria-hidden>
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} className="h-10 w-28 rounded-full" />
        ))}
      </div>
    )
  }

  const opciones = [{ value: undefined, label: 'Todas' }, ...categorias.map((c) => ({ value: c, label: capitalize(c) }))]

  return (
    <ScrollArea className="-mx-4 px-4 sm:mx-0 sm:px-0">
      <div className="flex w-max gap-2 pb-3" role="group" aria-label="Filtrar por categoría">
        {opciones.map(({ value, label }) => {
          const seleccionada = activa === value
          return (
            <button
              key={label}
              type="button"
              aria-pressed={seleccionada}
              onClick={() => onChange(value)}
              className={cn(
                'h-10 rounded-full px-4 text-sm font-medium whitespace-nowrap transition-[color,background-color,transform] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.97]',
                seleccionada
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground',
              )}
            >
              {label}
            </button>
          )
        })}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}

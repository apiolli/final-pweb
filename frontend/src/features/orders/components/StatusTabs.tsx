import type { EstadoPedido } from '@/types/types'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ESTADO_LABEL, ESTADOS_PEDIDO } from '@/lib/labels'

export type FiltroEstado = EstadoPedido | 'todos'

interface StatusTabsProps {
  value: FiltroEstado
  onChange: (value: FiltroEstado) => void
  // Contador por estado (opcional) para el panel admin.
  counts?: Record<FiltroEstado, number>
}

export default function StatusTabs({ value, onChange, counts }: StatusTabsProps) {
  const opciones: { value: FiltroEstado; label: string }[] = [
    { value: 'todos', label: 'Todos' },
    ...ESTADOS_PEDIDO.map((estado) => ({ value: estado, label: ESTADO_LABEL[estado] })),
  ]

  return (
    <Tabs value={value} onValueChange={(v) => onChange(v as FiltroEstado)}>
      <TabsList aria-label="Filtrar por estado">
        {opciones.map((opcion) => (
          <TabsTrigger key={opcion.value} value={opcion.value} className="px-3">
            {opcion.label}
            {counts && <span className="text-muted-foreground tabular-nums">{counts[opcion.value]}</span>}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}

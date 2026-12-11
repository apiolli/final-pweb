import { useState } from 'react'
import { ClipboardList, Search, SearchX, X } from 'lucide-react'

import EmptyState from '@/components/custom/EmptyState'
import { ErrorState } from '@/components/custom/ErrorStates'
import { TableRowsSkeleton } from '@/components/custom/Skeletons'
import { Card } from '@/components/ui/card'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { formatCompactDate, formatPrice, normalize, orderNumber } from '@/lib/format'
import { ESTADOS_PEDIDO } from '@/lib/labels'
import { cn } from '@/lib/utils'
import StatusTabs, { type FiltroEstado } from '@/features/orders/components/StatusTabs'

import AdminHeading from '../components/AdminHeading'
import OrderSheet from '../components/OrderSheet'
import OrderStatusSelect from '../components/OrderStatusSelect'
import { useAdminOrders } from '../hooks/useAdminOrders'

export default function OrdersSection() {
  const { data: pedidos, isPending, isError, error, refetch } = useAdminOrders()
  const [filtro, setFiltro] = useState<FiltroEstado>('todos')
  const [buscar, setBuscar] = useState('')
  const [abiertoId, setAbiertoId] = useState<string | null>(null)
  const movil = !useMediaQuery('(min-width: 768px)')

  const lista = pedidos ?? []
  const conteos = {
    todos: lista.length,
    ...Object.fromEntries(ESTADOS_PEDIDO.map((e) => [e, lista.filter((p) => p.estado === e).length])),
  } as Record<FiltroEstado, number>

  const termino = normalize(buscar.replace(/^#/, ''))
  const visibles = lista
    .filter((p) => filtro === 'todos' || p.estado === filtro)
    .filter(
      (p) =>
        !termino ||
        normalize(p.usuario.nombre).includes(termino) ||
        normalize(p.usuario.email).includes(termino) ||
        normalize(orderNumber(p._id)).includes(termino),
    )
  // El sheet lee el pedido de la caché para reflejar cambios de estado al instante.
  const abierto = lista.find((p) => p._id === abiertoId) ?? null

  let contenido
  if (isError) {
    contenido = <ErrorState error={error} onRetry={() => refetch()} />
  } else if (!isPending && lista.length === 0) {
    contenido = <EmptyState icon={ClipboardList} title="Todavía no hay pedidos" description="Cuando los clientes compren, aparecerán aquí." />
  } else if (!isPending && visibles.length === 0) {
    contenido = <EmptyState icon={SearchX} title="Ningún pedido coincide con la búsqueda" />
  } else if (movil) {
    contenido = isPending ? (
      <p className="text-sm text-muted-foreground" aria-busy="true">
        Cargando pedidos…
      </p>
    ) : (
      <ul className="flex flex-col gap-3">
        {visibles.map((p) => (
          <li key={p._id} className="flex flex-col gap-3 rounded-xl border bg-card p-4 shadow-xs">
            <div className="flex items-start justify-between gap-3">
              <button
                type="button"
                onClick={() => setAbiertoId(p._id)}
                className="flex min-w-0 flex-col items-start rounded-sm text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <span className="font-medium tabular-nums">#{orderNumber(p._id)}</span>
                <span className="truncate text-sm text-muted-foreground">{p.usuario.nombre}</span>
              </button>
              <span className="font-display font-semibold tabular-nums">{formatPrice(p.total)}</span>
            </div>
            <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
              <span>{formatCompactDate(p.fecha)}</span>
              <OrderStatusSelect pedido={p} />
            </div>
          </li>
        ))}
      </ul>
    )
  } else {
    contenido = (
      <Card className="gap-0 overflow-hidden py-0">
        <Table>
          <TableCaption className="sr-only">Pedidos de la tienda</TableCaption>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="text-xs tracking-wider uppercase">Pedido</TableHead>
              <TableHead className="text-xs tracking-wider uppercase">Cliente</TableHead>
              <TableHead className="text-xs tracking-wider uppercase">Fecha</TableHead>
              <TableHead className="text-right text-xs tracking-wider uppercase">Items</TableHead>
              <TableHead className="text-right text-xs tracking-wider uppercase">Total</TableHead>
              <TableHead className="text-xs tracking-wider uppercase">Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isPending ? (
              <TableRowsSkeleton rows={6} columns={6} />
            ) : (
              visibles.map((p) => (
                <TableRow key={p._id} className="cursor-pointer" onClick={() => setAbiertoId(p._id)}>
                  <TableCell>
                    <button
                      type="button"
                      className="rounded-sm font-medium tabular-nums hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                      aria-label={`Ver detalle del pedido #${orderNumber(p._id)}`}
                    >
                      #{orderNumber(p._id)}
                    </button>
                  </TableCell>
                  <TableCell>
                    <p className="font-medium">{p.usuario.nombre}</p>
                    <p className="text-xs text-muted-foreground">{p.usuario.email}</p>
                  </TableCell>
                  <TableCell className="whitespace-nowrap text-muted-foreground">{formatCompactDate(p.fecha)}</TableCell>
                  <TableCell className="text-right tabular-nums">{p.items.reduce((s, i) => s + i.cantidad, 0)}</TableCell>
                  <TableCell className="text-right tabular-nums">{formatPrice(p.total)}</TableCell>
                  <TableCell>
                    <OrderStatusSelect pedido={p} />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <AdminHeading title="Pedidos" description="Sigue los pedidos y actualiza su estado." />
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        {/* En pantallas angostas las pestañas se desplazan en horizontal. */}
        <div className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
          <StatusTabs value={filtro} onChange={setFiltro} counts={conteos} />
        </div>
        <InputGroup className={cn('bg-card md:max-w-xs')}>
          <InputGroupAddon>
            <Search strokeWidth={1.75} aria-hidden />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            aria-label="Buscar por cliente o número de pedido"
            placeholder="Cliente o #pedido"
            value={buscar}
            onChange={(e) => setBuscar(e.target.value)}
            className="[&::-webkit-search-cancel-button]:hidden"
          />
          {buscar && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-sm" aria-label="Limpiar búsqueda" onClick={() => setBuscar('')}>
                <X strokeWidth={1.75} aria-hidden />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
      </div>
      {contenido}
      <OrderSheet pedido={abierto} onOpenChange={(open) => !open && setAbiertoId(null)} />
    </div>
  )
}

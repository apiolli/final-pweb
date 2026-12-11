import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Package } from 'lucide-react'

import EmptyState from '@/components/custom/EmptyState'
import { ErrorState } from '@/components/custom/ErrorStates'
import SectionHeading from '@/components/custom/SectionHeading'
import { OrderCardSkeleton } from '@/components/custom/Skeletons'
import { buttonVariants } from '@/components/ui/button'
import { ESTADO_PLURAL } from '@/lib/labels'

import OrderCard from './components/OrderCard'
import StatusTabs, { type FiltroEstado } from './components/StatusTabs'
import { useMyOrders } from './hooks/useMyOrders'

export default function OrdersPage() {
  const { data: pedidos, isPending, isError, error, refetch } = useMyOrders()
  const [filtro, setFiltro] = useState<FiltroEstado>('todos')
  const [params] = useSearchParams()
  const nuevo = params.get('nuevo')

  const visibles = pedidos?.filter((p) => filtro === 'todos' || p.estado === filtro) ?? []

  let contenido
  if (isPending) {
    contenido = (
      <div className="flex flex-col gap-4" aria-busy="true" aria-label="Cargando pedidos">
        {Array.from({ length: 3 }, (_, i) => (
          <OrderCardSkeleton key={i} />
        ))}
      </div>
    )
  } else if (isError) {
    contenido = <ErrorState error={error} onRetry={() => refetch()} />
  } else if (pedidos.length === 0) {
    contenido = (
      <EmptyState
        icon={Package}
        title="Aún no has hecho pedidos"
        description="Cuando compres algo, aquí podrás seguir su estado."
        action={
          <Link to="/" className={buttonVariants({ size: 'lg' })}>
            Ir al catálogo
          </Link>
        }
      />
    )
  } else if (visibles.length === 0) {
    contenido = <EmptyState icon={Package} title={`No tienes pedidos ${filtro === 'todos' ? '' : ESTADO_PLURAL[filtro]}`} />
  } else {
    contenido = (
      <ul className="stagger flex flex-col gap-4">
        {visibles.map((pedido, i) => (
          <li key={pedido._id} style={{ '--i': i } as React.CSSProperties}>
            <OrderCard pedido={pedido} nuevo={pedido._id === nuevo} />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <SectionHeading
        title="Mis pedidos"
        description="Revisa el estado y el detalle de tus compras."
        actions={<StatusTabs value={filtro} onChange={setFiltro} />}
      />
      {contenido}
    </div>
  )
}

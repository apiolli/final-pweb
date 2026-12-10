import { Link, useParams } from 'react-router'
import { ArrowLeft, PackageX } from 'lucide-react'

import { isApiError } from '@/api/errors'
import EmptyState from '@/components/custom/EmptyState'
import { ErrorState } from '@/components/custom/ErrorStates'
import PriceTag from '@/components/custom/PriceTag'
import ProductImage from '@/components/custom/ProductImage'
import { ProductDetailSkeleton } from '@/components/custom/Skeletons'
import { StockBadge } from '@/components/custom/StatusBadges'
import { buttonVariants } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { capitalize } from '@/lib/format'
import { isAdmin, useUsuario } from '@/stores/session.store'

import AdminNotice from './components/AdminNotice'
import Breadcrumbs from './components/Breadcrumbs'
import BuyPanel from './components/BuyPanel'
import RelatedProducts from './components/RelatedProducts'
import { useProduct } from './hooks/useProduct'

export default function ProductPage() {
  const { id = '' } = useParams()
  const { data: producto, isPending, isError, error, refetch } = useProduct(id)
  const usuario = useUsuario()

  const volver = (
    <Link to="/" viewTransition className={buttonVariants({ variant: 'ghost', className: '-ml-3 w-fit' })}>
      <ArrowLeft strokeWidth={1.75} aria-hidden />
      Volver al catálogo
    </Link>
  )

  let contenido
  if (isPending) {
    contenido = <ProductDetailSkeleton />
  } else if (isError) {
    contenido =
      isApiError(error) && error.status === 404 ? (
        <EmptyState
          icon={PackageX}
          title="Este producto no existe o fue eliminado"
          action={
            <Link to="/" className={buttonVariants()}>
              Ir al catálogo
            </Link>
          }
        />
      ) : (
        <ErrorState error={error} onRetry={() => refetch()} />
      )
  } else {
    contenido = (
      <>
        <article className="grid gap-10 lg:grid-cols-2">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <ProductImage
              src={producto.imagen}
              alt={producto.nombre}
              dimmed={producto.stock === 0}
              transitionName={`producto-${producto._id}`}
              className="rounded-xl"
              imageClassName="p-10"
            />
          </div>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">{capitalize(producto.categoria)}</p>
              <h1 className="font-display text-3xl font-bold tracking-tight text-balance">{producto.nombre}</h1>
              <PriceTag value={producto.precio} size="lg" />
              <StockBadge stock={producto.stock} className="w-fit" />
            </div>
            <Separator />
            <p className="max-w-prose leading-relaxed text-muted-foreground">{producto.descripcion}</p>
            <Separator />
            {isAdmin(usuario) ? <AdminNotice id={producto._id} /> : <BuyPanel key={producto._id} producto={producto} />}
          </div>
        </article>
        <RelatedProducts producto={producto} />
      </>
    )
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 md:py-8 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        {volver}
        {producto && (
          <Breadcrumbs
            items={[
              { label: 'Catálogo', to: '/' },
              { label: capitalize(producto.categoria), to: `/?categoria=${encodeURIComponent(producto.categoria)}` },
              { label: producto.nombre },
            ]}
          />
        )}
      </div>
      {contenido}
    </div>
  )
}

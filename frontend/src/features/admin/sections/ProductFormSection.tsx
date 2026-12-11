import { Link, useParams } from 'react-router'
import { PackageX } from 'lucide-react'

import { isApiError } from '@/api/errors'
import EmptyState from '@/components/custom/EmptyState'
import { ErrorState } from '@/components/custom/ErrorStates'
import { Skeleton } from '@/components/ui/skeleton'
import { buttonVariants } from '@/components/ui/button'
import { useCategories } from '@/features/shop/catalog/hooks/useCategories'
import { useProduct } from '@/features/shop/product/hooks/useProduct'

import ProductForm from '../components/ProductForm'

function FormSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true" aria-label="Cargando formulario">
      <Skeleton className="h-9 w-56" />
      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <Skeleton className="h-[28rem] rounded-xl" />
        <Skeleton className="h-80 rounded-xl" />
      </div>
    </div>
  )
}

function EditProduct({ id, categorias }: { id: string; categorias: string[] }) {
  const { data, isPending, isError, error, refetch } = useProduct(id)

  if (isPending) return <FormSkeleton />
  if (isError) {
    return isApiError(error) && error.status === 404 ? (
      <EmptyState
        icon={PackageX}
        title="Este producto no existe o fue eliminado"
        action={
          <Link to="/admin/productos" className={buttonVariants()}>
            Volver a productos
          </Link>
        }
      />
    ) : (
      <ErrorState error={error} onRetry={() => refetch()} />
    )
  }
  return <ProductForm key={data._id} producto={data} categorias={categorias} />
}

// Crear (/admin/productos/nuevo) o editar (/admin/productos/:id/editar).
export default function ProductFormSection() {
  const { id } = useParams()
  const categorias = useCategories()

  if (categorias.isPending) return <FormSkeleton />
  if (categorias.isError) return <ErrorState error={categorias.error} onRetry={() => categorias.refetch()} />

  return id ? <EditProduct id={id} categorias={categorias.data} /> : <ProductForm categorias={categorias.data} />
}

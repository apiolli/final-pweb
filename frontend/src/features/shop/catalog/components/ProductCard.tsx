import { Link, useNavigate } from 'react-router'
import { Pencil, Plus } from 'lucide-react'

import type { Producto } from '@/types/types'
import PriceTag from '@/components/custom/PriceTag'
import ProductImage from '@/components/custom/ProductImage'
import { StockBadge } from '@/components/custom/StatusBadges'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { capitalize } from '@/lib/format'
import { cn } from '@/lib/utils'
import { isAdmin, useUsuario } from '@/stores/session.store'

import { useAddToCart } from '../hooks/useAddToCart'

interface ProductCardProps {
  producto: Producto
  // La vista previa del panel muestra la tarjeta sin enlaces ni botones activos.
  preview?: boolean
}

const cardClass =
  'group flex h-full flex-col gap-3 rounded-xl border bg-card p-3 text-card-foreground shadow-xs transition-[transform,box-shadow] duration-200'

export default function ProductCard({ producto, preview = false }: ProductCardProps) {
  const usuario = useUsuario()
  const addToCart = useAddToCart()
  const navigate = useNavigate()
  const agotado = producto.stock === 0

  const contenido = (
    <>
      <div className="relative">
        <ProductImage
          src={producto.imagen}
          alt={producto.nombre}
          dimmed={agotado}
          transitionName={preview ? undefined : `producto-${producto._id}`}
          imageClassName="transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <StockBadge stock={producto.stock} onlyWarnings className="absolute top-2.5 left-2.5" />
      </div>
      <div className="flex flex-1 flex-col gap-1 px-1 pb-1">
        <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
          {capitalize(producto.categoria || 'Sin categoría')}
        </p>
        <h3 className="line-clamp-2 font-sans font-medium">{producto.nombre || 'Nombre del producto'}</h3>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <PriceTag value={producto.precio || 0} />
          {isAdmin(usuario) && !preview ? (
            // Botón y no enlace: la tarjeta ya es un enlace y no se pueden anidar.
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              aria-label={`Editar ${producto.nombre}`}
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                navigate(`/admin/productos/${producto._id}/editar`)
              }}
            >
              <Pencil strokeWidth={1.75} aria-hidden />
            </Button>
          ) : agotado ? (
            <Tooltip>
              <TooltipTrigger
                render={<span tabIndex={0} className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring" />}
              >
                <Button size="icon" className="rounded-full" disabled aria-label={`${producto.nombre} sin stock`}>
                  <Plus strokeWidth={1.75} aria-hidden />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Sin stock</TooltipContent>
            </Tooltip>
          ) : (
            <Button
              size="icon"
              className="rounded-full"
              aria-label={`Agregar ${producto.nombre} al carrito`}
              tabIndex={preview ? -1 : undefined}
              onClick={(e) => {
                // El botón vive dentro del enlace: evita navegar al detalle.
                e.preventDefault()
                e.stopPropagation()
                if (!preview) addToCart(producto)
              }}
            >
              <Plus strokeWidth={1.75} aria-hidden />
            </Button>
          )}
        </div>
      </div>
    </>
  )

  if (preview) {
    return (
      <div className={cardClass} aria-label="Vista previa de la tarjeta">
        {contenido}
      </div>
    )
  }

  return (
    <Link
      to={`/productos/${producto._id}`}
      viewTransition
      className={cn(
        cardClass,
        'outline-none hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-12px_oklch(0.22_0.012_60/0.25)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
      )}
    >
      {contenido}
    </Link>
  )
}

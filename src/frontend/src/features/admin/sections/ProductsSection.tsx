import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { Boxes, Ellipsis, Eye, Pencil, Plus, Search, SearchX, Trash2, X } from 'lucide-react'
import { toast } from 'sonner'

import type { Producto } from '@/types/types'
import { toApiError } from '@/api/errors'
import ConfirmAction from '@/components/custom/ConfirmAction'
import EmptyState from '@/components/custom/EmptyState'
import { ErrorState } from '@/components/custom/ErrorStates'
import Pagination from '@/components/custom/Pagination'
import ProductImage from '@/components/custom/ProductImage'
import { TableRowsSkeleton } from '@/components/custom/Skeletons'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { capitalize, formatPrice, formatShortDate } from '@/lib/format'
import { cn } from '@/lib/utils'
import { useCategories } from '@/features/shop/catalog/hooks/useCategories'
import { escribirFiltros, leerFiltros } from '@/features/shop/catalog/params'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'

import AdminHeading from '../components/AdminHeading'
import StatCards from '../components/StatCards'
import { useAdminProducts } from '../hooks/useAdminProducts'
import { useDeleteProduct } from '../hooks/useDeleteProduct'

const POR_PAGINA = 10
const TODAS = '__todas__'

function StockCell({ stock }: { stock: number }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 tabular-nums', stock === 0 && 'font-medium text-destructive')}>
      {stock > 0 && stock <= 5 && <span className="size-1.5 rounded-full bg-highlight" aria-label="Stock bajo" />}
      {stock}
    </span>
  )
}

export default function ProductsSection() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const filtros = leerFiltros(searchParams)
  const productos = useAdminProducts(filtros)
  const todos = useAdminProducts()
  const categorias = useCategories()
  const eliminar = useDeleteProduct()
  const movil = !useMediaQuery('(min-width: 768px)')

  const [texto, setTexto] = useState(filtros.buscar ?? '')
  const textoDebounced = useDebouncedValue(texto, 300)
  useEffect(() => {
    const buscar = textoDebounced.trim()
    if (buscar === (searchParams.get('buscar') ?? '')) return
    setSearchParams((prev) => escribirFiltros(prev, { buscar }), { replace: true })
  }, [textoDebounced, searchParams, setSearchParams])

  const [pagina, setPagina] = useState(1)
  const [aEliminar, setAEliminar] = useState<Producto | null>(null)

  const lista = productos.data ?? []
  const totalPaginas = Math.max(1, Math.ceil(lista.length / POR_PAGINA))
  const paginaActual = Math.min(pagina, totalPaginas)
  const visibles = lista.slice((paginaActual - 1) * POR_PAGINA, paginaActual * POR_PAGINA)
  const hayFiltros = Boolean(filtros.buscar || filtros.categoria)

  const confirmarEliminar = () => {
    if (!aEliminar) return
    eliminar.mutate(aEliminar._id, {
      onSuccess: () => toast.success('Producto eliminado'),
      onError: (error) => toast.error(toApiError(error).message, { duration: 5000 }),
    })
  }

  const acciones = (producto: Producto) => (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label={`Acciones para ${producto.nombre}`} />}>
        <Ellipsis strokeWidth={1.75} aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem onClick={() => navigate(`/productos/${producto._id}`)}>
          <Eye strokeWidth={1.75} aria-hidden />
          Ver en tienda
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => navigate(`/admin/productos/${producto._id}/editar`)}>
          <Pencil strokeWidth={1.75} aria-hidden />
          Editar
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={() => setAEliminar(producto)}>
          <Trash2 strokeWidth={1.75} aria-hidden />
          Eliminar
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )

  let contenido
  if (productos.isError && !productos.data) {
    contenido = <ErrorState error={productos.error} onRetry={() => productos.refetch()} />
  } else if (!productos.isPending && lista.length === 0) {
    contenido = hayFiltros ? (
      <EmptyState
        icon={SearchX}
        title="Ningún producto coincide con los filtros"
        action={
          <Button
            variant="outline"
            onClick={() => {
              setTexto('')
              setSearchParams(new URLSearchParams(), { replace: true })
            }}
          >
            Limpiar filtros
          </Button>
        }
      />
    ) : (
      <EmptyState
        icon={Boxes}
        title="Todavía no hay productos"
        action={
          <Link to="/admin/productos/nuevo" className={buttonVariants()}>
            <Plus strokeWidth={1.75} aria-hidden />
            Crear el primer producto
          </Link>
        }
      />
    )
  } else if (movil) {
    contenido = productos.isPending ? (
      <Card className="p-4" aria-busy="true">
        <p className="text-sm text-muted-foreground">Cargando productos…</p>
      </Card>
    ) : (
      <ul className={cn('flex flex-col gap-3 transition-opacity', productos.isPlaceholderData && 'opacity-60')}>
        {visibles.map((p) => (
          <li key={p._id} className="flex items-center gap-3 rounded-xl border bg-card p-3 shadow-xs">
            <ProductImage src={p.imagen} alt={p.nombre} compact className="size-14 shrink-0" />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <p className="truncate font-medium">{p.nombre}</p>
              <p className="text-sm text-muted-foreground tabular-nums">
                {formatPrice(p.precio)} · stock <StockCell stock={p.stock} />
              </p>
            </div>
            {acciones(p)}
          </li>
        ))}
      </ul>
    )
  } else {
    contenido = (
      <Card className={cn('gap-0 overflow-hidden py-0 transition-opacity', productos.isPlaceholderData && 'opacity-60')}>
        <Table>
          <TableCaption className="sr-only">Productos de la tienda</TableCaption>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="w-16 text-xs tracking-wider uppercase">Foto</TableHead>
              <TableHead className="text-xs tracking-wider uppercase">Nombre</TableHead>
              <TableHead className="text-xs tracking-wider uppercase">Categoría</TableHead>
              <TableHead className="text-right text-xs tracking-wider uppercase">Precio</TableHead>
              <TableHead className="text-right text-xs tracking-wider uppercase">Stock</TableHead>
              <TableHead className="w-14">
                <span className="sr-only">Acciones</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {productos.isPending ? (
              <TableRowsSkeleton rows={6} columns={6} />
            ) : (
              visibles.map((p) => (
                <TableRow key={p._id}>
                  <TableCell>
                    <ProductImage src={p.imagen} alt={p.nombre} compact className="size-12" />
                  </TableCell>
                  <TableCell>
                    <p className="font-medium">{p.nombre}</p>
                    <p className="text-xs text-muted-foreground">creado {formatShortDate(p.fechaCreacion)}</p>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{capitalize(p.categoria)}</TableCell>
                  <TableCell className="text-right tabular-nums">{formatPrice(p.precio)}</TableCell>
                  <TableCell className="text-right">
                    <StockCell stock={p.stock} />
                  </TableCell>
                  <TableCell>{acciones(p)}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    )
  }

  const opcionesCategoria = [
    { value: TODAS, label: 'Todas las categorías' },
    ...(categorias.data ?? []).map((c) => ({ value: c, label: capitalize(c) })),
  ]

  return (
    <div className="flex flex-col gap-6">
      <AdminHeading
        title="Productos"
        description="Administra el catálogo, el stock y las fotos."
        actions={
          <Link to="/admin/productos/nuevo" className={buttonVariants()}>
            <Plus strokeWidth={1.75} aria-hidden />
            Nuevo producto
          </Link>
        }
      />
      <StatCards productos={todos.data} />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <InputGroup className="bg-card sm:max-w-xs">
          <InputGroupAddon>
            <Search strokeWidth={1.75} aria-hidden />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            aria-label="Buscar productos"
            placeholder="Buscar…"
            value={texto}
            onChange={(e) => {
              setTexto(e.target.value)
              setPagina(1)
            }}
            className="[&::-webkit-search-cancel-button]:hidden"
          />
          {texto && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-sm" aria-label="Limpiar búsqueda" onClick={() => setTexto('')}>
                <X strokeWidth={1.75} aria-hidden />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>
        <Select
          items={opcionesCategoria}
          value={filtros.categoria ?? TODAS}
          onValueChange={(value) => {
            setPagina(1)
            setSearchParams((prev) => escribirFiltros(prev, { categoria: value === TODAS ? undefined : (value as string) }), {
              replace: true,
            })
          }}
        >
          <SelectTrigger className="w-full bg-card sm:w-52" aria-label="Filtrar por categoría">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {opcionesCategoria.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-sm text-muted-foreground tabular-nums sm:ml-auto" aria-live="polite">
          {productos.isSuccess && `${lista.length} ${lista.length === 1 ? 'producto' : 'productos'}`}
        </p>
      </div>
      {contenido}
      <Pagination page={paginaActual} pageCount={totalPaginas} onPageChange={setPagina} />
      <ConfirmAction
        open={aEliminar !== null}
        onOpenChange={(open) => !open && setAEliminar(null)}
        title={`¿Eliminar "${aEliminar?.nombre ?? ''}"?`}
        description="Esta acción no se puede deshacer."
        confirmLabel="Eliminar"
        onConfirm={confirmarEliminar}
      />
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { PackageOpen, Search, SearchX, X } from 'lucide-react'

import EmptyState from '@/components/custom/EmptyState'
import { ErrorState } from '@/components/custom/ErrorStates'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group'
import { useDebouncedValue } from '@/hooks/useDebouncedValue'

import CatalogHero from './components/CatalogHero'
import CategoryChips from './components/CategoryChips'
import ProductGrid from './components/ProductGrid'
import { useCategories } from './hooks/useCategories'
import { useProducts } from './hooks/useProducts'
import { escribirFiltros, leerFiltros } from './params'

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const filtros = leerFiltros(searchParams)
  const productos = useProducts(filtros)
  const todos = useProducts()
  const categorias = useCategories()

  // El texto se escribe en la URL 300 ms después de dejar de teclear.
  const buscarUrl = filtros.buscar ?? ''
  const [texto, setTexto] = useState(buscarUrl)
  const [buscarAnterior, setBuscarAnterior] = useState(buscarUrl)
  if (buscarUrl !== buscarAnterior) {
    // La URL cambió desde fuera (header, atrás/adelante): se sincroniza el input
    // sin pisar lo que el usuario siga escribiendo.
    setBuscarAnterior(buscarUrl)
    if (buscarUrl !== texto.trim()) setTexto(buscarUrl)
  }
  const textoDebounced = useDebouncedValue(texto, 300)

  useEffect(() => {
    const buscar = textoDebounced.trim()
    if (buscar === (searchParams.get('buscar') ?? '')) return
    setSearchParams((prev) => escribirFiltros(prev, { buscar }), { replace: true })
  }, [textoDebounced, searchParams, setSearchParams])

  // La tecla "/" enfoca el buscador.
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const objetivo = e.target as HTMLElement
      if (e.key !== '/' || objetivo.closest('input, textarea, [contenteditable]')) return
      e.preventDefault()
      inputRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const hayFiltros = Boolean(filtros.buscar || filtros.categoria)
  const limpiar = () => {
    setTexto('')
    setSearchParams(new URLSearchParams(), { replace: true })
  }

  const resultados = productos.data?.length ?? 0

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 pb-14 sm:px-6 lg:px-8">
      <CatalogHero total={todos.data?.length} />

      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <search className="flex-1">
            <InputGroup className="h-11 bg-card">
              <InputGroupAddon>
                <Search strokeWidth={1.75} aria-hidden />
              </InputGroupAddon>
              <InputGroupInput
                ref={inputRef}
                type="search"
                aria-label="Buscar productos"
                placeholder="Buscar productos…"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                className="[&::-webkit-search-cancel-button]:hidden"
              />
              {texto && (
                <InputGroupAddon align="inline-end">
                  <InputGroupButton size="icon-sm" aria-label="Limpiar búsqueda" onClick={() => setTexto('')}>
                    <X strokeWidth={1.75} aria-hidden />
                  </InputGroupButton>
                </InputGroupAddon>
              )}
              {!texto && (
                <InputGroupAddon align="inline-end" className="hidden md:flex">
                  <kbd className="rounded border bg-muted px-1.5 font-sans text-xs">/</kbd>
                </InputGroupAddon>
              )}
            </InputGroup>
          </search>
          <p className="hidden shrink-0 text-sm text-muted-foreground tabular-nums sm:block" aria-live="polite">
            {productos.isSuccess && `${resultados} ${resultados === 1 ? 'resultado' : 'resultados'}`}
          </p>
        </div>
        <CategoryChips
          categorias={categorias.data}
          activa={filtros.categoria}
          onChange={(categoria) => setSearchParams((prev) => escribirFiltros(prev, { categoria }), { replace: true })}
        />
      </div>

      {productos.isError && !productos.data ? (
        <ErrorState error={productos.error} onRetry={() => productos.refetch()} />
      ) : productos.isPending ? (
        <ProductGrid loading />
      ) : resultados === 0 && hayFiltros ? (
        <EmptyState
          icon={SearchX}
          title={filtros.buscar ? `No encontramos productos para "${filtros.buscar}"` : 'No hay productos en esta categoría'}
          description="Prueba con otra palabra o quita los filtros."
          action={<Button onClick={limpiar}>Limpiar filtros</Button>}
        />
      ) : resultados === 0 ? (
        <EmptyState
          icon={PackageOpen}
          title="Todavía no hay productos"
          description="Vuelve pronto: estamos preparando el catálogo."
        />
      ) : (
        <ProductGrid productos={productos.data} stale={productos.isPlaceholderData} />
      )}
    </div>
  )
}

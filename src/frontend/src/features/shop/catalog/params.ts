import type { FiltrosProductos } from '@/types/types'

// Leer y escribir ?buscar=&categoria= sin perder otros parámetros.
export const leerFiltros = (params: URLSearchParams): FiltrosProductos => ({
  buscar: params.get('buscar')?.trim() || undefined,
  categoria: params.get('categoria') || undefined,
})

export const escribirFiltros = (params: URLSearchParams, cambios: Partial<FiltrosProductos>) => {
  const siguiente = new URLSearchParams(params)
  for (const [clave, valor] of Object.entries(cambios)) {
    if (valor) siguiente.set(clave, valor)
    else siguiente.delete(clave)
  }
  return siguiente
}

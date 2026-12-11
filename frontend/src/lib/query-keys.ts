import type { FiltrosProductos } from '@/types/types'

// Todas las claves de TanStack Query en un solo lugar para invalidar sin errores.
export const queryKeys = {
  productos: (f: FiltrosProductos) => ['productos', f] as const,
  todosLosProductos: ['productos'] as const,
  producto: (id: string) => ['producto', id] as const,
  categorias: ['categorias'] as const,
  misPedidos: ['pedidos', 'mios'] as const,
  pedidos: ['pedidos', 'todos'] as const,
  todosLosPedidos: ['pedidos'] as const,
}

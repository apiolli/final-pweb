import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { Producto } from '@/types/types'

export interface CartItem {
  productoId: string
  nombre: string
  precio: number
  imagen: string
  categoria: string
  cantidad: number
  stock: number
}

interface CartState {
  items: CartItem[]
  agregar: (p: Producto, cantidad?: number) => 'ok' | 'sin-stock'
  actualizarCantidad: (id: string, cantidad: number) => void
  quitar: (id: string) => CartItem | undefined
  restaurar: (item: CartItem) => void
  sincronizarStock: (productos: Producto[]) => void
  vaciar: () => void
}

const limitar = (cantidad: number, stock: number) => Math.min(Math.max(1, Math.floor(cantidad)), Math.max(1, stock))

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      agregar: (p, cantidad = 1) => {
        const actual = get().items.find((i) => i.productoId === p._id)
        const yaEnCarrito = actual?.cantidad ?? 0
        if (p.stock <= 0 || yaEnCarrito >= p.stock) return 'sin-stock'
        const nueva = Math.min(yaEnCarrito + cantidad, p.stock)
        set((state) => ({
          items: actual
            ? state.items.map((i) =>
                i.productoId === p._id ? { ...i, cantidad: nueva, stock: p.stock, precio: p.precio } : i,
              )
            : [
                ...state.items,
                {
                  productoId: p._id,
                  nombre: p.nombre,
                  precio: p.precio,
                  imagen: p.imagen,
                  categoria: p.categoria,
                  cantidad: nueva,
                  stock: p.stock,
                },
              ],
        }))
        return 'ok'
      },

      actualizarCantidad: (id, cantidad) =>
        set((state) => ({
          items: state.items.map((i) => (i.productoId === id ? { ...i, cantidad: limitar(cantidad, i.stock) } : i)),
        })),

      quitar: (id) => {
        const item = get().items.find((i) => i.productoId === id)
        set((state) => ({ items: state.items.filter((i) => i.productoId !== id) }))
        return item
      },

      restaurar: (item) =>
        set((state) =>
          state.items.some((i) => i.productoId === item.productoId) ? state : { items: [...state.items, item] },
        ),

      // Ajusta precio, stock y cantidades a lo que dice el servicio. Un producto
      // eliminado queda con stock 0 para que la fila se muestre como agotada.
      sincronizarStock: (productos) =>
        set((state) => ({
          items: state.items.map((i) => {
            const p = productos.find((x) => x._id === i.productoId)
            if (!p) return { ...i, stock: 0 }
            return {
              ...i,
              nombre: p.nombre,
              precio: p.precio,
              imagen: p.imagen,
              categoria: p.categoria,
              stock: p.stock,
              cantidad: p.stock > 0 ? Math.min(i.cantidad, p.stock) : i.cantidad,
            }
          }),
        })),

      vaciar: () => set({ items: [] }),
    }),
    { name: 'nodo-carrito', partialize: (state) => ({ items: state.items }) },
  ),
)

// Selectores derivados: los totales nunca se guardan. Los agotados no cuentan.
export const useCantidadTotal = () =>
  useCart((s) => s.items.reduce((suma, i) => suma + (i.stock > 0 ? i.cantidad : 0), 0))

export const useTotalCarrito = () =>
  useCart((s) => s.items.reduce((suma, i) => suma + (i.stock > 0 ? i.precio * i.cantidad : 0), 0))

export const useCantidadEnCarrito = (id: string) =>
  useCart((s) => s.items.find((i) => i.productoId === id)?.cantidad ?? 0)

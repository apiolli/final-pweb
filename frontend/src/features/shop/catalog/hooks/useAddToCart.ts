import { useNavigate } from 'react-router'
import { toast } from 'sonner'

import type { Producto } from '@/types/types'
import { useCart } from '@/stores/cart.store'

// Agrega al carrito respetando el stock y avisa con un toast.
export const useAddToCart = () => {
  const agregar = useCart((s) => s.agregar)
  const navigate = useNavigate()

  return (producto: Producto, cantidad = 1) => {
    const resultado = agregar(producto, cantidad)
    if (resultado === 'sin-stock') {
      toast.warning('No hay más unidades disponibles')
      return false
    }
    toast.success(`${producto.nombre} agregado al carrito`, {
      action: { label: 'Ver carrito', onClick: () => navigate('/carrito') },
    })
    return true
  }
}

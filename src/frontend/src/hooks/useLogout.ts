import { useNavigate } from 'react-router'
import { toast } from 'sonner'

import { useSession } from '@/stores/session.store'

// Cierra la sesión, vuelve al catálogo y avisa. El carrito se conserva.
export const useLogout = () => {
  const cerrarSesion = useSession((s) => s.cerrarSesion)
  const navigate = useNavigate()

  return () => {
    cerrarSesion()
    navigate('/')
    toast('Sesión cerrada')
  }
}

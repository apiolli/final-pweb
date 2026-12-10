import { useNavigate } from 'react-router'
import { toast } from 'sonner'

import { useSession } from '@/stores/session.store'

// Cierra la sesión, vuelve al catálogo y avisa. El carrito se conserva.
export const useLogout = () => {
  const cerrarSesion = useSession((s) => s.cerrarSesion)
  const navigate = useNavigate()

  // Primero se sale de la página: si se cierra la sesión antes, el guard de una
  // ruta protegida redirigiría al login.
  return async () => {
    await navigate('/')
    cerrarSesion()
    toast('Sesión cerrada')
  }
}

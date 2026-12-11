import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { Sesion, Usuario } from '@/types/types'
import { onUnauthorized } from '@/api/nodo-api'
import { queryClient } from '@/lib/query-client'
import { clearToken, setToken } from '@/lib/token'

interface AuthState {
  sesion: Sesion | null
  iniciarSesion: (s: Sesion) => void
  cerrarSesion: () => void
}

export const useSession = create<AuthState>()(
  persist(
    (set) => ({
      sesion: null,
      iniciarSesion: (sesion) => {
        setToken(sesion.token)
        set({ sesion })
      },
      // No vacía el carrito: el invitado lo conserva al salir.
      cerrarSesion: () => {
        clearToken()
        queryClient.clear()
        set({ sesion: null })
      },
    }),
    {
      name: 'nodo-sesion',
      partialize: (state) => ({ sesion: state.sesion }),
      // Mantiene el token en sincronía con la sesión guardada.
      onRehydrateStorage: () => (state) => {
        if (state?.sesion) setToken(state.sesion.token)
        else clearToken()
      },
    },
  ),
)

// El backend real avisa con 401 cuando el token expira.
onUnauthorized(() => useSession.getState().cerrarSesion())

export const isAdmin = (usuario: Pick<Usuario, 'rol'> | null | undefined) => usuario?.rol === 'admin'
export const isCliente = (usuario: Pick<Usuario, 'rol'> | null | undefined) => usuario?.rol === 'cliente'

export const useUsuario = () => useSession((s) => s.sesion?.usuario ?? null)

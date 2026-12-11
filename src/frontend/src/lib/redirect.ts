import type { Usuario } from '@/types/types'

// Solo se aceptan rutas internas: empiezan con "/" y no con "//".
export const safeRedirect = (destino: string | null | undefined) =>
  destino && destino.startsWith('/') && !destino.startsWith('//') ? destino : null

export const loginPath = (destino?: string) =>
  destino && safeRedirect(destino)
    ? `/auth/login?redirect=${encodeURIComponent(destino)}`
    : '/auth/login'

// Destino por defecto tras iniciar sesión según el rol.
export const homeFor = (usuario: Pick<Usuario, 'rol'>) =>
  usuario.rol === 'admin' ? '/admin' : '/'

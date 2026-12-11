import { Navigate, Outlet, useLocation } from 'react-router'

import { ForbiddenPage } from '@/features/errors/ErrorPages'
import { loginPath } from '@/lib/redirect'
import { isAdmin, isCliente, useUsuario } from '@/stores/session.store'

import AppLayout from './AppLayout'

interface ProtectedRouteProps {
  // Solo para Administradores (si no, 403).
  requireAdmin?: boolean
  // Solo para clientes: el admin no compra (si no, 403).
  requireCliente?: boolean
}

export default function ProtectedRoute({ requireAdmin = false, requireCliente = false }: ProtectedRouteProps) {
  const usuario = useUsuario()
  const { pathname, search } = useLocation()

  if (!usuario) return <Navigate to={loginPath(pathname + search)} replace />

  const permitido = (!requireAdmin || isAdmin(usuario)) && (!requireCliente || isCliente(usuario))
  if (!permitido) {
    // El panel no usa AppLayout, así que el 403 se envuelve para mostrar el header.
    return requireAdmin ? (
      <AppLayout>
        <ForbiddenPage />
      </AppLayout>
    ) : (
      <ForbiddenPage />
    )
  }

  return <Outlet />
}

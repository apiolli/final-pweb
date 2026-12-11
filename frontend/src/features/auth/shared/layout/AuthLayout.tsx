import { Navigate, Outlet, useSearchParams } from 'react-router'

import { homeFor, safeRedirect } from '@/lib/redirect'
import Logo from '@/features/shop/header/Logo'
import { useUsuario } from '@/stores/session.store'

import BrandPanel from './components/BrandPanel'

// Solo para invitados: con sesión se va al ?redirect válido o al inicio del rol.
export default function AuthLayout() {
  const usuario = useUsuario()
  const [params] = useSearchParams()

  if (usuario) return <Navigate to={safeRedirect(params.get('redirect')) ?? homeFor(usuario)} replace />

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <BrandPanel />
      <main id="contenido" className="flex flex-col items-center justify-center px-4 py-10 sm:px-6">
        <div className="flex w-full max-w-sm flex-col gap-8">
          <Logo className="lg:hidden" />
          <Outlet />
        </div>
      </main>
    </div>
  )
}

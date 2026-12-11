import type { ReactNode } from 'react'
import { Outlet } from 'react-router'

import Footer from '@/features/shop/catalog/components/Footer'
import SiteHeader from '@/features/shop/header/SiteHeader'

// Header + main + footer de la tienda. Acepta children para envolver una
// pantalla suelta (p. ej. el 403 del panel, que vive fuera de este layout).
export default function AppLayout({ children }: { children?: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#contenido"
        className="sr-only z-50 rounded-lg bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Saltar al contenido
      </a>
      <SiteHeader />
      <main id="contenido" tabIndex={-1} className="flex-1 outline-none">
        {children ?? <Outlet />}
      </main>
      <Footer />
    </div>
  )
}

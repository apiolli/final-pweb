import { useLocation } from 'react-router'

import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'
import { useScrolled } from '@/hooks/useScrolled'
import { isAdmin, useUsuario } from '@/stores/session.store'

import CartButton from './CartButton'
import HeaderSearch from './HeaderSearch'
import Logo from './Logo'
import MobileHeader from './MobileHeader'
import NavLinks from './NavLinks'
import ThemeToggle from './ThemeToggle'
import UserMenu from './UserMenu'

export default function SiteHeader() {
  const usuario = useUsuario()
  const { pathname } = useLocation()
  const desktop = useMediaQuery('(min-width: 768px)')
  const scrolled = useScrolled()
  // El catálogo ya tiene su buscador principal.
  const mostrarBuscador = pathname !== '/'

  return (
    <header
      className={cn(
        'sticky top-0 z-40 h-16 border-b bg-background/80 backdrop-blur transition-shadow duration-200',
        scrolled && 'shadow-xs',
      )}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Logo showSubtitle />
        <div className="ml-auto flex items-center gap-2">
          {desktop ? (
            <>
              {mostrarBuscador && <HeaderSearch />}
              <nav aria-label="Principal">
                <NavLinks />
              </nav>
              {!isAdmin(usuario) && <CartButton />}
              {usuario ? <UserMenu /> : <ThemeToggle />}
            </>
          ) : (
            <>
              {!isAdmin(usuario) && <CartButton />}
              {usuario && <UserMenu />}
              <MobileHeader />
            </>
          )}
        </div>
      </div>
    </header>
  )
}

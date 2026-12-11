import { NavLink } from 'react-router'
import { Store } from 'lucide-react'

import { useUsuario } from '@/stores/session.store'
import Logo from '@/features/shop/header/Logo'
import UserMenu from '@/features/shop/header/UserMenu'
import { cn } from '@/lib/utils'

import { ADMIN_NAV } from '../nav'

const linkClass =
  'relative flex h-10 items-center gap-3 rounded-lg px-3 text-sm text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring'

// Contenido de la barra lateral: se usa fija en desktop y dentro de un Sheet en móvil.
export default function AdminSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const usuario = useUsuario()

  return (
    // En desarrollo los botones de devtools ocupan la esquina inferior izquierda.
    <div className={cn('flex h-full flex-col gap-6 p-4', import.meta.env.DEV && 'pb-16')}>
      <Logo to="/admin" className="px-2 pt-1" />
      <nav aria-label="Panel de administración" className="flex flex-1 flex-col gap-1">
        <p className="px-3 pb-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">Gestión</p>
        {ADMIN_NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                linkClass,
                isActive &&
                  'bg-accent font-medium text-accent-foreground before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-full before:bg-primary hover:bg-accent hover:text-accent-foreground',
              )
            }
          >
            <Icon className="size-4" strokeWidth={1.75} aria-hidden />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="flex flex-col gap-2 border-t pt-4">
        <NavLink to="/" onClick={onNavigate} className={linkClass}>
          <Store className="size-4" strokeWidth={1.75} aria-hidden />
          Ver tienda
        </NavLink>
        <div className="flex items-center gap-3 px-1">
          <UserMenu align="start" side="top" />
          <div className="flex min-w-0 flex-col text-sm">
            <span className="truncate font-medium">{usuario?.nombre}</span>
            <span className="truncate text-xs text-muted-foreground">{usuario?.email}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

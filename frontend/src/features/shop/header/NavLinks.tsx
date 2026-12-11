import { Link, NavLink } from 'react-router'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useUsuario } from '@/stores/session.store'

import { SHOP_NAV } from './nav'

interface NavLinksProps {
  // En el Sheet móvil los enlaces van en columna y ocupan todo el ancho.
  vertical?: boolean
  onNavigate?: () => void
}

export default function NavLinks({ vertical = false, onNavigate }: NavLinksProps) {
  const usuario = useUsuario()

  if (!usuario) {
    return (
      <div className={cn('flex gap-2', vertical && 'flex-col')}>
        <Link
          to="/auth/login"
          onClick={onNavigate}
          className={cn(buttonVariants({ variant: 'ghost' }), vertical && 'justify-start')}
        >
          Ingresar
        </Link>
        <Link to="/auth/registro" onClick={onNavigate} className={buttonVariants({ variant: 'default' })}>
          Crear cuenta
        </Link>
      </div>
    )
  }

  return (
    <ul className={cn('flex gap-1', vertical && 'flex-col')}>
      {SHOP_NAV[usuario.rol].map(({ to, label, icon: Icon }) => (
        <li key={to}>
          <NavLink
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                buttonVariants({ variant: 'ghost' }),
                'w-full',
                vertical && 'justify-start',
                isActive && 'bg-accent text-accent-foreground hover:bg-accent',
              )
            }
          >
            <Icon strokeWidth={1.75} aria-hidden />
            {label}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

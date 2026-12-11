import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { MapPinOff, ShieldX, type LucideIcon } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'

interface StatusScreenProps {
  code: string
  icon: LucideIcon
  title: string
  description?: string
  action: ReactNode
  children?: ReactNode
}

// Pantalla centrada con número grande, ícono, título y una acción.
export function StatusScreen({ code, icon: Icon, title, description, action, children }: StatusScreenProps) {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-16 text-center md:py-24">
      <Icon className="size-10 text-muted-foreground" strokeWidth={1.5} aria-hidden />
      <p className="font-display text-[8rem] leading-none font-bold text-muted select-none" aria-hidden>
        {code}
      </p>
      <h1 className="-mt-4 font-display text-3xl font-bold tracking-tight text-balance">{title}</h1>
      {description && <p className="mt-3 text-muted-foreground">{description}</p>}
      <div className="mt-8">{action}</div>
      {children}
    </section>
  )
}

export function NotFoundPage() {
  return (
    <StatusScreen
      code="404"
      icon={MapPinOff}
      title="Esta página no existe"
      description="Puede que el enlace esté mal escrito o que la página se haya movido."
      action={
        <Link to="/" className={buttonVariants({ size: 'lg' })}>
          Ir al catálogo
        </Link>
      }
    />
  )
}

export function ForbiddenPage() {
  return (
    <StatusScreen
      code="403"
      icon={ShieldX}
      title="No tienes permiso para ver esta página"
      description="Tu cuenta no tiene acceso a esta sección."
      action={
        <Link to="/" className={buttonVariants({ size: 'lg' })}>
          Volver al inicio
        </Link>
      }
    />
  )
}

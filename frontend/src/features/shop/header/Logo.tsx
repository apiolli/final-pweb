import { Link } from 'react-router'
import { Store } from 'lucide-react'

import { BRAND } from '@/lib/brand'
import { cn } from '@/lib/utils'

interface LogoProps {
  to?: string
  // En el panel de marca el logo va sobre bg-primary.
  inverted?: boolean
  showSubtitle?: boolean
  className?: string
}

export default function Logo({ to = '/', inverted = false, showSubtitle = false, className }: LogoProps) {
  return (
    <Link
      to={to}
      className={cn(
        'inline-flex items-center gap-2 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className,
      )}
      aria-label={`${BRAND.nombre}, ir al catálogo`}
    >
      <span
        className={cn(
          'flex size-6 items-center justify-center rounded-md',
          inverted ? 'bg-primary-foreground' : 'bg-primary',
        )}
      >
        <Store
          className={cn('size-4', inverted ? 'text-primary' : 'text-primary-foreground')}
          strokeWidth={1.75}
          aria-hidden
        />
      </span>
      <span className="font-display text-xl leading-none font-bold">{BRAND.nombre}</span>
      {showSubtitle && (
        <span className={cn('hidden text-sm sm:inline', inverted ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
          {BRAND.subtitulo}
        </span>
      )}
    </Link>
  )
}

import { Store } from 'lucide-react'

import { Spinner } from '@/components/ui/spinner'
import { BRAND } from '@/lib/brand'

// Pantalla completa para el Suspense de las páginas lazy.
export default function Splash() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-5 bg-background" role="status">
      <div className="flex items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary">
          <Store className="size-5 text-primary-foreground" strokeWidth={1.75} aria-hidden />
        </span>
        <span className="font-display text-2xl font-bold">{BRAND.nombre}</span>
      </div>
      <Spinner className="size-5 text-muted-foreground" />
      <span className="sr-only">Cargando…</span>
    </div>
  )
}

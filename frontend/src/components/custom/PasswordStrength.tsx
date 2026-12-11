import { passwordStrength } from '@/lib/password'
import { cn } from '@/lib/utils'

const COLOR = ['bg-border', 'bg-destructive', 'bg-highlight', 'bg-success'] as const

// Barra de fortaleza de 3 segmentos (débil / media / fuerte).
export default function PasswordStrength({ password }: { password: string }) {
  const { nivel, etiqueta, ayuda } = passwordStrength(password)

  return (
    <div className="flex flex-col gap-1.5" aria-live="polite">
      <div className="grid grid-cols-3 gap-1.5" aria-hidden>
        {[1, 2, 3].map((segmento) => (
          <span
            key={segmento}
            className={cn('h-1.5 rounded-full transition-colors duration-200', segmento <= nivel ? COLOR[nivel] : 'bg-border')}
          />
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        {etiqueta && <span className="font-medium text-foreground">{etiqueta}. </span>}
        {ayuda}
      </p>
    </div>
  )
}

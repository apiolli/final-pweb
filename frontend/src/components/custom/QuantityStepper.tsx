import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface QuantityStepperProps {
  value: number
  max: number
  onChange: (value: number) => void
  productName: string
  disabled?: boolean
  className?: string
}

export default function QuantityStepper({
  value,
  max,
  onChange,
  productName,
  disabled = false,
  className,
}: QuantityStepperProps) {
  // Texto mientras se escribe; se valida al perder el foco.
  const [borrador, setBorrador] = useState<string | null>(null)
  const tope = Math.max(1, max)

  const confirmar = () => {
    if (borrador === null) return
    const numero = Number.parseInt(borrador, 10)
    const valido = Number.isNaN(numero) ? value : Math.min(Math.max(1, numero), tope)
    setBorrador(null)
    if (valido !== value) onChange(valido)
  }

  return (
    <div
      className={cn('inline-flex items-center rounded-lg border bg-card', className)}
      role="group"
      aria-label={`Cantidad de ${productName}`}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="rounded-r-none"
        aria-label={`Disminuir cantidad de ${productName}`}
        disabled={disabled || value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <Minus strokeWidth={1.75} aria-hidden />
      </Button>
      <input
        type="text"
        inputMode="numeric"
        aria-label={`Cantidad de ${productName}`}
        className="h-10 w-10 bg-transparent text-center text-sm font-medium tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
        value={borrador ?? String(value)}
        disabled={disabled}
        onChange={(e) => setBorrador(e.target.value.replace(/\D/g, ''))}
        onBlur={confirmar}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.currentTarget.blur()
        }}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="rounded-l-none"
        aria-label={`Aumentar cantidad de ${productName}`}
        disabled={disabled || value >= tope}
        onClick={() => onChange(value + 1)}
      >
        <Plus strokeWidth={1.75} aria-hidden />
      </Button>
    </div>
  )
}

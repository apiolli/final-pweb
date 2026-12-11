import { useState } from 'react'
import { ImageOff } from 'lucide-react'

import { cn } from '@/lib/utils'

interface ProductImageProps {
  src: string
  alt: string
  // Nombre de View Transition para que la foto "vuele" entre catálogo y detalle.
  transitionName?: string
  // Miniatura: menos padding y esquinas más pequeñas.
  compact?: boolean
  dimmed?: boolean
  className?: string
  imageClassName?: string
}

export default function ProductImage({
  src,
  alt,
  transitionName,
  compact = false,
  dimmed = false,
  className,
  imageClassName,
}: ProductImageProps) {
  // Recuerda qué src falló: si cambia la imagen, se vuelve a intentar.
  const [fallida, setFallida] = useState<string | null>(null)
  const fallo = !src || fallida === src

  return (
    <div
      className={cn(
        'relative aspect-square overflow-hidden bg-muted',
        compact ? 'rounded-md' : 'rounded-lg',
        className,
      )}
      style={transitionName ? { viewTransitionName: transitionName } : undefined}
    >
      {fallo ? (
        <div className="flex size-full items-center justify-center text-muted-foreground">
          <ImageOff className={compact ? 'size-5' : 'size-10'} strokeWidth={1.5} aria-hidden />
          <span className="sr-only">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFallida(src)}
          className={cn(
            'size-full object-contain',
            compact ? 'p-1.5' : 'p-6',
            dimmed && 'opacity-60 grayscale',
            imageClassName,
          )}
        />
      )}
    </div>
  )
}

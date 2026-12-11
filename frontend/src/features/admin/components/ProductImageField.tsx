import { useState } from 'react'
import { ImageOff, Link2 } from 'lucide-react'

import ProductImage from '@/components/custom/ProductImage'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'

interface ProductImageFieldProps {
  value: string
  onChange: (value: string) => void
  error?: string
  id: string
}

const esUrl = (valor: string) => /^https?:\/\//i.test(valor)

// Foto del producto por URL pública (opción B del enunciado): el backend
// solo guarda URLs HTTP o HTTPS, no archivos subidos.
export default function ProductImageField({ value, onChange, error, id }: ProductImageFieldProps) {
  // Recuerda qué URL no cargó: si cambia, se vuelve a intentar.
  const [urlFallida, setUrlFallida] = useState<string | null>(null)
  const ayudaId = `${id}-ayuda`

  return (
    <div className="flex flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>
          <Link2 strokeWidth={1.75} aria-hidden />
        </InputGroupAddon>
        <InputGroupInput
          id={id}
          type="url"
          inputMode="url"
          placeholder="https://…"
          aria-invalid={Boolean(error)}
          aria-describedby={ayudaId}
          value={value}
          onChange={(e) => onChange(e.target.value.trim())}
        />
      </InputGroup>

      {error ? (
        <p id={ayudaId} className="text-sm text-destructive">
          {error}
        </p>
      ) : (
        <p id={ayudaId} className="text-sm text-muted-foreground">
          Pega el enlace público de la imagen (http:// o https://).
        </p>
      )}

      {esUrl(value) &&
        (urlFallida === value ? (
          <p className="flex items-center gap-2 rounded-lg bg-muted p-3 text-sm text-muted-foreground">
            <ImageOff className="size-4 shrink-0" strokeWidth={1.75} aria-hidden />
            No pudimos cargar la imagen de esa URL. Revisa el enlace.
          </p>
        ) : (
          <div>
            <ProductImage src={value} alt="Vista previa de la foto" className="max-h-64 rounded-xl border" />
            {/* Imagen invisible solo para detectar si la URL carga. */}
            <img src={value} alt="" hidden onError={() => setUrlFallida(value)} />
          </div>
        ))}
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { ImageOff, ImageUp, Link2 } from 'lucide-react'

import ProductImage from '@/components/custom/ProductImage'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { formatBytes } from '@/lib/format'
import { IMAGEN_TIPOS, validarArchivoImagen } from '@/lib/schemas'
import { cn } from '@/lib/utils'

interface ProductImageFieldProps {
  value: string
  onChange: (value: string) => void
  error?: string
  id: string
}

interface ArchivoElegido {
  nombre: string
  peso: number
  previa: string
}

const leerComoDataUrl = (archivo: File) =>
  new Promise<string>((resolve, reject) => {
    const lector = new FileReader()
    lector.onload = () => resolve(String(lector.result))
    lector.onerror = () => reject(lector.error)
    lector.readAsDataURL(archivo)
  })

// Foto del producto: subir archivo (opción A) o usar una URL (opción B).
export default function ProductImageField({ value, onChange, error, id }: ProductImageFieldProps) {
  const esUrl = /^https?:\/\//.test(value)
  const [modo, setModo] = useState<'archivo' | 'url'>(esUrl ? 'url' : 'archivo')
  const [archivo, setArchivo] = useState<ArchivoElegido | null>(null)
  const [arrastrando, setArrastrando] = useState(false)
  const [errorArchivo, setErrorArchivo] = useState<string | null>(null)
  const [urlFallida, setUrlFallida] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Libera la URL temporal de la vista previa al cambiarla o al desmontar.
  useEffect(() => {
    const previa = archivo?.previa
    return () => {
      if (previa) URL.revokeObjectURL(previa)
    }
  }, [archivo])

  const elegir = async (file: File | undefined) => {
    if (!file) return
    const problema = validarArchivoImagen(file)
    if (problema) {
      setErrorArchivo(problema)
      return
    }
    setErrorArchivo(null)
    setArchivo({ nombre: file.name, peso: file.size, previa: URL.createObjectURL(file) })
    // En el mock el archivo se guarda como data URL.
    onChange(await leerComoDataUrl(file))
  }

  const quitar = () => {
    setArchivo(null)
    onChange('')
    if (inputRef.current) inputRef.current.value = ''
  }

  const mensaje = errorArchivo ?? error
  const previaActual = archivo?.previa ?? (!esUrl && value ? value : null)

  return (
    <Tabs value={modo} onValueChange={(v) => setModo(v as 'archivo' | 'url')} className="gap-3">
      <TabsList className="w-full">
        <TabsTrigger value="archivo">
          <ImageUp strokeWidth={1.75} aria-hidden />
          Subir archivo
        </TabsTrigger>
        <TabsTrigger value="url">
          <Link2 strokeWidth={1.75} aria-hidden />
          Usar URL
        </TabsTrigger>
      </TabsList>

      <TabsContent value="archivo" className="flex flex-col gap-3">
        <input
          ref={inputRef}
          id={modo === 'archivo' ? id : undefined}
          type="file"
          accept={IMAGEN_TIPOS.join(',')}
          hidden
          onChange={(e) => elegir(e.target.files?.[0])}
        />
        {previaActual ? (
          <div className="flex flex-col gap-3">
            <ProductImage src={previaActual} alt="Vista previa de la foto" className="max-h-64 rounded-xl border" />
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="min-w-0 truncate text-muted-foreground">
                {archivo ? `${archivo.nombre} · ${formatBytes(archivo.peso)}` : 'Foto actual'}
              </span>
              <div className="flex shrink-0 gap-2">
                <Button type="button" variant="outline" size="sm" onClick={() => inputRef.current?.click()}>
                  Cambiar
                </Button>
                <Button type="button" variant="ghost" size="sm" onClick={quitar}>
                  Quitar
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault()
              setArrastrando(true)
            }}
            onDragLeave={() => setArrastrando(false)}
            aria-label="Elegir foto del producto: arrastra una imagen o haz clic. PNG, JPG o WEBP, hasta 2 MB"
            onDrop={(e) => {
              e.preventDefault()
              setArrastrando(false)
              elegir(e.dataTransfer.files?.[0])
            }}
            aria-invalid={Boolean(mensaje)}
            className={cn(
              'flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 text-center transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
              arrastrando ? 'border-primary bg-accent' : 'border-input hover:bg-muted/60',
              mensaje && 'border-destructive',
            )}
          >
            <ImageUp className="size-8 text-muted-foreground" strokeWidth={1.5} aria-hidden />
            <span className="font-medium">Arrastra una imagen</span>
            <span className="text-sm text-muted-foreground">o haz clic para elegir</span>
            <span className="text-xs text-muted-foreground">PNG, JPG o WEBP · 2 MB</span>
          </button>
        )}
      </TabsContent>

      <TabsContent value="url" className="flex flex-col gap-3">
        <Input
          id={modo === 'url' ? id : undefined}
          type="url"
          inputMode="url"
          placeholder="https://…"
          aria-label="URL de la foto"
          aria-invalid={Boolean(mensaje)}
          value={esUrl ? value : ''}
          onChange={(e) => onChange(e.target.value.trim())}
        />
        {esUrl &&
          (urlFallida === value ? (
            <p className="flex items-center gap-2 rounded-lg bg-muted p-3 text-sm text-muted-foreground">
              <ImageOff className="size-4 shrink-0" strokeWidth={1.75} aria-hidden />
              No pudimos cargar la imagen de esa URL. Revisa el enlace.
            </p>
          ) : (
            <div className="relative">
              <ProductImage src={value} alt="Vista previa de la foto" className="max-h-64 rounded-xl border" />
              {/* Imagen invisible solo para detectar si la URL carga. */}
              <img src={value} alt="" hidden onError={() => setUrlFallida(value)} />
            </div>
          ))}
      </TabsContent>

      {mensaje && <p className="text-sm text-destructive">{mensaje}</p>}
    </Tabs>
  )
}

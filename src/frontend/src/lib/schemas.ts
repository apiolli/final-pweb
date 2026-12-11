import { z } from 'zod'

export const loginSchema = z.object({
  email: z.email('Ingresa un email válido'),
  password: z.string().min(1, 'Ingresa tu contraseña'),
})
export type LoginValues = z.infer<typeof loginSchema>

export const registroSchema = z
  .object({
    nombre: z.string().trim().min(2, 'Mínimo 2 caracteres').max(60, 'Máximo 60 caracteres'),
    email: z.email('Ingresa un email válido'),
    password: z.string().min(6, 'Mínimo 6 caracteres'),
    confirmar: z.string(),
  })
  .refine((d) => d.password === d.confirmar, {
    path: ['confirmar'],
    message: 'Las contraseñas no coinciden',
  })
export type RegistroValues = z.infer<typeof registroSchema>

// Un campo numérico vacío es un error, no un 0.
const vacioComoIndefinido = (v: unknown) => (typeof v === 'string' && v.trim() === '' ? undefined : v)

export const productoSchema = z.object({
  nombre: z.string().trim().min(3, 'Mínimo 3 caracteres').max(80, 'Máximo 80 caracteres'),
  descripcion: z
    .string()
    .trim()
    .min(10, 'Describe el producto (mínimo 10 caracteres)')
    .max(600, 'Máximo 600 caracteres'),
  categoria: z.string().trim().min(1, 'Elige o escribe una categoría'),
  precio: z.preprocess(
    vacioComoIndefinido,
    z.coerce.number({ error: 'Ingresa un número' }).positive('El precio debe ser mayor que 0'),
  ),
  stock: z.preprocess(
    vacioComoIndefinido,
    z.coerce.number({ error: 'Ingresa un número' }).int('Debe ser un número entero').min(0, 'No puede ser negativo'),
  ),
  imagen: z.string().min(1, 'Agrega una foto del producto'),
})
export type ProductoFormInput = z.input<typeof productoSchema>
export type ProductoValues = z.output<typeof productoSchema>

// Validación del archivo subido antes de convertirlo en data URL.
export const IMAGEN_TIPOS = ['image/png', 'image/jpeg', 'image/webp']
export const IMAGEN_MAX_BYTES = 2 * 1024 * 1024

export const validarArchivoImagen = (archivo: File): string | null => {
  if (!IMAGEN_TIPOS.includes(archivo.type)) return 'Formato no permitido'
  if (archivo.size > IMAGEN_MAX_BYTES) return 'La imagen supera 2 MB'
  return null
}

import { isAxiosError } from 'axios'

// Forma de los errores del backend: { status, mensaje }.
// status 0 significa que no hubo respuesta (servidor caído o sin red).
export class ApiError extends Error {
  status: number

  constructor(status: number, mensaje: string) {
    super(mensaje)
    this.name = 'ApiError'
    this.status = status
  }
}

export const MENSAJE_GENERICO = 'No pudimos completar la acción. Intenta de nuevo.'
export const MENSAJE_SIN_CONEXION = 'No pudimos conectar con el servidor. Revisa tu conexión e intenta de nuevo.'

export const isApiError = (error: unknown): error is ApiError => error instanceof ApiError

// Convierte cualquier error en un mensaje listo para mostrar en la UI.
export const toApiError = (error: unknown): ApiError => {
  if (isApiError(error)) return error
  if (isAxiosError<{ mensaje?: string }>(error)) {
    if (!error.response) return new ApiError(0, MENSAJE_SIN_CONEXION)
    return new ApiError(error.response.status, error.response.data?.mensaje ?? MENSAJE_GENERICO)
  }
  return new ApiError(0, MENSAJE_GENERICO)
}

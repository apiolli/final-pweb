import { ApiError } from '../errors'

// URLs con ?mockError=1 que ya hicieron fallar una llamada.
const fallosConsumidos = new Set<string>()

// Latencia simulada de 350–750 ms para que se vean los estados de carga.
export const delay = async () => {
  const ms = 350 + Math.random() * 400
  await new Promise((resolve) => setTimeout(resolve, ms))

  // Solo en desarrollo: ?mockError=1 hace fallar la siguiente llamada.
  if (import.meta.env.DEV) {
    const href = window.location.href
    const params = new URLSearchParams(window.location.search)
    if (params.get('mockError') === '1' && !fallosConsumidos.has(href)) {
      fallosConsumidos.add(href)
      throw new ApiError(500, 'Error simulado por ?mockError=1')
    }
  }
}

const precioFormatter = new Intl.NumberFormat('es-BO', {
  style: 'currency',
  currency: 'BOB',
})

const fechaFormatter = new Intl.DateTimeFormat('es-BO', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

const fechaCortaFormatter = new Intl.DateTimeFormat('es-BO', {
  dateStyle: 'medium',
})

const fechaCompactaFormatter = new Intl.DateTimeFormat('es-BO', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

export const formatPrice = (valor: number) => precioFormatter.format(valor)

export const formatDate = (iso: string) => fechaFormatter.format(new Date(iso))

// Para tablas: "9 dic, 18:40".
export const formatCompactDate = (iso: string) => fechaCompactaFormatter.format(new Date(iso))

export const formatShortDate = (iso: string) =>
  fechaCortaFormatter.format(new Date(iso))

// Iniciales para el avatar: "Ana Pérez" → "AP".
export const initials = (nombre: string) =>
  nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase() ?? '')
    .join('')

// Número visible del pedido: últimos 6 caracteres del _id en mayúsculas.
export const orderNumber = (id: string) => id.slice(-6).toUpperCase()

// Peso de archivo legible: 1532 → "1,5 KB".
export const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toLocaleString('es-BO', { maximumFractionDigits: 1 })} KB`
  return `${(kb / 1024).toLocaleString('es-BO', { maximumFractionDigits: 1 })} MB`
}

// Normaliza para buscar sin distinguir mayúsculas ni tildes.
export const normalize = (texto: string) =>
  texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()

// "almacenamiento" → "Almacenamiento".
export const capitalize = (texto: string) =>
  texto.charAt(0).toUpperCase() + texto.slice(1)

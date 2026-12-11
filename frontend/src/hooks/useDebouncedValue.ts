import { useEffect, useState } from 'react'

// Devuelve el valor solo cuando deja de cambiar durante `ms` milisegundos.
export const useDebouncedValue = <T>(value: T, ms = 300) => {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), ms)
    return () => clearTimeout(id)
  }, [value, ms])

  return debounced
}

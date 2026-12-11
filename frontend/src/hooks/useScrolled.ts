import { useSyncExternalStore } from 'react'

// true cuando la página se desplazó más de `offset` píxeles.
export const useScrolled = (offset = 4) =>
  useSyncExternalStore(
    (onChange) => {
      window.addEventListener('scroll', onChange, { passive: true })
      return () => window.removeEventListener('scroll', onChange)
    },
    () => window.scrollY > offset,
    () => false,
  )

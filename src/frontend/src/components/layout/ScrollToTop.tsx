import { useEffect } from 'react'
import { useLocation } from 'react-router'

// Al cambiar de página vuelve arriba; los cambios de filtros (?buscar=) no.
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

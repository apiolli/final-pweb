import { lazy } from 'react'

// Cada página se carga bajo demanda; el fallback vive en Nodo.tsx.
export const CatalogPage = lazy(() => import('@/features/shop/catalog/CatalogPage'))

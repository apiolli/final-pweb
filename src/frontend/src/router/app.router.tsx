import { createBrowserRouter, Outlet } from 'react-router'

import AppLayout from '@/components/layout/AppLayout'
import ScrollToTop from '@/components/layout/ScrollToTop'
import { ForbiddenPage, NotFoundPage } from '@/features/errors/ErrorPages'
import RouteError from '@/features/errors/RouteError'

import { CartPage, CatalogPage, ProductPage } from './pages'

export const router = createBrowserRouter([
  {
    element: (
      <>
        <ScrollToTop />
        <Outlet />
      </>
    ),
    errorElement: <RouteError />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { index: true, element: <CatalogPage /> },
          { path: 'productos/:id', element: <ProductPage /> },
          { path: 'carrito', element: <CartPage /> },
          { path: '403', element: <ForbiddenPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])

import { createBrowserRouter, Navigate, Outlet } from 'react-router'

import AppLayout from '@/components/layout/AppLayout'
import ProtectedRoute from '@/components/layout/ProtectedRoute'
import ScrollToTop from '@/components/layout/ScrollToTop'
import { ForbiddenPage, NotFoundPage } from '@/features/errors/ErrorPages'
import RouteError from '@/features/errors/RouteError'
import AuthLayout from '@/features/auth/shared/layout/AuthLayout'

import { AdminPage, CartPage, CatalogPage, LoginPage, OrdersPage, ProductPage, RegisterPage } from './pages'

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
        path: '/auth',
        element: <AuthLayout />,
        children: [
          { index: true, element: <Navigate to="/auth/login" replace /> },
          { path: 'login', element: <LoginPage /> },
          { path: 'registro', element: <RegisterPage /> },
        ],
      },
      {
        element: <AppLayout />,
        children: [
          { index: true, element: <CatalogPage /> },
          { path: 'productos/:id', element: <ProductPage /> },
          { path: 'carrito', element: <CartPage /> },
          {
            element: <ProtectedRoute requireCliente />,
            children: [{ path: 'mis-pedidos', element: <OrdersPage /> }],
          },
          { path: '403', element: <ForbiddenPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
      {
        element: <ProtectedRoute requireAdmin />,
        children: [{ path: 'admin/*', element: <AdminPage /> }],
      },
    ],
  },
])

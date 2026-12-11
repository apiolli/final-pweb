import { lazy } from 'react'

// Cada página se carga bajo demanda; el fallback vive en Nodo.tsx.
export const CatalogPage = lazy(() => import('@/features/shop/catalog/CatalogPage'))
export const ProductPage = lazy(() => import('@/features/shop/product/ProductPage'))
export const CartPage = lazy(() => import('@/features/shop/cart/CartPage'))
export const LoginPage = lazy(() => import('@/features/auth/login/LoginPage'))
export const RegisterPage = lazy(() => import('@/features/auth/register/RegisterPage'))
export const OrdersPage = lazy(() => import('@/features/orders/OrdersPage'))
export const AdminPage = lazy(() => import('@/features/admin/AdminPage'))

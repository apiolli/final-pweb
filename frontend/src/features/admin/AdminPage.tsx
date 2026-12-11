import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { Menu } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { NotFoundPage } from '@/features/errors/ErrorPages'
import Logo from '@/features/shop/header/Logo'

import AdminSidebar from './components/AdminSidebar'
import OrdersSection from './sections/OrdersSection'
import ProductFormSection from './sections/ProductFormSection'
import ProductsSection from './sections/ProductsSection'

// Consola del administrador: layout propio, sin header ni footer de la tienda.
export default function AdminPage() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15rem_1fr]">
      <a
        href="#contenido"
        className="sr-only z-50 rounded-lg bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Saltar al contenido
      </a>
      <aside className="sticky top-0 hidden h-dvh w-60 border-r bg-card lg:block">
        <AdminSidebar />
      </aside>

      <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur lg:hidden">
        <Sheet open={menuAbierto} onOpenChange={setMenuAbierto}>
          <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Abrir menú del panel" />}>
            <Menu className="size-5" strokeWidth={1.75} aria-hidden />
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0" showCloseButton={false}>
            <SheetTitle className="sr-only">Menú del panel</SheetTitle>
            <SheetDescription className="sr-only">Secciones de administración</SheetDescription>
            <AdminSidebar onNavigate={() => setMenuAbierto(false)} />
          </SheetContent>
        </Sheet>
        <Logo to="/admin" />
        <span className="text-sm text-muted-foreground">Panel</span>
      </header>

      <main id="contenido" tabIndex={-1} className="min-w-0 outline-none">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <Routes>
            <Route index element={<Navigate to="productos" replace />} />
            <Route path="productos" element={<ProductsSection />} />
            <Route path="productos/nuevo" element={<ProductFormSection />} />
            <Route path="productos/:id/editar" element={<ProductFormSection />} />
            <Route path="pedidos" element={<OrdersSection />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

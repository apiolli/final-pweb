import { useState } from 'react'
import { Menu } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { BRAND } from '@/lib/brand'
import { useUsuario } from '@/stores/session.store'

import HeaderSearch from './HeaderSearch'
import NavLinks from './NavLinks'
import ThemeToggle from './ThemeToggle'

// Menú lateral para pantallas < 768 px.
export default function MobileHeader() {
  const [open, setOpen] = useState(false)
  const usuario = useUsuario()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="ghost" size="icon" aria-label="Abrir menú" />}>
        <Menu className="size-5" strokeWidth={1.75} aria-hidden />
      </SheetTrigger>
      <SheetContent side="right" className="w-72">
        <SheetHeader>
          <SheetTitle className="font-display text-xl">{BRAND.nombre}</SheetTitle>
          <SheetDescription>{usuario ? `Hola, ${usuario.nombre}` : BRAND.subtitulo}</SheetDescription>
        </SheetHeader>
        <nav aria-label="Menú móvil" className="flex flex-col gap-4 px-4">
          <div onSubmit={() => setOpen(false)}>
            <HeaderSearch />
          </div>
          <Separator />
          <NavLinks vertical onNavigate={() => setOpen(false)} />
          {!usuario && (
            <>
              <Separator />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                Tema
                <ThemeToggle />
              </div>
            </>
          )}
        </nav>
      </SheetContent>
    </Sheet>
  )
}

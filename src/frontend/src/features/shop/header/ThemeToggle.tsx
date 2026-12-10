import { Monitor, Moon, Sun } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { temaEfectivo, useTheme, type Tema } from '@/stores/theme.store'

export const TEMAS: { value: Tema; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Claro', icon: Sun },
  { value: 'dark', label: 'Oscuro', icon: Moon },
  { value: 'system', label: 'Sistema', icon: Monitor },
]

// Opciones de tema reutilizadas en el menú de usuario.
export function ThemeRadioItems() {
  const tema = useTheme((s) => s.tema)
  const setTema = useTheme((s) => s.setTema)

  return (
    <DropdownMenuRadioGroup value={tema} onValueChange={(value) => setTema(value as Tema)}>
      {TEMAS.map(({ value, label, icon: Icon }) => (
        <DropdownMenuRadioItem key={value} value={value}>
          <Icon strokeWidth={1.75} aria-hidden />
          {label}
        </DropdownMenuRadioItem>
      ))}
    </DropdownMenuRadioGroup>
  )
}

// Botón de tema para quien no tiene menú de usuario (invitados).
export default function ThemeToggle() {
  const tema = useTheme((s) => s.tema)
  const Icon = temaEfectivo(tema) === 'dark' ? Moon : Sun

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label="Cambiar tema" />}>
        <Icon className="size-5" strokeWidth={1.75} aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Tema</DropdownMenuLabel>
          <ThemeRadioItems />
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

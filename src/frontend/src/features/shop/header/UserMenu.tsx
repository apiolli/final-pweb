import { LogOut, RotateCcw, User } from 'lucide-react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useLogout } from '@/hooks/useLogout'
import { initials } from '@/lib/format'
import { ROL_LABEL } from '@/lib/labels'
import { useUsuario } from '@/stores/session.store'

import { useResetData } from './hooks/useResetData'
import { ThemeRadioItems } from './ThemeToggle'

interface UserMenuProps {
  align?: 'start' | 'end'
  side?: 'top' | 'bottom'
}

export default function UserMenu({ align = 'end', side = 'bottom' }: UserMenuProps) {
  const usuario = useUsuario()
  const logout = useLogout()
  const reset = useResetData()

  if (!usuario) return null

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" className="rounded-full" aria-label={`Menú de ${usuario.nombre}`} />}
      >
        <Avatar>
          <AvatarFallback className="bg-accent font-medium text-accent-foreground">{initials(usuario.nombre)}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} side={side} className="w-64">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-start gap-2.5 py-2 font-normal text-foreground">
            <User className="mt-0.5 size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} aria-hidden />
            <span className="flex min-w-0 flex-col">
              <span className="truncate font-medium">{usuario.nombre}</span>
              <span className="truncate text-xs text-muted-foreground">{usuario.email}</span>
              <span className="mt-1 text-xs font-medium text-primary">{ROL_LABEL[usuario.rol]}</span>
            </span>
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuLabel>Tema</DropdownMenuLabel>
          <ThemeRadioItems />
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        {import.meta.env.DEV && (
          <DropdownMenuItem onClick={() => reset.mutate()} disabled={reset.isPending} className="text-muted-foreground">
            <RotateCcw strokeWidth={1.75} aria-hidden />
            Restablecer datos de prueba
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onClick={logout}>
          <LogOut strokeWidth={1.75} aria-hidden />
          Cerrar sesión
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

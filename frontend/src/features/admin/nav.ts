import { Boxes, ClipboardList, type LucideIcon } from 'lucide-react'

export interface AdminNavItem {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
}

// Enlaces de la sección "Gestión" de la consola.
export const ADMIN_NAV: AdminNavItem[] = [
  { to: '/admin/productos', label: 'Productos', icon: Boxes },
  { to: '/admin/pedidos', label: 'Pedidos', icon: ClipboardList },
]

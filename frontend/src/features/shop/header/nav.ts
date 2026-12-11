import { LayoutDashboard, Package, type LucideIcon } from 'lucide-react'

import type { Rol } from '@/types/types'

export interface ShopNavItem {
  to: string
  label: string
  icon: LucideIcon
}

// Enlaces del header según el rol. El cliente nunca ve el panel.
export const SHOP_NAV: Record<Rol, ShopNavItem[]> = {
  cliente: [{ to: '/mis-pedidos', label: 'Mis pedidos', icon: Package }],
  admin: [{ to: '/admin', label: 'Panel', icon: LayoutDashboard }],
}

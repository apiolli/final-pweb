import { Link } from 'react-router'
import { Pencil } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'

// El admin no compra: en lugar del bloque de compra ve un acceso a editar.
export default function AdminNotice({ id }: { id: string }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-muted p-5">
      <p className="font-medium">Vista de administrador</p>
      <p className="text-sm text-muted-foreground">Así ven este producto los clientes. Desde el panel puedes cambiar sus datos y su stock.</p>
      <Link to={`/admin/productos/${id}/editar`} className={buttonVariants({ variant: 'outline', className: 'w-fit' })}>
        <Pencil strokeWidth={1.75} aria-hidden />
        Editar producto
      </Link>
    </div>
  )
}

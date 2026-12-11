import { Link } from 'react-router'

import { BRAND } from '@/lib/brand'
import { isCliente, useUsuario } from '@/stores/session.store'

export default function Footer() {
  const usuario = useUsuario()
  const anio = new Date().getFullYear()

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>
          <span className="font-display font-semibold text-foreground">{BRAND.nombre}</span> · {BRAND.subtitulo} · {anio}
        </p>
        <nav aria-label="Pie de página">
          <ul className="flex gap-4">
            <li>
              <Link to="/" className="rounded-sm hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                Catálogo
              </Link>
            </li>
            {isCliente(usuario) && (
              <li>
                <Link to="/mis-pedidos" className="rounded-sm hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                  Mis pedidos
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </footer>
  )
}

import type { ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'

interface TextLinkProps {
  to: string
  children: ReactNode
  // Conserva ?redirect= al cambiar entre login y registro.
  keepRedirect?: boolean
}

export default function TextLink({ to, children, keepRedirect = true }: TextLinkProps) {
  const [params] = useSearchParams()
  const redirect = params.get('redirect')
  const destino = keepRedirect && redirect ? `${to}?redirect=${encodeURIComponent(redirect)}` : to

  return (
    <Link
      to={destino}
      className="rounded-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      {children}
    </Link>
  )
}

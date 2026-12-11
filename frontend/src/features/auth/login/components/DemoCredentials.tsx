import { Button } from '@/components/ui/button'

interface DemoCredentialsProps {
  onUse: (credenciales: { email: string; password: string }) => void
}

// Solo en desarrollo: atajos para probar con los usuarios que crea el seed del backend.
export default function DemoCredentials({ onUse }: DemoCredentialsProps) {
  if (!import.meta.env.DEV) return null

  return (
    <section aria-label="Credenciales de prueba" className="flex flex-col gap-3 rounded-xl bg-muted p-4 text-sm">
      <p className="font-medium">Credenciales de prueba</p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-muted-foreground">
        <dt>Admin</dt>
        <dd className="truncate">admin@tienda.com · admin123</dd>
        <dt>Cliente</dt>
        <dd className="truncate">cliente@tienda.com · cliente123</dd>
      </dl>
      <div className="flex gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => onUse({ email: 'admin@tienda.com', password: 'admin123' })}>
          Usar admin
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onUse({ email: 'cliente@tienda.com', password: 'cliente123' })}
        >
          Usar cliente
        </Button>
      </div>
    </section>
  )
}

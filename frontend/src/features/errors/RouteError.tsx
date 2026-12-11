import { isRouteErrorResponse, useRouteError } from 'react-router'
import { RotateCw, TriangleAlert } from 'lucide-react'

import { Button } from '@/components/ui/button'

import { StatusScreen } from './ErrorPages'

const describir = (error: unknown) => {
  if (isRouteErrorResponse(error)) return `${error.status} ${error.statusText}`
  if (error instanceof Error) return `${error.message}\n\n${error.stack ?? ''}`
  return String(error)
}

// errorElement de la ruta raíz: algo falló al renderizar.
export default function RouteError() {
  const error = useRouteError()

  return (
    <main id="contenido" className="min-h-dvh bg-background">
      <StatusScreen
        code="Ups"
        icon={TriangleAlert}
        title="Algo salió mal"
        description="Ocurrió un error inesperado. Recarga la página para intentarlo de nuevo."
        action={
          <Button size="lg" onClick={() => window.location.reload()}>
            <RotateCw strokeWidth={1.75} aria-hidden />
            Recargar
          </Button>
        }
      >
        {import.meta.env.DEV && (
          <details className="mt-8 w-full text-left">
            <summary className="cursor-pointer text-sm text-muted-foreground">Detalle del error</summary>
            <pre className="mt-2 max-h-72 overflow-auto rounded-lg bg-muted p-4 text-xs whitespace-pre-wrap">
              {describir(error)}
            </pre>
          </details>
        )}
      </StatusScreen>
    </main>
  )
}

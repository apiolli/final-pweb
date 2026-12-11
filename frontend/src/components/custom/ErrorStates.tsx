import { RotateCw, TriangleAlert } from 'lucide-react'

import { toApiError } from '@/api/errors'
import { Button } from '@/components/ui/button'

import EmptyState from './EmptyState'

interface ErrorStateProps {
  error?: unknown
  onRetry?: () => void
  title?: string
  className?: string
}

export function ErrorState({ error, onRetry, title = 'No pudimos cargar la información', className }: ErrorStateProps) {
  return (
    <EmptyState
      icon={TriangleAlert}
      title={title}
      description={error ? toApiError(error).message : 'Revisa tu conexión e intenta de nuevo.'}
      iconClassName="bg-destructive/10 text-destructive"
      className={className}
      action={
        onRetry && (
          <Button variant="outline" onClick={onRetry}>
            <RotateCw strokeWidth={1.75} aria-hidden />
            Reintentar
          </Button>
        )
      }
    />
  )
}

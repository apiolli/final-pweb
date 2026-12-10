import { useId, type ReactNode } from 'react'
import { CircleAlert } from 'lucide-react'

import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { cn } from '@/lib/utils'

export interface ControlProps {
  id: string
  'aria-invalid': boolean
  'aria-describedby'?: string
}

interface FormFieldProps {
  label: ReactNode
  error?: string
  description?: ReactNode
  optional?: boolean
  // Recibe id y atributos aria para conectar el control con su label y su error.
  children: (control: ControlProps) => ReactNode
  className?: string
}

// Label + control + ayuda/error. El error reemplaza al texto de ayuda.
export default function FormField({ label, error, description, optional, children, className }: FormFieldProps) {
  const id = useId()
  const ayudaId = `${id}-ayuda`
  const tieneAyuda = Boolean(error || description)

  return (
    <Field data-invalid={Boolean(error)} className={cn('gap-1.5', className)}>
      <FieldLabel htmlFor={id} className="text-foreground">
        {label}
        {optional && <span className="font-normal text-muted-foreground">(opcional)</span>}
      </FieldLabel>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': tieneAyuda ? ayudaId : undefined })}
      {error ? (
        <p id={ayudaId} className="flex items-start gap-1.5 text-sm text-destructive">
          <CircleAlert className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} aria-hidden />
          <span>{error}</span>
        </p>
      ) : (
        description && <FieldDescription id={ayudaId}>{description}</FieldDescription>
      )}
    </Field>
  )
}

import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  title: ReactNode
  eyebrow?: string
  description?: ReactNode
  actions?: ReactNode
  // h1 para el título de la página, h2 para secciones internas.
  as?: 'h1' | 'h2'
  className?: string
}

export default function SectionHeading({ title, eyebrow, description, actions, as: Tag = 'h1', className }: SectionHeadingProps) {
  return (
    <div className={cn('flex flex-col gap-4 md:flex-row md:items-end md:justify-between', className)}>
      <div className="flex min-w-0 flex-col gap-1.5">
        {eyebrow && (
          <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">{eyebrow}</p>
        )}
        <Tag className={cn('font-display font-bold tracking-tight', Tag === 'h1' ? 'text-3xl' : 'text-xl font-semibold')}>
          {title}
        </Tag>
        {description && <p className="text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description?: ReactNode
  action?: ReactNode
  className?: string
  iconClassName?: string
}

export default function EmptyState({ icon: Icon, title, description, action, className, iconClassName }: EmptyStateProps) {
  return (
    <Empty className={cn('py-14 md:py-20', className)}>
      <EmptyHeader>
        <EmptyMedia className={cn('size-20 rounded-full bg-muted text-muted-foreground', iconClassName)}>
          <Icon className="size-9" strokeWidth={1.5} aria-hidden />
        </EmptyMedia>
        <EmptyTitle className="font-display text-xl font-semibold">{title}</EmptyTitle>
        {description && <EmptyDescription className="text-base">{description}</EmptyDescription>}
      </EmptyHeader>
      {action && <EmptyContent>{action}</EmptyContent>}
    </Empty>
  )
}

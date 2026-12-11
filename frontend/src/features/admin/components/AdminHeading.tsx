import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'

import SectionHeading from '@/components/custom/SectionHeading'
import { buttonVariants } from '@/components/ui/button'

interface AdminHeadingProps {
  title: string
  description?: ReactNode
  actions?: ReactNode
  // Enlace "volver" opcional encima del título.
  back?: { to: string; label: string }
}

export default function AdminHeading({ title, description, actions, back }: AdminHeadingProps) {
  return (
    <div className="flex flex-col gap-2">
      {back && (
        <Link to={back.to} className={buttonVariants({ variant: 'ghost', size: 'sm', className: '-ml-2.5 w-fit text-muted-foreground' })}>
          <ArrowLeft strokeWidth={1.75} aria-hidden />
          {back.label}
        </Link>
      )}
      <SectionHeading title={title} description={description} actions={actions} />
    </div>
  )
}

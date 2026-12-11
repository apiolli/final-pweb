import { formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'

const SIZES = {
  sm: 'text-sm',
  md: 'text-lg',
  lg: 'text-3xl',
} as const

interface PriceTagProps {
  value: number
  size?: keyof typeof SIZES
  className?: string
}

export default function PriceTag({ value, size = 'md', className }: PriceTagProps) {
  return (
    <span className={cn('font-display font-semibold tabular-nums', SIZES[size], className)}>
      {formatPrice(value)}
    </span>
  )
}

import { cn, STATUS_COLORS } from '@/utils/helpers'

type StatusKey = keyof typeof STATUS_COLORS

interface BadgeProps {
  status: StatusKey
  label: string
  className?: string
}

export function Badge({ status, label, className }: BadgeProps) {
  const colors = STATUS_COLORS[status]
  return (
    <span className={cn('badge', colors.bg, colors.text, className)}>
      {label}
    </span>
  )
}

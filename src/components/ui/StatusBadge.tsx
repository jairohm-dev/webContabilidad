import { CheckCircle2, Clock3, CircleDashed } from 'lucide-react'
import type { TopicStatus } from '../../data/courseData'

type StatusBadgeProps = {
  status: TopicStatus
}

const statusConfig = {
  completed: {
    label: 'Completado',
    icon: CheckCircle2,
    className: 'status-completed',
  },
  'in-progress': {
    label: 'En progreso',
    icon: Clock3,
    className: 'status-in-progress',
  },
  pending: {
    label: 'Pendiente',
    icon: CircleDashed,
    className: 'status-pending',
  },
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${config.className}`}
    >
      <Icon className="h-3.5 w-3.5" />
      {config.label}
    </span>
  )
}

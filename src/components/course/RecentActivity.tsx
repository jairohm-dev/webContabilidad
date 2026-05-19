import { CheckCircle2, Clock3, PlayCircle } from 'lucide-react'
import type { CourseActivity } from '../../hooks/useCourseProgress'

type RecentActivityProps = {
  activity: CourseActivity[]
}

const actionMeta = {
  started: {
    label: 'Tema iniciado',
    icon: PlayCircle,
  },
  advanced: {
    label: 'Avance guardado',
    icon: Clock3,
  },
  completed: {
    label: 'Tema completado',
    icon: CheckCircle2,
  },
}

export function RecentActivity({ activity }: RecentActivityProps) {
  return (
    <section className="space-y-4">
      <div>
        <p className="eyebrow">Actividad reciente</p>
        <h2 className="section-title mt-2">
          Señales de una plataforma ya conectada
        </h2>
      </div>

      <div className="soft-card rounded-[28px] p-5">
        {activity.length > 0 ? (
          <div className="space-y-3">
            {activity.map((item) => {
              const meta = actionMeta[item.action]
              const Icon = meta.icon

              return (
                <article
                  key={item.id}
                  className="flex items-start gap-3 rounded-2xl bg-[var(--surface-muted)] p-4"
                >
                  <div className="mt-0.5 rounded-2xl bg-[var(--accent-soft)] p-2 text-[var(--accent-strong)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{meta.label}</p>
                    <p className="mt-1 text-sm">{item.title}</p>
                    <p className="muted-copy mt-1 text-xs">
                      {new Intl.DateTimeFormat('es-PE', {
                        hour: '2-digit',
                        minute: '2-digit',
                      }).format(new Date(item.timestamp))}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="rounded-2xl bg-[var(--surface-muted)] p-5">
            <p className="font-semibold">Todavía no hay actividad nueva</p>
            <p className="muted-copy mt-2 text-sm leading-6">
              Inicia un tema o guarda avance para ver aquí el registro que en
              producción vendría del backend.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

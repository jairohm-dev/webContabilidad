import { BookOpenCheck, Clock3, Layers3 } from 'lucide-react'
import type { CourseTopic, CourseUnit } from '../../data/courseData'
import { ProgressBar } from '../ui/ProgressBar'
import { StatusBadge } from '../ui/StatusBadge'

type TopicDetailPanelProps = {
  topic: CourseTopic
  unit?: CourseUnit
  scrollable?: boolean
  onOpenTopic?: (topicId: string) => void
}

export function TopicDetailPanel({
  topic,
  unit,
  scrollable = false,
  onOpenTopic,
}: TopicDetailPanelProps) {
  return (
    <aside
      className={`glass-panel rounded-[30px] p-5 ${
        scrollable
          ? 'contained-scroll xl:h-full xl:overflow-y-auto'
          : 'xl:sticky xl:top-6'
      }`}
    >
      <p className="eyebrow">Detalle seleccionado</p>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-strong)]">
          {topic.code}
        </span>
        <StatusBadge status={topic.status} />
      </div>

      <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em]">
        {topic.title}
      </h2>
      <p className="muted-copy mt-3 text-sm leading-6">{topic.description}</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
        <DetailStat
          icon={Clock3}
          label="Duración"
          value={topic.duration}
        />
        <DetailStat
          icon={Layers3}
          label="Subtemas"
          value={String(topic.bullets.length)}
        />
        <DetailStat
          icon={BookOpenCheck}
          label="Unidad"
          value={unit?.code ?? '—'}
        />
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="muted-copy">Avance actual</span>
          <span className="font-semibold">{topic.progress}%</span>
        </div>
        <ProgressBar value={topic.progress} compact />
      </div>

      <div className="mt-6">
        <p className="text-sm font-semibold">Contenido cubierto</p>
        {topic.bullets.length > 0 ? (
          <ul className="mt-3 space-y-3">
            {topic.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex gap-3 text-sm leading-6 text-[var(--text-secondary)]"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-alt)]" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted-copy mt-3 text-sm leading-6">
            Este tema funciona como una estación de decisión breve dentro de la ruta.
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onOpenTopic?.(topic.id)}
        className="focus-ring mt-6 w-full rounded-full bg-[var(--text-primary)] px-4 py-3 text-sm font-semibold text-[var(--bg)] transition hover:-translate-y-0.5"
      >
        {topic.progress > 0 ? 'Abrir tema' : 'Iniciar tema'}
      </button>
    </aside>
  )
}

type DetailStatProps = {
  icon: typeof Clock3
  label: string
  value: string
}

function DetailStat({ icon: Icon, label, value }: DetailStatProps) {
  return (
    <div className="rounded-2xl bg-[var(--surface-muted)] p-3">
      <Icon className="h-4 w-4 text-[var(--accent-strong)]" />
      <p className="muted-copy mt-3 text-xs">{label}</p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  )
}

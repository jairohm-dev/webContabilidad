import { BarChart3, CheckCircle2, Clock3, CircleDashed } from 'lucide-react'
import type { Course, CourseUnit } from '../../data/courseData'

type CourseSummaryProps = {
  course: Course
  statusCount: {
    completed: number
    'in-progress': number
    pending: number
  }
  onSelectUnit: (unitId: string) => void
}

export function CourseSummary({
  course,
  statusCount,
  onSelectUnit,
}: CourseSummaryProps) {
  return (
    <section className="space-y-4">
      <div>
        <p className="eyebrow">Resumen del curso</p>
        <h2 className="section-title mt-2">
          Un tablero claro para entender el recorrido completo
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_320px]">
        <div className="soft-card rounded-[28px] p-5">
          <div className="grid gap-4 md:grid-cols-3">
            <StatCard
              icon={CheckCircle2}
              label="Completados"
              value={statusCount.completed}
              tone="success"
            />
            <StatCard
              icon={Clock3}
              label="En progreso"
              value={statusCount['in-progress']}
              tone="warning"
            />
            <StatCard
              icon={CircleDashed}
              label="Pendientes"
              value={statusCount.pending}
              tone="pending"
            />
          </div>
        </div>

        <div className="soft-card rounded-[28px] p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-[var(--accent-soft)] p-3 text-[var(--accent-strong)]">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold">Lectura ejecutiva</p>
              <p className="muted-copy mt-1 text-sm leading-6">
                El estudiante ve qué domina, qué está desarrollando y qué viene
                después sin perder el contexto del curso.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {course.units.map((unit) => (
          <UnitPreviewCard
            key={unit.id}
            unit={unit}
            onSelectUnit={onSelectUnit}
          />
        ))}
      </div>
    </section>
  )
}

type StatCardProps = {
  icon: typeof CheckCircle2
  label: string
  value: number
  tone: 'success' | 'warning' | 'pending'
}

function StatCard({ icon: Icon, label, value, tone }: StatCardProps) {
  const toneClass = {
    success: 'text-emerald-500',
    warning: 'text-amber-500',
    pending: 'text-slate-400',
  }[tone]

  return (
    <div className="rounded-2xl bg-[var(--surface-muted)] p-4">
      <Icon className={`h-5 w-5 ${toneClass}`} />
      <p className="mt-5 text-2xl font-bold">{value}</p>
      <p className="muted-copy mt-1 text-sm">{label}</p>
    </div>
  )
}

type UnitPreviewCardProps = {
  unit: CourseUnit
  onSelectUnit: (unitId: string) => void
}

function UnitPreviewCard({ unit, onSelectUnit }: UnitPreviewCardProps) {
  const completed = unit.topics.filter((topic) => topic.status === 'completed').length

  return (
    <button
      type="button"
      onClick={() => onSelectUnit(unit.id)}
      className="soft-card focus-ring group rounded-[28px] p-5 text-left transition hover:-translate-y-1"
    >
      <div className={`h-1.5 w-16 rounded-full bg-gradient-to-r ${unit.accent}`} />
      <p className="muted-copy mt-5 text-sm">{unit.code}</p>
      <h3 className="mt-2 text-lg font-semibold tracking-[-0.03em]">
        {unit.title}
      </h3>
      <p className="muted-copy mt-3 text-sm leading-6">{unit.description}</p>
      <div className="mt-5 flex items-center justify-between text-sm">
        <span className="muted-copy">
          {unit.topics.length} temas · {completed} completados
        </span>
        <span className="font-semibold text-[var(--accent-strong)] transition group-hover:translate-x-1">
          Ver unidad
        </span>
      </div>
    </button>
  )
}

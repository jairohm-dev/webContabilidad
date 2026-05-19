import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Clock3,
  PlayCircle,
  Save,
} from 'lucide-react'
import {
  LessonCheckpoints,
  LessonNotes,
  LessonResources,
  LessonTranscript,
} from '../components/course/LessonWidgets'
import { LessonVideoPlayer } from '../components/course/LessonVideoPlayer'
import type { CourseTopic, CourseUnit } from '../data/courseData'
import type { SyncStatus } from '../hooks/useCourseProgress'
import { ProgressBar } from '../components/ui/ProgressBar'
import { StatusBadge } from '../components/ui/StatusBadge'

type TopicPageProps = {
  topic: CourseTopic
  unit?: CourseUnit
  nextTopic?: CourseTopic
  syncStatus: SyncStatus
  onBack: () => void
  onStart: (topicId: string) => void
  onAdvance: (topicId: string) => void
  onComplete: (topicId: string) => void
  onOpenNext: (topicId: string) => void
}

export function TopicPage({
  topic,
  unit,
  nextTopic,
  syncStatus,
  onBack,
  onStart,
  onAdvance,
  onComplete,
  onOpenNext,
}: TopicPageProps) {
  const isSaving = syncStatus === 'saving'
  const isCompleted = topic.progress >= 100
  const hasStarted = topic.progress > 0

  return (
    <>
      <button
        type="button"
        onClick={onBack}
        className="focus-ring inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver
      </button>

      <section className="glass-panel rounded-[30px] p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-strong)]">
            {topic.code}
          </span>
          <StatusBadge status={topic.status} />
          {unit ? (
            <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1 text-xs font-semibold">
              {unit.code}
            </span>
          ) : null}
        </div>

        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_280px]">
          <div>
            <h1 className="text-2xl font-semibold tracking-[-0.04em] sm:text-4xl">
              {topic.title}
            </h1>
            <p className="muted-copy mt-4 max-w-3xl leading-7">
              {topic.description}
            </p>
          </div>

          <div className="rounded-[26px] bg-[var(--surface-muted)] p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="muted-copy">Avance actual</span>
              <span className="font-semibold">{topic.progress}%</span>
            </div>
            <div className="mt-3">
              <ProgressBar value={topic.progress} />
            </div>
            <p className="muted-copy mt-4 text-sm">
              {isSaving
                ? 'Sincronizando con el servidor...'
                : isCompleted
                  ? 'Tema listo para repasar o continuar.'
                  : 'El avance se guarda como si viniera del backend.'}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {!hasStarted ? (
            <ActionButton
              disabled={isSaving}
              icon={PlayCircle}
              label="Iniciar tema"
              onClick={() => onStart(topic.id)}
            />
          ) : null}

          {hasStarted && !isCompleted ? (
            <>
              <ActionButton
                disabled={isSaving}
                icon={Save}
                label="Guardar avance +20%"
                onClick={() => onAdvance(topic.id)}
              />
              <ActionButton
                disabled={isSaving}
                icon={CheckCircle2}
                label="Marcar como completado"
                onClick={() => onComplete(topic.id)}
                variant="secondary"
              />
            </>
          ) : null}

          {isCompleted && nextTopic ? (
            <ActionButton
              disabled={isSaving}
              icon={ArrowRight}
              label="Ir al siguiente tema"
              onClick={() => onOpenNext(nextTopic.id)}
            />
          ) : null}
        </div>
      </section>

      <LessonVideoPlayer key={topic.id} topic={topic} />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section className="soft-card rounded-[30px] p-5">
          <p className="eyebrow">Contenido del tema</p>
          <h2 className="section-title mt-2">Bloques de aprendizaje</h2>

          <div className="mt-5 space-y-3">
            {(topic.bullets.length > 0
              ? topic.bullets
              : ['Caso breve', 'Lectura guiada', 'Aplicación práctica']
            ).map((bullet, index) => (
              <article
                key={`${bullet}-${index}`}
                className="rounded-[24px] bg-[var(--surface-muted)] p-4"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent-strong)]">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{bullet}</p>
                    <p className="muted-copy mt-2 text-sm leading-6">
                      Este bloque puede conectarse luego con video, lectura,
                      ejercicios o evaluación desde backend.
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="space-y-5">
          <aside className="glass-panel rounded-[30px] p-5">
            <p className="eyebrow">Ficha rápida</p>
            <div className="mt-5 space-y-3">
              <QuickStat
                icon={Clock3}
                label="Duración"
                value={topic.duration}
              />
              <QuickStat
                icon={BookOpenCheck}
                label="Subtemas"
                value={String(topic.bullets.length)}
              />
              <QuickStat
                icon={CheckCircle2}
                label="Estado"
                value={
                  topic.status === 'completed'
                    ? 'Completado'
                    : topic.status === 'in-progress'
                      ? 'En progreso'
                      : 'Pendiente'
                }
              />
            </div>
          </aside>

          <LessonResources topic={topic} />
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <LessonTranscript topic={topic} />
        <div className="space-y-5">
          <LessonCheckpoints topic={topic} />
          <LessonNotes topic={topic} />
        </div>
      </div>
    </>
  )
}

type ActionButtonProps = {
  icon: typeof PlayCircle
  label: string
  disabled?: boolean
  variant?: 'primary' | 'secondary'
  onClick: () => void
}

function ActionButton({
  icon: Icon,
  label,
  disabled,
  variant = 'primary',
  onClick,
}: ActionButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-65 ${
        variant === 'primary'
          ? 'bg-[var(--text-primary)] text-[var(--bg)]'
          : 'border border-[var(--border)] bg-[var(--surface-strong)]'
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  )
}

type QuickStatProps = {
  icon: typeof Clock3
  label: string
  value: string
}

function QuickStat({ icon: Icon, label, value }: QuickStatProps) {
  return (
    <div className="rounded-[24px] bg-[var(--surface-muted)] p-4">
      <Icon className="h-4 w-4 text-[var(--accent-strong)]" />
      <p className="muted-copy mt-4 text-xs">{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  )
}

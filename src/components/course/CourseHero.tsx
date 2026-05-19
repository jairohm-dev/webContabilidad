import { ArrowRight, Clock3, Layers3, Sparkles } from 'lucide-react'
import type { Course } from '../../data/courseData'
import { ProgressBar } from '../ui/ProgressBar'

type CourseHeroProps = {
  course: Course
  courseProgress: number
  totalTopics: number
  completedTopics: number
  onContinue?: () => void
  onExploreMap?: () => void
}

export function CourseHero({
  course,
  courseProgress,
  totalTopics,
  completedTopics,
  onContinue,
  onExploreMap,
}: CourseHeroProps) {
  return (
    <section className="glass-panel subtle-grid overflow-hidden rounded-[26px] p-4 sm:rounded-[32px] sm:p-7">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-end">
        <div>
          <span className="eyebrow inline-flex items-center gap-2 rounded-full bg-[var(--surface-muted)] px-3 py-2">
            <Sparkles className="h-3.5 w-3.5" />
            {course.subtitle}
          </span>

          <h1 className="mt-5 max-w-3xl text-2xl font-bold tracking-[-0.05em] text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            {course.title}
          </h1>

          <p className="muted-copy mt-4 max-w-2xl text-sm leading-7 sm:text-base">
            {course.summary}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={onContinue}
              className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--bg)] transition hover:-translate-y-0.5 sm:w-auto"
            >
              Continuar aprendizaje
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onExploreMap}
              className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 sm:w-auto"
            >
              Explorar mapa
            </button>
          </div>
        </div>

        <div className="rounded-[28px] bg-[var(--surface-strong)] p-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="muted-copy text-sm">Progreso del curso</p>
              <p className="mt-1 text-4xl font-bold tracking-[-0.05em]">
                {courseProgress}%
              </p>
            </div>
            <div className="rounded-2xl bg-[var(--accent-soft)] px-3 py-2 text-sm font-semibold text-[var(--accent-strong)]">
              {completedTopics}/{totalTopics}
            </div>
          </div>

          <div className="mt-4">
            <ProgressBar value={courseProgress} />
          </div>

          <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-2xl bg-[var(--surface-muted)] p-3">
              <Layers3 className="h-4 w-4 text-[var(--accent-strong)]" />
              <p className="mt-3 font-semibold">2 unidades</p>
              <p className="muted-copy mt-1 text-xs">Ruta estructurada</p>
            </div>
            <div className="rounded-2xl bg-[var(--surface-muted)] p-3">
              <Clock3 className="h-4 w-4 text-[var(--accent-alt)]" />
              <p className="mt-3 font-semibold">5 h 40 min</p>
              <p className="muted-copy mt-1 text-xs">Tiempo estimado</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

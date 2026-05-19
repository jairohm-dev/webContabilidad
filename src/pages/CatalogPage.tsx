import { ArrowRight, BookOpen, LoaderCircle, Sparkles } from 'lucide-react'
import type { Course, CourseTopic } from '../data/courseData'
import { ProgressBar } from '../components/ui/ProgressBar'

type CatalogPageProps = {
  course: Course
  courseProgress: number
  completedTopics: number
  totalTopics: number
  nextTopic: CourseTopic
  loading: boolean
  onEnterCourse: () => void
}

export function CatalogPage({
  course,
  courseProgress,
  completedTopics,
  totalTopics,
  nextTopic,
  loading,
  onEnterCourse,
}: CatalogPageProps) {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1200px] items-center px-3 py-16 sm:px-6">
      <div className="w-full space-y-5">
        <section className="glass-panel subtle-grid overflow-hidden rounded-[32px] p-5 sm:p-8">
          <span className="eyebrow inline-flex items-center gap-2 rounded-full bg-[var(--surface-muted)] px-3 py-2">
            <Sparkles className="h-3.5 w-3.5" />
            Plataforma de cursos
          </span>

          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-[-0.05em] sm:text-5xl">
                Tus cursos, convertidos en recorridos vivos.
              </h1>
              <p className="muted-copy mt-4 max-w-2xl leading-7">
                Esta demo ya simula entrada al curso, progreso persistente y
                acciones que más adelante vendrían de una API real.
              </p>
            </div>

            <div className="rounded-[28px] bg-[var(--surface-strong)] p-4">
              <p className="muted-copy text-sm">Continuar desde</p>
              <p className="mt-2 font-semibold">
                {nextTopic.code} · {nextTopic.title}
              </p>
              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="muted-copy">Curso</span>
                  <span className="font-semibold">{courseProgress}%</span>
                </div>
                <ProgressBar value={courseProgress} compact />
              </div>
            </div>
          </div>
        </section>

        <section className="soft-card rounded-[32px] p-5 sm:p-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="eyebrow">Curso disponible</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
                {course.title}
              </h2>
              <p className="muted-copy mt-3 max-w-2xl leading-7">
                {course.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-sm">
                <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1.5">
                  {course.units.length} unidades
                </span>
                <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1.5">
                  {completedTopics}/{totalTopics} temas completados
                </span>
                <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1.5">
                  Datos mock persistidos
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled={loading}
              onClick={onEnterCourse}
              className="focus-ring inline-flex min-w-[190px] items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-3 text-sm font-semibold text-[var(--bg)] transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
            >
              {loading ? (
                <>
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  Abriendo curso...
                </>
              ) : (
                <>
                  <BookOpen className="h-4 w-4" />
                  Entrar al curso
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </section>
      </div>
    </main>
  )
}

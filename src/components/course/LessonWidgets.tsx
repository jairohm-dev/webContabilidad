import {
  BookText,
  ClipboardCheck,
  Download,
  FileText,
  MessageSquareText,
  NotebookPen,
} from 'lucide-react'
import type { CourseTopic } from '../../data/courseData'

type LessonWidgetProps = {
  topic: CourseTopic
}

export function LessonResources({ topic }: LessonWidgetProps) {
  const resources = [
    {
      title: `Guía del tema ${topic.code}`,
      meta: 'PDF · lectura base',
      icon: BookText,
    },
    {
      title: 'Plantilla de trabajo',
      meta: 'XLSX · práctica',
      icon: FileText,
    },
    {
      title: topic.bullets[0] ?? 'Caso aplicado',
      meta: 'Actividad guiada',
      icon: ClipboardCheck,
    },
  ]

  return (
    <section className="glass-panel rounded-[30px] p-5">
      <p className="eyebrow">Recursos conectados</p>
      <h2 className="section-title mt-2">Materiales de la lección</h2>

      <div className="mt-5 space-y-3">
        {resources.map(({ title, meta, icon: Icon }) => (
          <article
            key={title}
            className="flex items-center justify-between gap-3 rounded-[24px] bg-[var(--surface-muted)] p-4"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="muted-copy mt-1 text-xs">{meta}</p>
              </div>
            </div>
            <Download className="h-4 w-4 text-[var(--text-muted)]" />
          </article>
        ))}
      </div>
    </section>
  )
}

export function LessonNotes({ topic }: LessonWidgetProps) {
  const noteLead = topic.bullets[0] ?? topic.title
  const noteFollowUp = topic.bullets[1] ?? topic.description

  return (
    <section className="glass-panel rounded-[30px] p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Notas privadas</p>
          <h2 className="section-title mt-2">Apuntes del estudiante</h2>
        </div>
        <NotebookPen className="h-5 w-5 text-[var(--accent-strong)]" />
      </div>

      <div className="mt-5 rounded-[24px] border border-[var(--border)] bg-[var(--surface-muted)] p-4">
        <p className="text-sm leading-7 text-[var(--text-secondary)]">
          “Repasar {noteLead}. Relacionarlo con {noteFollowUp} antes de pasar
          al siguiente tema.”
        </p>
      </div>
    </section>
  )
}

export function LessonTranscript({ topic }: LessonWidgetProps) {
  return (
    <section className="soft-card rounded-[30px] p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
          <MessageSquareText className="h-4 w-4" />
        </span>
        <div>
          <p className="eyebrow">Transcripción</p>
          <h2 className="section-title mt-1">Resumen automático</h2>
        </div>
      </div>

      <div className="mt-5 space-y-3 text-sm leading-7 text-[var(--text-secondary)]">
        <p>{topic.description}</p>
        <p>
          En la sesión se revisan{' '}
          {topic.bullets.length > 0
            ? topic.bullets.join(', ')
            : 'los criterios principales del tema'}
          .
        </p>
      </div>
    </section>
  )
}

export function LessonCheckpoints({ topic }: LessonWidgetProps) {
  const checkpoints =
    topic.bullets.length > 0
      ? topic.bullets
      : [
          `Explica la idea central de ${topic.title}`,
          'Reconoce cuándo usarla en una decisión',
          'Relaciona el tema con la gestión de costos',
        ]

  return (
    <section className="glass-panel rounded-[30px] p-5">
      <p className="eyebrow">Checkpoint</p>
      <h2 className="section-title mt-2">Lo que deberías dominar</h2>

      <div className="mt-5 space-y-3">
        {checkpoints.map((checkpoint, index) => (
          <div
            key={checkpoint}
            className="flex items-start gap-3 rounded-[24px] bg-[var(--surface-muted)] p-4"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent-strong)]">
              {index + 1}
            </span>
            <p className="text-sm leading-6">{checkpoint}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

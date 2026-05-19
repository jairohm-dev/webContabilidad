import { ArrowRight, PlayCircle } from 'lucide-react'
import type { CourseTopic } from '../../data/courseData'
import { ProgressBar } from '../ui/ProgressBar'
import { StatusBadge } from '../ui/StatusBadge'

type ContinueLearningCardProps = {
  topic: CourseTopic
  onOpenTopic: (topicId: string) => void
}

export function ContinueLearningCard({
  topic,
  onOpenTopic,
}: ContinueLearningCardProps) {
  return (
    <section className="glass-panel rounded-[28px] p-5">
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow">Continuar aprendizaje</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-semibold tracking-[-0.03em]">
              {topic.code} · {topic.title}
            </h2>
            <StatusBadge status={topic.status} />
          </div>
          <p className="muted-copy mt-3 max-w-2xl text-sm leading-6">
            {topic.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenTopic(topic.id)}
          className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-[var(--text-primary)] px-4 py-3 text-sm font-semibold text-[var(--bg)] transition hover:-translate-y-0.5"
        >
          <PlayCircle className="h-4 w-4" />
          Retomar tema
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="muted-copy">Avance del tema</span>
          <span className="font-semibold">{topic.progress}%</span>
        </div>
        <ProgressBar value={topic.progress} compact />
      </div>
    </section>
  )
}

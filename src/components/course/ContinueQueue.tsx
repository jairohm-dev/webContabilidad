import { ArrowRight, BookOpen, CheckCircle2, Clock3 } from 'lucide-react'
import type { CourseTopic } from '../../data/courseData'
import { StatusBadge } from '../ui/StatusBadge'

type ContinueQueueProps = {
  topics: CourseTopic[]
  selectedTopicId: string
  onSelectTopic: (topicId: string) => void
}

export function ContinueQueue({
  topics,
  selectedTopicId,
  onSelectTopic,
}: ContinueQueueProps) {
  return (
    <section className="space-y-4">
      <div>
        <p className="eyebrow">Siguientes estaciones</p>
        <h2 className="section-title mt-2">
          Qué conviene retomar después
        </h2>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {topics.map((topic) => {
          const isSelected = topic.id === selectedTopicId

          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => onSelectTopic(topic.id)}
              className={`soft-card focus-ring rounded-[28px] p-5 text-left transition hover:-translate-y-1 ${
                isSelected ? 'ring-2 ring-pink-500/20' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent-strong)]">
                  {topic.code}
                </span>
                <StatusBadge status={topic.status} />
              </div>

              <h3 className="mt-4 text-lg font-semibold tracking-[-0.03em]">
                {topic.title}
              </h3>
              <p className="muted-copy mt-3 text-sm leading-6">
                {topic.description}
              </p>

              <div className="mt-5 flex items-center justify-between text-sm">
                <span className="muted-copy inline-flex items-center gap-2">
                  {topic.status === 'completed' ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : topic.status === 'in-progress' ? (
                    <Clock3 className="h-4 w-4" />
                  ) : (
                    <BookOpen className="h-4 w-4" />
                  )}
                  {topic.duration}
                </span>
                <ArrowRight className="h-4 w-4 text-[var(--accent-strong)]" />
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}

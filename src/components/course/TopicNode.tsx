import { motion } from 'framer-motion'
import { ArrowUpRight, Circle } from 'lucide-react'
import type { CourseTopic } from '../../data/courseData'
import { ProgressBar } from '../ui/ProgressBar'
import { StatusBadge } from '../ui/StatusBadge'

type TopicNodeProps = {
  topic: CourseTopic
  index: number
  selected: boolean
  onSelect: () => void
}

export function TopicNode({
  topic,
  index,
  selected,
  onSelect,
}: TopicNodeProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className={`focus-ring group relative w-full rounded-[22px] border p-4 text-left transition sm:rounded-[24px] ${
        selected
          ? 'border-transparent bg-[var(--surface-strong)] shadow-[var(--shadow-soft)] ring-2 ring-pink-500/25'
          : 'border-[var(--border)] bg-[var(--surface-muted)] hover:-translate-y-0.5 hover:bg-[var(--surface-strong)]'
      }`}
    >
      <span
        className={`absolute -left-[2.85rem] top-7 hidden h-4 w-4 rounded-full border-4 border-[var(--surface)] sm:block ${
          topic.status === 'completed'
            ? 'bg-emerald-400'
            : topic.status === 'in-progress'
              ? 'bg-amber-400'
              : 'bg-slate-400'
        }`}
      />

      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-strong)]">
              {topic.code}
            </span>
            <StatusBadge status={topic.status} />
          </div>
          <h4 className="mt-3 text-base font-semibold tracking-[-0.02em]">
            {topic.title}
          </h4>
          <p className="muted-copy mt-2 text-sm leading-6">{topic.description}</p>
        </div>

        <div className="flex items-center gap-2 text-sm font-medium text-[var(--accent-strong)]">
          <span>{topic.duration}</span>
          <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="muted-copy inline-flex items-center gap-1.5">
            <Circle className="h-3 w-3 fill-current" />
            Progreso del tema
          </span>
          <span className="font-semibold">{topic.progress}%</span>
        </div>
        <ProgressBar value={topic.progress} compact />
      </div>
    </motion.button>
  )
}

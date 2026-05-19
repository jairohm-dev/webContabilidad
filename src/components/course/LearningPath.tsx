import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Route } from 'lucide-react'
import { useState } from 'react'
import type { CourseUnit, CourseTopic } from '../../data/courseData'
import { TopicNode } from './TopicNode'

type LearningPathProps = {
  units: CourseUnit[]
  selectedTopicId: string
  onSelectTopic: (topic: CourseTopic) => void
}

export function LearningPath({
  units,
  selectedTopicId,
  onSelectTopic,
}: LearningPathProps) {
  const [expandedUnits, setExpandedUnits] = useState<Set<string>>(
    () => new Set(units.map((unit) => unit.id)),
  )

  const toggleUnit = (unitId: string) => {
    setExpandedUnits((current) => {
      const next = new Set(current)

      if (next.has(unitId)) {
        next.delete(unitId)
      } else {
        next.add(unitId)
      }

      return next
    })
  }

  return (
    <section className="space-y-4">
      <div>
        <p className="eyebrow">Mapa del curso</p>
        <h2 className="section-title mt-2">
          La ruta completa como un recorrido visual
        </h2>
      </div>

      <div className="space-y-4">
        {units.map((unit, unitIndex) => {
          const isExpanded = expandedUnits.has(unit.id)

          return (
            <article
              key={unit.id}
              className="soft-card relative overflow-hidden rounded-[26px] p-4 sm:rounded-[30px] sm:p-5"
            >
              <div className="absolute left-8 top-0 hidden h-full w-px bg-[var(--border)] sm:block" />

              <button
                type="button"
                onClick={() => toggleUnit(unit.id)}
                className="focus-ring relative flex w-full items-start justify-between gap-3 text-left sm:gap-4"
              >
                <div className="flex min-w-0 gap-3 sm:gap-4">
                  <div
                    className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${unit.accent} text-sm font-bold text-white shadow-lg sm:h-12 sm:w-12`}
                  >
                    {String(unitIndex + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="muted-copy text-sm">{unit.code}</span>
                      <span className="rounded-full bg-[var(--surface-muted)] px-2.5 py-1 text-xs font-medium">
                        {unit.topics.length} temas
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold tracking-[-0.03em] sm:text-lg">
                      {unit.title}
                    </h3>
                    <p className="muted-copy mt-2 max-w-2xl text-sm leading-6">
                      {unit.description}
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-[var(--surface-muted)] p-2 text-[var(--text-muted)]">
                  <ChevronDown
                    className={`h-4 w-4 transition ${isExpanded ? 'rotate-180' : ''}`}
                  />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="overflow-hidden"
                  >
                    <div className="relative mt-5 space-y-3 pl-0 sm:mt-6 sm:pl-16">
                      <div className="absolute left-6 top-0 hidden h-full w-px bg-[var(--border)] sm:block" />
                      {unit.topics.map((topic, index) => (
                        <TopicNode
                          key={topic.id}
                          topic={topic}
                          index={index}
                          selected={topic.id === selectedTopicId}
                          onSelect={() => onSelectTopic(topic)}
                        />
                      ))}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </article>
          )
        })}

        {units.length === 0 ? (
          <div className="glass-panel rounded-[28px] p-8 text-center">
            <Route className="mx-auto h-6 w-6 text-[var(--accent-strong)]" />
            <p className="mt-4 font-semibold">No hay coincidencias</p>
            <p className="muted-copy mt-2 text-sm">
              Prueba con otro término o vuelve a mostrar todas las unidades.
            </p>
          </div>
        ) : null}
      </div>
    </section>
  )
}

import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Gamepad2,
  Layers3,
} from 'lucide-react'
import { useState } from 'react'
import type {
  LearningBlock,
  PortfolioSection,
} from '../../data/portfolioData'
import { UnitVisualSummary } from './UnitVisualSummary'

type UnitShowcaseProps = {
  section: PortfolioSection
}

type LearningMode = 'theory' | 'practice' | 'playful'

const learningModes = [
  {
    id: 'theory',
    label: 'Teórica',
    verb: 'Comprender',
    icon: BookOpen,
  },
  {
    id: 'practice',
    label: 'Práctica',
    verb: 'Aplicar',
    icon: Calculator,
  },
  {
    id: 'playful',
    label: 'Lúdica',
    verb: 'Explorar',
    icon: Gamepad2,
  },
] as const

export function UnitShowcase({ section }: UnitShowcaseProps) {
  const [selectedTopicCode, setSelectedTopicCode] = useState(
    section.topics[0]?.code ?? '',
  )
  const [activeMode, setActiveMode] = useState<LearningMode>('theory')
  const selectedTopic =
    section.topics.find((topic) => topic.code === selectedTopicCode) ??
    section.topics[0]
  const activeBlock = selectedTopic?.[activeMode]
  const activeModeData = learningModes.find((mode) => mode.id === activeMode)

  const selectTopic = (topicCode: string) => {
    setSelectedTopicCode(topicCode)
    setActiveMode('theory')
  }

  return (
    <section className="space-y-6">
      <div className="unit-banner overflow-hidden rounded-[34px] p-5 sm:p-7">
        <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <p className="eyebrow">{section.kicker}</p>
            <h1 className="mt-3 max-w-4xl text-3xl font-semibold tracking-[-0.06em] sm:text-5xl">
              {section.title}
            </h1>
            <p className="muted-copy mt-4 max-w-4xl leading-8">
              {section.summary}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="atlas-pill">{section.topics.length} temas</span>
            <span className="atlas-pill">Teórica</span>
            <span className="atlas-pill">Práctica</span>
            <span className="atlas-pill">Lúdica</span>
          </div>
        </div>
      </div>

      <UnitVisualSummary
        title={section.visual.title}
        description={section.visual.description}
        items={section.visual.items}
        footer={section.visual.footer}
      />

      <div className="grid gap-5 xl:grid-cols-[300px_minmax(0,1fr)]">
        <nav className="topic-rail rounded-[32px] p-4">
          <div className="flex items-center gap-2 px-2">
            <Layers3 className="h-4 w-4 text-[var(--accent-strong)]" />
            <p className="text-sm font-semibold">Temas</p>
          </div>

          <div className="mt-4 space-y-2">
            {section.topics.map((topic, index) => {
              const isSelected = topic.code === selectedTopicCode

              return (
                <button
                  key={topic.code}
                  type="button"
                  onClick={() => selectTopic(topic.code)}
                  className={`topic-rail-item focus-ring group w-full rounded-[24px] p-4 text-left transition ${
                    isSelected ? 'topic-rail-item-active' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="topic-rail-node">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[var(--accent-strong)]">
                        {topic.code}
                      </p>
                      <h2 className="mt-2 text-sm font-semibold leading-5">
                        {topic.title}
                      </h2>
                    </div>
                    <ArrowRight
                      className={`mt-1 h-4 w-4 shrink-0 text-[var(--accent-strong)] transition ${
                        isSelected ? 'translate-x-1 opacity-100' : 'opacity-35'
                      }`}
                    />
                  </div>
                </button>
              )
            })}
          </div>
        </nav>

        {selectedTopic && activeBlock && activeModeData ? (
          <article className="studio-stage relative overflow-hidden rounded-[36px] p-5 sm:p-6">
            <span className="studio-watermark">{selectedTopic.code}</span>

            <div className="relative z-10">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="eyebrow">Tema seleccionado</p>
                  <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-[-0.06em] sm:text-4xl">
                    {selectedTopic.title}
                  </h2>
                  <p className="muted-copy mt-4 max-w-3xl leading-8">
                    {selectedTopic.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {learningModes.map(({ id, label, icon: Icon }) => {
                    const isActive = id === activeMode

                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setActiveMode(id)}
                        className={`focus-ring inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                          isActive
                            ? 'learning-mode-active'
                            : 'mode-switch-idle'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedTopic.code}-${activeMode}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: 'easeOut' }}
                  className="mt-6"
                >
                  <LearningBlockPanel
                    block={activeBlock}
                    mode={activeMode}
                    modeLabel={activeModeData.label}
                    modeVerb={activeModeData.verb}
                  />
                </motion.div>
              </AnimatePresence>

              <div className="mt-6">
                <p className="text-sm font-semibold">Subtemas</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedTopic.subtopics.map((subtopic) => (
                    <span key={subtopic} className="atlas-pill">
                      {subtopic}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ) : null}
      </div>
    </section>
  )
}

type LearningBlockPanelProps = {
  block: LearningBlock
  mode: LearningMode
  modeLabel: string
  modeVerb: string
}

function LearningBlockPanel({
  block,
  mode,
  modeLabel,
  modeVerb,
}: LearningBlockPanelProps) {
  return (
    <section className={`mode-experience mode-experience-${mode} rounded-[30px] p-5`}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold">{modeLabel}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em]">
            {block.title}
          </h3>
        </div>
        <span className="mode-verb">{modeVerb}</span>
      </div>

      <p className="mt-4 max-w-3xl leading-8">{block.description}</p>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {block.points.map((point, index) => (
          <article key={point} className="experience-fragment rounded-[22px] p-4">
            <span className="text-xs font-bold">0{index + 1}</span>
            <p className="mt-3 text-sm leading-6">{point}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

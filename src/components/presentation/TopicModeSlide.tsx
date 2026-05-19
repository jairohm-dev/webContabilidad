import { BookOpen, Calculator, Gamepad2 } from 'lucide-react'
import { useState } from 'react'
import {
  portfolioData,
  type PortfolioSection,
} from '../../data/portfolioData'
import { SlideFrame } from './SlideFrame'

type TopicMode = 'theory' | 'practice' | 'playful'

type TopicModeSlideProps = {
  mode: TopicMode
}

const modeMeta = {
  theory: {
    eyebrow: 'Parte teórica',
    title: 'Comprender los conceptos',
    description:
      'Cada tema parte de una idea central que luego se aplica y se refuerza.',
    icon: BookOpen,
  },
  practice: {
    eyebrow: 'Parte práctica',
    title: 'Aplicar lo aprendido',
    description:
      'Los temas se convierten en ejercicios, cálculos y pequeñas decisiones.',
    icon: Calculator,
  },
  playful: {
    eyebrow: 'Parte lúdica',
    title: 'Reforzar mediante dinámicas',
    description:
      'Cada concepto puede transformarse en una actividad breve y visual.',
    icon: Gamepad2,
  },
} satisfies Record<TopicMode, {
  eyebrow: string
  title: string
  description: string
  icon: typeof BookOpen
}>

export function TopicModeSlide({ mode }: TopicModeSlideProps) {
  const [activeSectionId, setActiveSectionId] = useState(
    portfolioData.sections[0].id,
  )
  const activeSection =
    portfolioData.sections.find((section) => section.id === activeSectionId) ??
    portfolioData.sections[0]
  const [activeTopicCode, setActiveTopicCode] = useState(
    activeSection.topics[0].code,
  )
  const activeTopic =
    activeSection.topics.find((topic) => topic.code === activeTopicCode) ??
    activeSection.topics[0]
  const block = activeTopic[mode]
  const { eyebrow, title, description, icon: Icon } = modeMeta[mode]

  const handleSectionChange = (section: PortfolioSection) => {
    setActiveSectionId(section.id)
    setActiveTopicCode(section.topics[0].code)
  }

  return (
    <SlideFrame eyebrow={eyebrow} title={title} description={description}>
      <div className="grid h-full gap-4 xl:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="slide-panel rounded-[30px] p-4">
          <div className="flex gap-2">
            {portfolioData.sections.map((section) => {
              const isActive = section.id === activeSection.id

              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => handleSectionChange(section)}
                  className={`focus-ring flex-1 rounded-2xl px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'presentation-tab-active'
                      : 'presentation-tab-idle'
                  }`}
                >
                  {section.kicker}
                </button>
              )
            })}
          </div>

          <div className="mt-4 space-y-2">
            {activeSection.topics.map((topic) => {
              const isActive = topic.code === activeTopic.code

              return (
                <button
                  key={topic.code}
                  type="button"
                  onClick={() => setActiveTopicCode(topic.code)}
                  className={`focus-ring w-full rounded-[22px] p-3 text-left transition ${
                    isActive
                      ? 'presentation-topic-active'
                      : 'presentation-topic-idle'
                  }`}
                >
                  <p className="text-xs font-bold text-[var(--accent-strong)]">
                    {topic.code}
                  </p>
                  <p className="mt-1 text-sm font-semibold leading-5">
                    {topic.title}
                  </p>
                </button>
              )
            })}
          </div>
        </aside>

        <div className="topic-stage rounded-[34px] p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="presentation-chip">{activeTopic.code}</span>
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.06em]">
                {activeTopic.title}
              </h2>
              <p className="muted-copy mt-4 max-w-3xl leading-8">
                {activeTopic.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 lg:max-w-[320px] lg:justify-end">
              {activeTopic.subtopics.map((subtopic) => (
                <span key={subtopic} className="presentation-chip">
                  {subtopic}
                </span>
              ))}
            </div>
          </div>

          <div className="topic-mode-block-card mt-6 rounded-[30px] bg-[var(--surface-muted)] p-5">
            <p className="eyebrow">{eyebrow}</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
              {block.title}
            </h3>
            <p className="muted-copy mt-4 max-w-3xl leading-8">
              {block.description}
            </p>
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {block.points.map((point, index) => (
                <article
                  key={point}
                  className="topic-mode-point-card rounded-[24px] bg-[var(--surface-strong)] p-4"
                >
                  <span className="text-xs font-bold text-[var(--accent-strong)]">
                    0{index + 1}
                  </span>
                  <p className="mt-3 text-sm leading-6">{point}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  )
}

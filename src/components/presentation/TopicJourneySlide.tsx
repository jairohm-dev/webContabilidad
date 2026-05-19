import {
  BookOpen,
  Calculator,
  Compass,
  type LucideIcon,
} from 'lucide-react'
import type {
  LearningBlock,
  PortfolioSection,
  PortfolioTopic,
} from '../../data/portfolioData'
import { SlideFrame } from './SlideFrame'

export type TopicJourneyMode = 'intro' | 'theory' | 'practice'

type TopicJourneySlideProps = {
  section: PortfolioSection
  topic: PortfolioTopic
  topicIndex: number
  topicCount: number
  mode: TopicJourneyMode
}

const meta = {
  intro: {
    eyebrow: 'Tema',
    heading: 'Presentación del tema',
    icon: Compass,
  },
  theory: {
    eyebrow: 'Parte teórica',
    heading: 'Comprender el concepto',
    icon: BookOpen,
  },
  practice: {
    eyebrow: 'Parte práctica',
    heading: 'Aplicar lo aprendido',
    icon: Calculator,
  },
} satisfies Record<
  TopicJourneyMode,
  {
    eyebrow: string
    heading: string
    icon: LucideIcon
  }
>

export function TopicJourneySlide({
  section,
  topic,
  topicIndex,
  topicCount,
  mode,
}: TopicJourneySlideProps) {
  const activeMeta = meta[mode]

  return (
    <SlideFrame
      eyebrow={activeMeta.eyebrow}
      title={activeMeta.heading}
      description={`${section.kicker} · Tema ${topicIndex + 1} de ${topicCount}`}
    >
      <div className="topic-scene">
        <TopicHeader
          section={section}
          topic={topic}
          icon={activeMeta.icon}
        />

        {mode === 'intro' ? (
          <TopicIntroContent topic={topic} />
        ) : (
          <LearningBlockContent block={topic[mode]} mode={mode} />
        )}
      </div>
    </SlideFrame>
  )
}

type TopicHeaderProps = {
  section: PortfolioSection
  topic: PortfolioTopic
  icon: LucideIcon
}

function TopicHeader({ section, topic, icon: Icon }: TopicHeaderProps) {
  return (
    <div className="topic-hero-card">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
              <Icon className="h-5 w-5" />
            </span>
            <div className="flex flex-wrap gap-2">
              <span className="presentation-chip">{topic.code}</span>
              <span className="presentation-chip">{section.kicker}</span>
            </div>
          </div>

          <h2 className="mt-5 max-w-4xl text-3xl font-semibold tracking-[-0.06em] sm:text-4xl">
            {topic.title}
          </h2>
          <p className="muted-copy mt-4 max-w-4xl leading-8">
            {topic.summary}
          </p>
        </div>

        <div className="flex max-w-lg flex-wrap gap-2 lg:justify-end">
          {topic.subtopics.map((subtopic) => (
            <span key={subtopic} className="presentation-chip">
              {subtopic}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

type TopicIntroContentProps = {
  topic: PortfolioTopic
}

function TopicIntroContent({ topic }: TopicIntroContentProps) {
  return (
    <div className="topic-overview-grid">
      <ModePreview
        label="Teórica"
        title={topic.theory.title}
        description={topic.theory.description}
      />
      <ModePreview
        label="Práctica"
        title={topic.practice.title}
        description={topic.practice.description}
      />
      <ModePreview
        label="Lúdica"
        title={topic.playful.title}
        description={topic.playful.description}
      />
    </div>
  )
}

type ModePreviewProps = {
  label: string
  title: string
  description: string
}

function ModePreview({ label, title, description }: ModePreviewProps) {
  return (
    <article className="mode-preview-card">
      <p className="eyebrow">{label}</p>
      <h3 className="mt-3 text-xl font-semibold tracking-[-0.04em]">
        {title}
      </h3>
      <p className="muted-copy mt-3 leading-7">{description}</p>
    </article>
  )
}

type LearningBlockContentProps = {
  block: LearningBlock
  mode: Exclude<TopicJourneyMode, 'intro'>
}

function LearningBlockContent({
  block,
  mode,
}: LearningBlockContentProps) {
  return (
    <article className={`learning-focus-card learning-focus-${mode}`}>
      <p className="eyebrow">{mode === 'theory' ? 'Teoría' : 'Práctica'}</p>
      <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
        {block.title}
      </h3>
      <p className="muted-copy mt-4 max-w-4xl leading-8">
        {block.description}
      </p>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {block.points.map((point, index) => (
          <article key={point} className="learning-fragment-card">
            <span className="text-xs font-bold text-[var(--accent-strong)]">
              0{index + 1}
            </span>
            <p className="mt-3 text-sm leading-6">{point}</p>
          </article>
        ))}
      </div>
    </article>
  )
}

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, House, Menu } from 'lucide-react'
import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react'
import {
  presentationWeeks,
  type PresentationWeek,
} from '../../data/presentationWeeksData'
import type { Theme } from '../../hooks/useTheme'
import { ThemeToggle } from '../theme/ThemeToggle'
import { ClosingSlide } from './ClosingSlide'
import { PresentationOverviewSlide } from './PresentationOverviewSlide'
import { TopicNavigator } from './TopicNavigator'
import { TeamSlide } from './TeamSlide'
import { WeekPracticeSlide } from './WeekPracticeSlide'
import { WeekTheorySlide } from './WeekTheorySlide'
import { WelcomeSlide } from './WelcomeSlide'

const AmbientCanvas = lazy(() =>
  import('../ui/AmbientCanvas').then((m) => ({ default: m.AmbientCanvas })),
)

type PresentationDeckProps = {
  theme: Theme
  onToggleTheme: (origin: { x: number; y: number }) => void
}

type DeckSlide =
  | { id: 'welcome'; label: 'Portada' }
  | { id: 'overview'; label: 'Recorrido' }
  | {
      id: 'week'
      label: string
      weekIndex: number
      week: PresentationWeek
      mode: 'theory' | 'practice'
    }
  | { id: 'team'; label: 'Colaboradores' }
  | { id: 'closing'; label: 'Cierre' }

const weekModes = ['theory', 'practice'] as const

const slides: DeckSlide[] = [
  { id: 'welcome', label: 'Portada' },
  { id: 'overview', label: 'Recorrido' },
  ...presentationWeeks.flatMap((week, weekIndex) =>
    weekModes.map((mode) => ({
      id: 'week' as const,
      label: `${week.label} · ${modeLabel(mode)}`,
      weekIndex,
      week,
      mode,
    })),
  ),
  { id: 'team', label: 'Colaboradores' },
  { id: 'closing', label: 'Cierre' },
]

function readSlideIndexFromHash(): number {
  if (typeof window === 'undefined') return 0
  const raw = window.location.hash.replace(/^#\/?/, '')
  const parsed = Number.parseInt(raw, 10)
  if (Number.isFinite(parsed) && parsed >= 0 && parsed < slides.length) {
    return parsed
  }
  return 0
}

const COMPLETED_WEEKS_STORAGE_KEY = 'presentation-completed-weeks'

function readCompletedWeekIds(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(COMPLETED_WEEKS_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((value): value is string => typeof value === 'string')
  } catch {
    return []
  }
}

export function PresentationDeck({
  theme,
  onToggleTheme,
}: PresentationDeckProps) {
  const [activeIndex, setActiveIndex] = useState(readSlideIndexFromHash)
  const [completedWeekIds, setCompletedWeekIds] =
    useState<string[]>(readCompletedWeekIds)
  const [navigatorOpen, setNavigatorOpen] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.setItem(
        COMPLETED_WEEKS_STORAGE_KEY,
        JSON.stringify(completedWeekIds),
      )
    } catch {
      // ignore quota / privacy errors
    }
  }, [completedWeekIds])
  const currentSlide = slides[activeIndex]
  const progress = ((activeIndex + 1) / slides.length) * 100
  const canGoBack = activeIndex > 0
  const practicePending =
    currentSlide.id === 'week' &&
    currentSlide.mode === 'practice' &&
    !completedWeekIds.includes(currentSlide.week.id)
  const canGoForward = activeIndex < slides.length - 1 && !practicePending
  const currentWeekId =
    currentSlide.id === 'week' ? currentSlide.week.id : null

  const navigateToIndex = useCallback((nextIndex: number) => {
    setActiveIndex(nextIndex)
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${nextIndex}`)
    }
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const handleHashChange = () => {
      setActiveIndex(readSlideIndexFromHash())
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (readSlideIndexFromHash() === activeIndex) return
    window.history.replaceState(null, '', `#${activeIndex}`)
  }, [activeIndex])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        if (canGoForward) navigateToIndex(activeIndex + 1)
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        if (canGoBack) navigateToIndex(activeIndex - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIndex, canGoBack, canGoForward, navigateToIndex])

  const activeContent = useMemo(() => {
    switch (currentSlide.id) {
      case 'welcome':
        return <WelcomeSlide onStart={() => navigateToIndex(1)} />
      case 'overview':
        return <PresentationOverviewSlide />
      case 'week':
        if (currentSlide.mode === 'theory') {
          return (
            <WeekTheorySlide
              week={currentSlide.week}
              weekIndex={currentSlide.weekIndex}
              weekCount={presentationWeeks.length}
            />
          )
        }

        return (
          <WeekPracticeSlide
            week={currentSlide.week}
            weekIndex={currentSlide.weekIndex}
            weekCount={presentationWeeks.length}
            onComplete={(weekId) =>
              setCompletedWeekIds((ids) =>
                ids.includes(weekId) ? ids : [...ids, weekId],
              )
            }
          />
        )
      case 'closing':
        return <ClosingSlide />
      case 'team':
        return <TeamSlide />
    }
  }, [currentSlide, navigateToIndex])

  const topbarMeta = getTopbarMeta(currentSlide)
  const nextLabel = getNextLabel(currentSlide, slides[activeIndex + 1])

  const jumpToWeek = (weekId: string) => {
    const targetIndex = slides.findIndex(
      (slide) =>
        slide.id === 'week' &&
        slide.week.id === weekId &&
        slide.mode === 'theory',
    )

    if (targetIndex >= 0) {
      navigateToIndex(targetIndex)
      setNavigatorOpen(false)
    }
  }

  return (
    <div className="presentation-shell relative flex h-dvh min-h-screen flex-col overflow-hidden p-3 sm:p-5">
      <Suspense fallback={null}>
        <AmbientCanvas variant="presentation" intensity="low" />
      </Suspense>
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      <TopicNavigator
        open={navigatorOpen}
        currentWeekId={currentWeekId}
        onSelectWeek={jumpToWeek}
        onOpen={() => setNavigatorOpen(true)}
        onClose={() => setNavigatorOpen(false)}
      />

      <header className="presentation-topbar mx-auto flex w-full max-w-[1400px] flex-nowrap items-center justify-between gap-2 rounded-[20px] px-2.5 py-1.5 sm:flex-wrap sm:gap-4 sm:rounded-[28px] sm:px-5 sm:py-3">
        <div className="presentation-topbar-title min-w-0 flex-1 sm:flex-initial">
          <p className="eyebrow hidden sm:block">Contabilidad Gerencial</p>
          <p className="truncate text-xs font-semibold sm:mt-1 sm:text-sm">
            {topbarMeta.title}
          </p>
        </div>

        <div className="hidden min-w-[220px] flex-1 sm:block sm:max-w-md">
          {topbarMeta.steps ? (
            <div className="flex items-center justify-center gap-1.5">
              {topbarMeta.steps.map((step, index) => (
                <span
                  key={step}
                  className={`topic-step-dot ${
                    index <= topbarMeta.activeStep ? 'topic-step-dot-active' : ''
                  }`}
                />
              ))}
            </div>
          ) : null}
        </div>

        <div className="presentation-topbar-actions ml-auto flex items-center gap-1.5 pr-10 sm:gap-2 sm:pr-14 md:pr-16">
          <button
            type="button"
            onClick={() => navigateToIndex(0)}
            aria-label="Portada"
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1.5 text-xs font-semibold sm:px-3 sm:py-2 sm:text-sm"
          >
            <House className="h-4 w-4" />
            <span className="hidden sm:inline">Portada</span>
          </button>

          <button
            type="button"
            onClick={() => setNavigatorOpen(true)}
            data-topic-navigator-trigger
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1.5 text-xs font-semibold sm:px-3 sm:py-2 sm:text-sm"
          >
            <Menu className="h-4 w-4" />
            Semanas
          </button>

          <p className="muted-copy hidden text-sm sm:block">
            {topbarMeta.counter}
          </p>
        </div>

        <div className="block w-full sm:hidden">
          <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
            <div
              className="h-full rounded-full bg-[var(--nav-icon-active-bg)] transition"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto mt-4 flex min-h-0 w-full max-w-[1400px] flex-1 flex-col gap-4">
        <div className="deck-workspace min-h-0 flex-1">
          <div className="presentation-stage relative min-h-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentSlide.id}-${currentSlide.label}`}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-[1] h-full"
              >
                {activeContent}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <footer className="presentation-controls flex items-center justify-between gap-3 rounded-[28px] p-3">
          <button
            type="button"
            onClick={() => navigateToIndex(activeIndex - 1)}
            disabled={!canGoBack}
            className="focus-ring inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Anterior
          </button>

          {practicePending ? (
            <p className="muted-copy hidden text-sm sm:block">
              Completa el reto para continuar
            </p>
          ) : (
            <p className="muted-copy hidden text-sm sm:block">
              {topbarMeta.caption}
            </p>
          )}

          <button
            type="button"
            onClick={() => navigateToIndex(activeIndex + 1)}
            disabled={!canGoForward}
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-4 py-2 text-sm font-semibold text-[var(--bg)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {nextLabel}
            <ChevronRight className="h-4 w-4" />
          </button>
        </footer>

        <p className="mt-0.5 text-center text-[11px] opacity-40">
          Desarrollado por{' '}
          <a
            href="https://jairohm.dev"
            target="_blank"
            rel="noreferrer"
            className="underline-offset-2 transition-opacity hover:opacity-100 hover:underline"
          >
            jairohm.dev
          </a>
        </p>
      </main>
    </div>
  )
}

function modeLabel(mode: (typeof weekModes)[number]) {
  return mode === 'theory' ? 'Teoría' : 'Práctica'
}

function getTopbarMeta(slide: DeckSlide) {
  if (slide.id === 'week') {
    return {
      title: `${slide.week.unitLabel} · ${slide.week.label} · ${modeLabel(slide.mode)}`,
      caption: slide.week.title,
      counter: `${slide.week.unitLabel} · ${slide.week.label}`,
      steps: ['Teoría', 'Práctica'],
      activeStep: weekModes.indexOf(slide.mode),
    }
  }

  return {
    title: slide.label,
    caption: slide.label,
    counter: slide.label,
    steps: null,
    activeStep: -1,
  }
}

function getNextLabel(current: DeckSlide, next?: DeckSlide) {
  if (!next) return 'Finalizado'

  if (current.id === 'overview' && next.id === 'week') {
    return 'Comenzar semanas'
  }

  if (current.id === 'week' && current.mode === 'theory') {
    return 'Ir a práctica'
  }

  if (current.id === 'week' && current.mode === 'practice' && next.id === 'week') {
    return 'Siguiente semana'
  }

  if (
    current.id === 'week' &&
    current.mode === 'practice' &&
    next.id === 'team'
  ) {
    return 'Ir al final'
  }

  if (current.id === 'team' && next.id === 'closing') {
    return 'Ir al cierre'
  }

  return 'Siguiente'
}

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Background } from './components/Background'
import { ClassroomStage } from './components/ClassroomStage'
import { ChalkboardBeat } from './components/ChalkboardBeat'
import { GameNavigator } from './components/GameNavigator'
import { QuestionBeat } from './components/QuestionBeat'
import { StageCharacters } from './components/StageCharacters'
import { playableGameWeeks } from '../data/gameWeeksData'
import { buildFullScript } from './engine/script'
import type { SpeakerId } from './engine/types'
import type { Theme } from '../hooks/useTheme'

type NovelPlayerProps = {
  theme: Theme
  onToggleTheme: (origin: { x: number; y: number }) => void
  onExit: () => void
}

const SPEAKER_NAMES: Record<SpeakerId, string> = {
  maya: 'Maya Rivera',
  profesor: 'Prof. Don Ricardo',
  pepe: 'Don Pepe',
  torres: 'Sra. Torres',
  narrator: '',
}

export function NovelPlayer({
  theme,
  onToggleTheme,
  onExit,
}: NovelPlayerProps) {
  const beats = useMemo(() => buildFullScript(), [])
  const [index, setIndex] = useState(0)
  const [correctTally, setCorrectTally] = useState(0)
  const [totalQuestions, setTotalQuestions] = useState(0)
  const [navigatorOpen, setNavigatorOpen] = useState(false)

  const beat = beats[index]
  const total = beats.length
  const topicEntries = useMemo(() => {
    const chapterIndexes = beats.flatMap((currentBeat, beatIndex) =>
      currentBeat.kind === 'chapter-card' ? [beatIndex] : [],
    )

    return chapterIndexes.flatMap((beatIndex, weekIndex) => {
      const week = playableGameWeeks[weekIndex]

      return week ? [{ code: week.id, beatIndex }] : []
    })
  }, [beats])
  const activeTopicCode =
    [...topicEntries].reverse().find((entry) => entry.beatIndex <= index)?.code ??
    null
  const activeWeek =
    playableGameWeeks.find((week) => week.id === activeTopicCode) ??
    playableGameWeeks[0]

  const advance = useCallback(() => {
    setIndex((i) => Math.min(i + 1, total - 1))
  }, [total])
  const jumpToTopic = useCallback(
    (topicCode: string) => {
      const target = topicEntries.find((entry) => entry.code === topicCode)
      if (!target) return

      setIndex(target.beatIndex)
      setNavigatorOpen(false)
    },
    [topicEntries],
  )

  // Only chapter-end auto-advances (it's a silent transition beat).
  // All other beats wait for the user to click or press Space/Enter.
  useEffect(() => {
    if (!beat) return
    if (beat.kind === 'chapter-end') {
      const tid = window.setTimeout(advance, 500)
      return () => window.clearTimeout(tid)
    }
    return
  }, [beat, advance])

  // Keyboard shortcuts: Space / Enter / ArrowRight advances (only on dialogue/narration)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!beat) return
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') {
        if (
          beat.kind === 'dialogue' ||
          beat.kind === 'narration' ||
          beat.kind === 'chapter-card'
        ) {
          e.preventDefault()
          advance()
        }
      }
      if (e.key === 'Escape') onExit()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [beat, advance, onExit])

  if (!beat) return null

  const progress = ((index + 1) / total) * 100
  const navigator = (
    <GameNavigator
      open={navigatorOpen}
      activeTopicCode={activeTopicCode}
      theme={theme}
      onOpen={() => setNavigatorOpen(true)}
      onClose={() => setNavigatorOpen(false)}
      onSelectTopic={jumpToTopic}
      onToggleTheme={onToggleTheme}
      onExit={onExit}
    />
  )

  const handleQuestionAnswer = (ok: boolean) => {
    setTotalQuestions((t) => t + 1)
    if (ok) setCorrectTally((c) => c + 1)
    advance()
  }

  // CREDITS
  if (beat.kind === 'credits') {
    return (
      <div className="vn-shell">
        {navigator}
        <div className="vn-credits">
          <p
            style={{
              fontSize: '0.78rem',
              letterSpacing: '0.42em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.55)',
              fontWeight: 500,
            }}
          >
            Fin del semestre
          </p>
          <h1
            style={{
              marginTop: '0.8rem',
              fontSize: 'clamp(2.4rem, 6vw, 4rem)',
              fontWeight: 800,
              letterSpacing: '-0.035em',
              lineHeight: 1,
              textAlign: 'center',
            }}
          >
            Carrera Contable
          </h1>
          <p
            style={{
              marginTop: '1.4rem',
              color: 'rgba(255,255,255,0.7)',
              fontSize: '1.05rem',
              textAlign: 'center',
              maxWidth: 560,
            }}
          >
            Maya cierra su práctica con {correctTally} de {totalQuestions}{' '}
            preguntas resueltas correctamente.
          </p>
          <p
            style={{
              marginTop: '0.6rem',
              color: 'rgba(255,255,255,0.55)',
              fontSize: '0.9rem',
              textAlign: 'center',
            }}
          >
            Contabilidad Gerencial · {playableGameWeeks.length} semanas disponibles ·
            Unidades I y II
          </p>

          <button
            type="button"
            onClick={onExit}
            className="vn-splash-cta"
            style={{ marginTop: '2.2rem' }}
          >
            Volver al inicio
          </button>
        </div>
      </div>
    )
  }

  // CHAPTER CARD
  if (beat.kind === 'chapter-card') {
    return (
      <div className="vn-shell" onClick={advance}>
        {navigator}
        <div className="vn-progress">
          <div className="vn-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <button
          type="button"
          className="vn-exit"
          onClick={(e) => {
            e.stopPropagation()
            onExit()
          }}
          aria-label="Salir"
        >
          <X className="h-4 w-4" />
        </button>
        <motion.div
          key={`chap-${beat.number}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="vn-chapter-card"
        >
          <div className="vn-chapter-inner">
            <p className="vn-chapter-eyebrow">Capítulo {beat.number}</p>
            <p className="vn-chapter-no">{String(beat.number).padStart(2, '0')}</p>
            <p className="vn-chapter-title">{beat.title}</p>
            <motion.p
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                marginTop: '2.6rem',
                fontSize: '0.78rem',
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.55)',
              }}
            >
              Click para continuar
            </motion.p>
          </div>
        </motion.div>
      </div>
    )
  }

  // NARRATION
  if (beat.kind === 'narration') {
    return (
      <div className="vn-shell" onClick={advance}>
        {navigator}
        <div className="vn-progress">
          <div className="vn-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <button
          type="button"
          className="vn-exit"
          onClick={(e) => {
            e.stopPropagation()
            onExit()
          }}
          aria-label="Salir"
        >
          <X className="h-4 w-4" />
        </button>

        {beat.background === 'classroom' ? (
          <ClassroomStage week={activeWeek} />
        ) : (
          <Background kind={beat.background} />
        )}
        <div className="vn-narration">
          <motion.div
            key={`narr-${index}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="vn-narration-inner"
          >
            <p className="vn-narration-eyebrow">narración</p>
            <p className="vn-narration-text">{beat.text}</p>
            <motion.p
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                marginTop: '2.2rem',
                fontSize: '0.78rem',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.5)',
              }}
            >
              Click para continuar
            </motion.p>
          </motion.div>
        </div>
      </div>
    )
  }

  // DIALOGUE
  if (beat.kind === 'dialogue') {
    return (
      <div className="vn-shell" onClick={advance}>
        {navigator}
        <div className="vn-progress">
          <div className="vn-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <button
          type="button"
          className="vn-exit"
          onClick={(e) => {
            e.stopPropagation()
            onExit()
          }}
          aria-label="Salir"
        >
          <X className="h-4 w-4" />
        </button>

        {beat.background === 'classroom' ? (
          <ClassroomStage week={activeWeek} />
        ) : (
          <>
            <Background kind={beat.background} />
            <StageCharacters cast={beat.cast} activeId={beat.speaker} />
          </>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={`dlg-${index}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="vn-dialogue"
          >
            <p className="vn-speaker">{SPEAKER_NAMES[beat.speaker]}</p>
            <p className="vn-line">{beat.text}</p>
            <div className="vn-hint">
              <span style={{ color: 'var(--vn-ink-3)' }}>
                {index + 1} / {total}
              </span>
              <motion.span
                className="vn-hint-arrow"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                Click para continuar
                <ChevronRight className="h-3.5 w-3.5" />
              </motion.span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    )
  }

  // CHALKBOARD
  if (beat.kind === 'chalkboard') {
    return (
      <div className="vn-shell">
        {navigator}
        <div className="vn-progress">
          <div className="vn-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <button
          type="button"
          className="vn-exit"
          onClick={onExit}
          aria-label="Salir"
        >
          <X className="h-4 w-4" />
        </button>

        {beat.background === 'classroom' ? (
          <ClassroomStage week={beat.week} focusBoard />
        ) : (
          <Background kind={beat.background} focusBoard />
        )}
        <ChalkboardBeat
          week={beat.week}
          onContinue={advance}
        />
      </div>
    )
  }

  // QUESTION
  if (beat.kind === 'question') {
    return (
      <div className="vn-shell">
        {navigator}
        <div className="vn-progress">
          <div className="vn-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <button
          type="button"
          className="vn-exit"
          onClick={onExit}
          aria-label="Salir"
        >
          <X className="h-4 w-4" />
        </button>

        <Background kind={beat.background} />
        <StageCharacters cast={beat.cast} activeId={beat.asker} />

        <QuestionBeat
          eyebrow={beat.eyebrow}
          question={beat.question}
          onAnswer={handleQuestionAnswer}
        />
      </div>
    )
  }

  // CHAPTER END (silent breathing beat, useEffect drives the advance)
  if (beat.kind === 'chapter-end') {
    return (
      <div className="vn-shell">
        {navigator}
        <Background kind="black" />
      </div>
    )
  }

  return null
}

import {
  CheckCircle2,
  FileText,
  Gamepad2,
  Sparkles,
  Trophy,
  UsersRound,
  X,
  XCircle,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  presentationCharacters,
  type PracticeQuestion,
  type PresentationWeek,
} from '../../data/presentationWeeksData'
import { SlideFrame } from './SlideFrame'

const PdfViewerModal = lazy(() =>
  import('./PdfViewerModal').then((m) => ({ default: m.PdfViewerModal })),
)
const GameEmbedModal = lazy(() =>
  import('./GameEmbedModal').then((m) => ({ default: m.GameEmbedModal })),
)

type WeekPracticeSlideProps = {
  week: PresentationWeek
  weekIndex: number
  weekCount: number
  onComplete: (weekId: string) => void
}

export function WeekPracticeSlide({
  week,
  weekIndex,
  weekCount,
  onComplete,
}: WeekPracticeSlideProps) {
  const [started, setStarted] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [introPhase, setIntroPhase] = useState<'title' | 'greeting' | 'questions'>('title')
  const [introCompleted, setIntroCompleted] = useState(false)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [pdfOpen, setPdfOpen] = useState(false)
  const [solutionsPdfOpen, setSolutionsPdfOpen] = useState(false)
  const [extraGameOpen, setExtraGameOpen] = useState(false)
  const [finished, setFinished] = useState(false)
  const [questions] = useState(() =>
    randomizePracticeQuestions(week.practice.questions),
  )
  const currentQuestion = questions[questionIndex]
  const selectedAnswer = answers[questionIndex] ?? null
  const isLastQuestion = questionIndex === questions.length - 1
  const score = answers.reduce(
    (total, answer, index) =>
      answer === questions[index]?.answerIndex ? total + 1 : total,
    0,
  )
  const protagonist = presentationCharacters[week.practice.protagonistId]
  const supportCast = week.practice.cast
    .filter((characterId) => characterId !== week.practice.protagonistId)
    .map((characterId) => presentationCharacters[characterId])
  const isCorrect = selectedAnswer === currentQuestion.answerIndex
  const advanceIntro = useCallback(() => {
    if (introPhase === 'title') {
      setIntroPhase('greeting')
      return
    }

    if (introPhase === 'greeting') {
      setIntroPhase('questions')
      setIntroCompleted(true)
    }
  }, [introPhase])

  useEffect(() => {
    if (!expanded) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [expanded])

  useEffect(() => {
    if (!expanded || introPhase === 'questions') return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return

      if (event.key === 'Escape') {
        setExpanded(false)
        return
      }

      advanceIntro()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [advanceIntro, expanded, introPhase])

  useEffect(() => {
    if (!expanded || !finished || solutionsPdfOpen || extraGameOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return
      setExpanded(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [expanded, finished, solutionsPdfOpen, extraGameOpen])

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null || finished) return

    setAnswers((current) => [...current, index])
  }

  const handleNext = () => {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((value) => value + 1)
    }
  }

  const handleFinish = () => {
    if (finished) return
    setFinished(true)
    onComplete(week.id)
  }

  const startMission = () => {
    setStarted(true)
    setIntroPhase(introCompleted ? 'questions' : 'title')
    setExpanded(true)
  }

  const closeMission = () => setExpanded(false)

  const finishMission = () => {
    if (finished) setExpanded(false)
  }

  const renderIntro = () => (
    <div className="practice-game-intro">
      <div className="practice-game-intro-copy">
        <div className="inline-flex items-center gap-2 rounded-full bg-black/25 px-3 py-2 text-sm font-semibold text-white backdrop-blur-md">
          <Sparkles className="h-4 w-4" />
          Misión de la semana
        </div>

        <h2>{week.practice.title}</h2>
        <p>{week.practice.intro}</p>

        <div className="practice-game-cast">
          <span>
            <UsersRound className="h-4 w-4" />
            {protagonist.name}
          </span>
          {supportCast.map((character) => (
            <span key={character.id}>
              <UsersRound className="h-4 w-4" />
              {character.name}
            </span>
          ))}
        </div>

        <div className="practice-game-goal">
          <Sparkles className="h-5 w-5 shrink-0" />
          <p>{week.practice.goal}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={startMission}
            className="focus-ring rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950"
          >
            Comenzar misión
          </button>
          <button
            type="button"
            onClick={() => setPdfOpen(true)}
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-black/30 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md"
          >
            <FileText className="h-4 w-4" />
            Ver ejercicios PDF
          </button>
        </div>
      </div>

    </div>
  )

  const renderGameplay = () => (
    <div className="practice-game-layout">
      <aside className="practice-game-character-column">
        <div className="practice-game-character-glow" />
        <motion.img
          key={protagonist.id}
          src={protagonist.src}
          alt={protagonist.name}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="practice-game-nameplate">
          <strong>{protagonist.name}</strong>
          <span>{protagonist.role}</span>
        </div>
      </aside>

      <section className="practice-game-panel">
        <div className="practice-game-panel-header">
          <div>
            <p className="eyebrow">{currentQuestion.exercise}</p>
            <p className="mt-2 text-sm font-semibold">
              {protagonist.name} plantea el caso
            </p>
          </div>

          <div className="practice-game-score-pill">
            <span>Puntaje</span>
            <strong>
              {score}/{questions.length}
            </strong>
          </div>
        </div>

        {finished ? (
          <div className="practice-finished-card">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                <Trophy className="h-5 w-5" />
              </span>
              <div>
                <p className="eyebrow">Misión completada</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em]">
                  {score === questions.length
                    ? `${protagonist.name} ya domina el tema`
                    : score >= 3
                      ? `${protagonist.name} quedó bien encaminad${protagonist.gender === 'f' ? 'a' : 'o'}`
                      : `${protagonist.name} necesita repasar un poco más`}
                </h3>
              </div>
            </div>
            <p className="muted-copy mt-4 leading-8">
              Resolviste {score} de {questions.length} respuestas correctamente.
              Ya puedes continuar con la siguiente semana.
            </p>
            <div className="practice-game-finished-actions">
              <button
                type="button"
                onClick={() => setSolutionsPdfOpen(true)}
                className="focus-ring practice-game-solution-button"
              >
                <FileText className="h-4 w-4" />
                Solución PDF
              </button>
              {week.practice.externalGameUrl ? (
                <button
                  type="button"
                  onClick={() => setExtraGameOpen(true)}
                  className="focus-ring practice-game-solution-button"
                >
                  <Gamepad2 className="h-4 w-4" />
                  Otro juego
                </button>
              ) : null}
              <p className="practice-game-exit-hint">
                Presiona cualquier tecla para salir
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="practice-game-progress-row">
              {questions.map((question, index) => (
                <span
                  key={question.prompt}
                  className={`quiz-progress-dot ${
                    index <= questionIndex ? 'quiz-progress-dot-active' : ''
                  }`}
                />
              ))}
            </div>

            <div className="practice-dialogue-card">
              <h3>{currentQuestion.prompt}</h3>
            </div>

            <div className="practice-game-options">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const isAnswer = currentQuestion.answerIndex === index
                const stateClass =
                  selectedAnswer === null
                    ? 'quiz-option-idle'
                    : isAnswer
                      ? 'quiz-option-correct'
                      : isSelected
                        ? 'quiz-option-wrong'
                        : 'quiz-option-muted'

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleAnswer(index)}
                    className={`focus-ring quiz-option rounded-[22px] p-4 text-left transition ${stateClass}`}
                  >
                    <span className="font-semibold">{option}</span>
                  </button>
                )
              })}
            </div>

            {selectedAnswer !== null ? (
              <div className="practice-game-feedback">
                <div className="flex gap-3">
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--success)]" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                  )}
                  <p className="muted-copy leading-7">
                    {currentQuestion.explanation}
                  </p>
                </div>

                {isLastQuestion ? (
                  <button
                    type="button"
                    onClick={handleFinish}
                    className="focus-ring rounded-full bg-[var(--text-primary)] px-5 py-3 text-sm font-semibold text-[var(--bg)]"
                  >
                    Terminar misión
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="focus-ring rounded-full bg-[var(--text-primary)] px-5 py-3 text-sm font-semibold text-[var(--bg)]"
                  >
                    Siguiente caso
                  </button>
                )}
              </div>
            ) : null}
          </>
        )}
      </section>
    </div>
  )

  const renderMinimizedSummary = () => (
    <div className="practice-game-minimized-summary">
      <div>
        <p className="eyebrow">Misión completada</p>
        <h2>{week.practice.title}</h2>
        <p>
          {protagonist.name} terminó el reto con {score}/{questions.length}{' '}
          respuestas correctas. El expositor ya puede continuar con el siguiente
          tema.
        </p>
      </div>
      <div className="practice-game-summary-actions">
        <button
          type="button"
          onClick={() => setSolutionsPdfOpen(true)}
          className="focus-ring practice-game-summary-pdf"
        >
          <FileText className="h-4 w-4" />
          Solución PDF
        </button>
        {week.practice.externalGameUrl ? (
          <button
            type="button"
            onClick={() => setExtraGameOpen(true)}
            className="focus-ring practice-game-summary-pdf"
          >
            <Gamepad2 className="h-4 w-4" />
            Otro juego
          </button>
        ) : null}
        <div className="practice-game-summary-score">
          <Trophy className="h-5 w-5" />
          {score}/{questions.length}
        </div>
      </div>
    </div>
  )


  const renderPausedSummary = () => (
    <div className="practice-game-paused-summary">
      <div>
        <p className="eyebrow">Misión en pausa</p>
        <h2>{week.practice.title}</h2>
        <p>
          {protagonist.name} ya empezó el reto. Puedes reanudar la misión para
          continuar con sus dudas.
        </p>
      </div>
      <button
        type="button"
        onClick={startMission}
        className="focus-ring rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950"
      >
        Reanudar misión
      </button>
    </div>
  )

  const fullscreenOverlay =
    typeof document === 'undefined'
      ? null
      : createPortal(
          <AnimatePresence>
            {expanded ? (
              <motion.div
                className="practice-game-fullscreen-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28 }}
              >
                <motion.section
                  className="practice-game-fullscreen-stage"
                  style={{ backgroundImage: `url(${week.practice.backgroundSrc})` }}
                  initial={{ opacity: 0, scale: 0.92, borderRadius: 32 }}
                  animate={{ opacity: 1, scale: 1, borderRadius: 0 }}
                  exit={{ opacity: 0, scale: 0.94, borderRadius: 32 }}
                  transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="presentation-game-overlay" />

                  <header className="practice-game-fullscreen-hud">
                    <div>
                      <p className="eyebrow">
                        {week.unitLabel} · {week.label}
                      </p>
                      <p>{week.title}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={finishMission}
                        disabled={!finished}
                        className="focus-ring practice-game-finish-button"
                      >
                        Finalizar misión
                      </button>
                      <button
                        type="button"
                        onClick={closeMission}
                        className="focus-ring practice-game-close-button"
                        aria-label="Cerrar misión"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </header>

                  <AnimatePresence mode="wait">
                    {introPhase === 'title' ? (
                      <motion.div
                        key="title"
                        className="practice-game-story-screen"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={advanceIntro}
                      >
                        <div className="practice-game-story-copy">
                          <p className="eyebrow">Minijuego práctico</p>
                          <h2>{week.practice.storyHeadline}</h2>
                          <p>{week.practice.intro}</p>
                          <span>Toca cualquier tecla para continuar</span>
                        </div>
                      </motion.div>
                    ) : null}

                    {introPhase === 'greeting' ? (
                      <motion.div
                        key="greeting"
                        className="practice-game-greeting-scene"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={advanceIntro}
                      >
                        <motion.div
                          className="practice-game-greeting-character"
                          initial={{ opacity: 0, x: -110 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.6,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        >
                          <img src={protagonist.src} alt={protagonist.name} />
                        </motion.div>

                        <motion.div
                          className="practice-game-dialogue-bubble"
                          initial={{ opacity: 0, x: 40, scale: 0.96 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          transition={{
                            delay: 0.22,
                            duration: 0.45,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        >
                          <strong>{protagonist.name}</strong>
                          <p>{week.practice.protagonistGreeting}</p>
                          <span>Toca cualquier tecla para continuar</span>
                        </motion.div>
                      </motion.div>
                    ) : null}

                    {introPhase === 'questions' ? (
                      <motion.div
                        key="questions"
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 18 }}
                        transition={{
                          duration: 0.45,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        {renderGameplay()}
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.section>
              </motion.div>
            ) : null}
          </AnimatePresence>,
          document.body,
        )

  return (
    <>
      <SlideFrame
        eyebrow="Minijuego práctico"
        title={`${week.unitLabel} · ${week.label}`}
        accentTitle={week.title}
        description={`Semana ${weekIndex + 1} de ${weekCount} · práctica convertida en escena interactiva`}
        tone="accent"
        fillContent
        contentClassName="practice-slide-content"
      >
        <section
          className={`presentation-game-stage ${
            !started || finished ? 'practice-slide-stage' : ''
          } ${started && !finished ? 'presentation-game-stage-paused' : ''} ${
            finished ? 'presentation-game-stage-minimized' : ''
          }`}
          style={{ backgroundImage: `url(${week.practice.backgroundSrc})` }}
        >
          <div className="presentation-game-overlay" />
          {!started
            ? renderIntro()
            : finished
              ? renderMinimizedSummary()
              : renderPausedSummary()}
        </section>
      </SlideFrame>

      {fullscreenOverlay}

      {pdfOpen || solutionsPdfOpen ? (
        <Suspense fallback={null}>
          {pdfOpen ? (
            <PdfViewerModal
              open={pdfOpen}
              title={`${week.unitLabel} · ${week.label} · Guía de ejercicios`}
              src={week.exercisesPdf}
              onClose={() => setPdfOpen(false)}
            />
          ) : null}
          {solutionsPdfOpen ? (
            <PdfViewerModal
              open={solutionsPdfOpen}
              title={`${week.unitLabel} · ${week.label} · Soluciones`}
              src={week.solutionsPdf}
              onClose={() => setSolutionsPdfOpen(false)}
            />
          ) : null}
        </Suspense>
      ) : null}

      {week.practice.externalGameUrl && extraGameOpen ? (
        <Suspense fallback={null}>
          <GameEmbedModal
            open={extraGameOpen}
            title={`${week.unitLabel} · ${week.label} · ${week.title}`}
            src={week.practice.externalGameUrl}
            onClose={() => setExtraGameOpen(false)}
          />
        </Suspense>
      ) : null}
    </>
  )
}

function randomizePracticeQuestions(questions: PracticeQuestion[]) {
  return questions.map((question) => {
    const options = question.options.map((option, index) => ({
      option,
      wasCorrect: index === question.answerIndex,
    }))

    for (let index = options.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1))
      ;[options[index], options[swapIndex]] = [options[swapIndex], options[index]]
    }

    return {
      ...question,
      options: options.map(({ option }) => option),
      answerIndex: options.findIndex(({ wasCorrect }) => wasCorrect),
    }
  })
}

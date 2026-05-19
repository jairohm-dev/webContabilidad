import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { quizQuestions } from '../../data/quizData'
import { SlideFrame } from './SlideFrame'

export function QuizSlide() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const currentQuestion = quizQuestions[currentIndex]
  const isCorrect = selectedAnswer === currentQuestion.answerIndex
  const progress = ((currentIndex + (finished ? 1 : 0)) / quizQuestions.length) * 100
  const message = useMemo(() => {
    if (score === quizQuestions.length) return 'Excelente'
    if (score >= 3) return 'Buen dominio'
    return 'Buen inicio'
  }, [score])

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null || finished) return
    setSelectedAnswer(index)
    if (index === currentQuestion.answerIndex) {
      setScore((value) => value + 1)
    }
  }

  const handleNext = () => {
    if (currentIndex === quizQuestions.length - 1) {
      setFinished(true)
      return
    }

    setCurrentIndex((value) => value + 1)
    setSelectedAnswer(null)
  }

  const restart = () => {
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setFinished(false)
  }

  return (
    <SlideFrame
      eyebrow="Juego"
      title="Preguntas y respuestas"
      description="Una ronda breve para comprobar cuánto quedó claro."
      tone="accent"
    >
      <div className="quiz-stage rounded-[34px] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">Puntaje</p>
            <p className="mt-1 text-3xl font-bold tracking-[-0.05em]">
              {score}/{quizQuestions.length}
            </p>
          </div>
          <div className="w-full max-w-sm">
            <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]">
              <div
                className="h-full rounded-full bg-[var(--nav-icon-active-bg)] transition"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="muted-copy mt-2 text-right text-sm">
              {finished
                ? 'Ronda completada'
                : `Pregunta ${currentIndex + 1} de ${quizQuestions.length}`}
            </p>
          </div>
        </div>

        {finished ? (
          <div className="mt-8 rounded-[30px] bg-[var(--surface-muted)] p-6">
            <p className="eyebrow">Resultado</p>
            <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em]">
              {message}
            </h3>
            <p className="muted-copy mt-4 leading-8">
              Obtuviste {score} de {quizQuestions.length} respuestas correctas.
            </p>
            <button
              type="button"
              onClick={restart}
              className="focus-ring mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-3 text-sm font-semibold text-[var(--bg)]"
            >
              <RotateCcw className="h-4 w-4" />
              Jugar otra vez
            </button>
          </div>
        ) : (
          <>
            <div className="mt-8 rounded-[30px] bg-[var(--surface-muted)] p-5 sm:p-6">
              <p className="eyebrow">Pregunta</p>
              <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.04em]">
                {currentQuestion.prompt}
              </h3>

              <div className="mt-5 grid gap-3">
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
            </div>

            {selectedAnswer !== null ? (
              <div className="mt-4 flex flex-col gap-4 rounded-[26px] bg-[var(--surface-strong)] p-4 sm:flex-row sm:items-center sm:justify-between">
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
                <button
                  type="button"
                  onClick={handleNext}
                  className="focus-ring rounded-full bg-[var(--text-primary)] px-5 py-3 text-sm font-semibold text-[var(--bg)]"
                >
                  {currentIndex === quizQuestions.length - 1
                    ? 'Ver resultado'
                    : 'Siguiente'}
                </button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </SlideFrame>
  )
}

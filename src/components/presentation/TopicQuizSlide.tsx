import { CheckCircle2, Gamepad2, Trophy, XCircle } from 'lucide-react'
import { useState } from 'react'
import type { PortfolioSection, PortfolioTopic } from '../../data/portfolioData'
import type { TopicQuizQuestion } from '../../data/topicQuizData'
import { SlideFrame } from './SlideFrame'

type TopicQuizSlideProps = {
  section: PortfolioSection
  topic: PortfolioTopic
  topicIndex: number
  topicCount: number
  quiz: TopicQuizQuestion[]
  completed: boolean
  onComplete: (topicCode: string) => void
}

export function TopicQuizSlide({
  section,
  topic,
  topicIndex,
  topicCount,
  quiz,
  completed,
  onComplete,
}: TopicQuizSlideProps) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const currentQuestion = quiz[questionIndex]
  const selectedAnswer = answers[questionIndex] ?? null
  const isCorrect = selectedAnswer === currentQuestion.answerIndex
  const score = answers.reduce(
    (total, answer, index) =>
      answer === quiz[index]?.answerIndex ? total + 1 : total,
    0,
  )
  const finished = completed || answers.length === quiz.length

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null || finished) return

    const nextAnswers = [...answers, index]
    setAnswers(nextAnswers)

    if (nextAnswers.length === quiz.length) {
      onComplete(topic.code)
    }
  }

  const handleNextQuestion = () => {
    if (questionIndex < quiz.length - 1) {
      setQuestionIndex((value) => value + 1)
    }
  }

  return (
    <SlideFrame
      eyebrow="Parte lúdica"
      title="Reto del tema"
      description={`${section.kicker} · Tema ${topicIndex + 1} de ${topicCount}`}
      tone="accent"
    >
      <div className="topic-scene">
        <div className="topic-hero-card">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                  <Gamepad2 className="h-5 w-5" />
                </span>
                <div className="flex flex-wrap gap-2">
                  <span className="presentation-chip">{topic.code}</span>
                  <span className="presentation-chip">{topic.playful.title}</span>
                </div>
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.06em] sm:text-4xl">
                {topic.title}
              </h2>
              <p className="muted-copy mt-4 max-w-4xl leading-8">
                {topic.playful.description}
              </p>
            </div>

            <div className="quiz-score-card">
              <span className="eyebrow">Puntaje</span>
              <p className="mt-2 text-3xl font-bold tracking-[-0.05em]">
                {score}/{quiz.length}
              </p>
            </div>
          </div>
        </div>

        <article className="topic-quiz-card">
          {finished ? (
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                  <Trophy className="h-5 w-5" />
                </span>
                <div>
                  <p className="eyebrow">Reto completado</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em]">
                    {score === quiz.length
                      ? 'Dominio completo'
                      : score >= 2
                        ? 'Buen avance'
                        : 'Sigue practicando'}
                  </h3>
                </div>
              </div>
              <p className="muted-copy mt-4 leading-8">
                Resolviste {score} de {quiz.length} preguntas correctamente.
                Ya puedes continuar con el siguiente tema.
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="eyebrow">Pregunta {questionIndex + 1}</p>
                <div className="flex gap-1.5">
                  {quiz.map((question, index) => (
                    <span
                      key={question.prompt}
                      className={`quiz-progress-dot ${
                        index <= questionIndex ? 'quiz-progress-dot-active' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>

              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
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

              {selectedAnswer !== null ? (
                <div className="mt-5 flex flex-col gap-4 rounded-[24px] bg-[var(--surface-strong)] p-4 sm:flex-row sm:items-center sm:justify-between">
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

                  {questionIndex < quiz.length - 1 ? (
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="focus-ring rounded-full bg-[var(--text-primary)] px-5 py-3 text-sm font-semibold text-[var(--bg)]"
                    >
                      Siguiente pregunta
                    </button>
                  ) : null}
                </div>
              ) : null}
            </>
          )}
        </article>
      </div>
    </SlideFrame>
  )
}

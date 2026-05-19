import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, XCircle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { quizQuestions } from '../data/quizQuestions'
import { useGameStore } from '../store/useGameStore'

export function QuizModal() {
  const quizOpen = useGameStore((state) => state.quizOpen)
  const answerQuestion = useGameStore((state) => state.answerQuestion)
  const setQuizOpen = useGameStore((state) => state.setQuizOpen)
  const setPhase = useGameStore((state) => state.setPhase)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)

  const question = quizQuestions[currentIndex]
  const isCorrect = selected === question.answer
  const isLast = currentIndex === quizQuestions.length - 1
  const progress = useMemo(
    () => ((currentIndex + (selected ? 1 : 0)) / quizQuestions.length) * 100,
    [currentIndex, selected],
  )

  const handleSelect = (option: string) => {
    if (selected) return
    setSelected(option)
    answerQuestion(option === question.answer)
  }

  const handleNext = () => {
    if (!selected) return
    if (isLast) {
      setQuizOpen(false)
      setCurrentIndex(0)
      setSelected(null)
      setPhase('company')
      return
    }
    setCurrentIndex((index) => index + 1)
    setSelected(null)
  }

  return (
    <AnimatePresence>
      {quizOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
        >
          <motion.section
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            className="w-[min(94vw,720px)] rounded-[28px] border border-white/10 bg-slate-950/95 p-5 text-white shadow-2xl sm:p-6"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-orange-300">
                  Misión práctica
                </p>
                <h2 className="mt-1 text-xl font-bold">Bodega del barrio</h2>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-300">
                {currentIndex + 1}/{quizQuestions.length}
              </span>
            </div>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-300 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="dialogue-text mt-6 text-lg font-semibold leading-8">{question.prompt}</p>

            <div className="mt-5 grid gap-3">
              {question.options.map((option) => {
                const active = selected === option
                const correctOption = selected && option === question.answer
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleSelect(option)}
                    className={`rounded-2xl border px-4 py-4 text-left transition ${
                      correctOption
                        ? 'border-emerald-300 bg-emerald-400/20'
                        : active
                          ? 'border-rose-300 bg-rose-400/20'
                          : 'border-white/10 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    {option}
                  </button>
                )
              })}
            </div>

            {selected ? (
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center gap-2 font-semibold">
                  {isCorrect ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                  ) : (
                    <XCircle className="h-5 w-5 text-rose-300" />
                  )}
                  {isCorrect ? 'Correcto' : 'Revisa la idea'}
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-300">{question.explanation}</p>
              </div>
            ) : null}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                disabled={!selected}
                className="rounded-full bg-orange-400 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-orange-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isLast ? 'Ir a la empresa' : 'Siguiente pregunta'}
              </button>
            </div>
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

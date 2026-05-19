import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, RotateCcw, X } from 'lucide-react'
import { courseUnits } from '../data/courseTopics'
import { quizQuestions } from '../data/quizQuestions'
import { useGameStore } from '../store/useGameStore'

export function ProgressPanel() {
  const phase = useGameStore((state) => state.phase)
  const points = useGameStore((state) => state.points)
  const correctAnswers = useGameStore((state) => state.correctAnswers)
  const menuOpen = useGameStore((state) => state.menuOpen)
  const setMenuOpen = useGameStore((state) => state.setMenuOpen)
  const setPdfOpen = useGameStore((state) => state.setPdfOpen)
  const resetGame = useGameStore((state) => state.resetGame)

  const summaryOpen = phase === 'summary'
  const visible = menuOpen || summaryOpen
  const topics = courseUnits.flatMap((unit) => unit.topics)

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
        >
          <motion.section
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            className="w-[min(94vw,820px)] overflow-hidden rounded-[30px] border border-white/10 bg-slate-950/95 text-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 p-5 sm:p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-orange-300">
                  {summaryOpen ? 'Misión completada' : 'Menú de progreso'}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight">
                  {summaryOpen
                    ? 'Has completado la misión.'
                    : 'Tu avance en la aventura'}
                </h2>
              </div>
              {!summaryOpen ? (
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/15"
                  aria-label="Cerrar menú"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>

            <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                {summaryOpen ? (
                  <p className="dialogue-text text-base leading-7 text-slate-200">
                    Has completado la misión. Ahora entiendes cómo la contabilidad gerencial ayuda a tomar decisiones en negocios reales.
                  </p>
                ) : (
                  <p className="text-sm leading-6 text-slate-300">
                    Revisa los temas vistos y tu progreso antes de continuar con la siguiente escena.
                  </p>
                )}

                <div className="mt-5 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                  <StatCard label="Puntaje obtenido" value={`${points} pts`} />
                  <StatCard label="Preguntas correctas" value={`${correctAnswers}/${quizQuestions.length}`} />
                  <StatCard label="Temas vistos" value={`${topics.length}`} />
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setPdfOpen(true)}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 font-semibold transition hover:bg-white/15"
                  >
                    <BookOpen className="h-4 w-4" />
                    Abrir PDF
                  </button>
                  {summaryOpen ? (
                    <button
                      type="button"
                      onClick={resetGame}
                      className="inline-flex items-center gap-2 rounded-full bg-orange-400 px-4 py-2.5 font-semibold text-slate-950 transition hover:bg-orange-300"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Volver a jugar
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="rounded-[24px] border border-white/10 bg-white/5 p-4 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-300">
                  Temas vistos
                </p>
                <div className="mt-4 grid gap-4">
                  {courseUnits.map((unit) => (
                    <section key={unit.id}>
                      <h3 className="font-semibold text-white">{unit.title}</h3>
                      <ul className="mt-2 grid gap-2 text-sm leading-6 text-slate-300">
                        {unit.topics.map((topic) => (
                          <li key={topic}>{topic}</li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

type StatCardProps = {
  label: string
  value: string
}

function StatCard({ label, value }: StatCardProps) {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mt-2 text-xl font-bold">{value}</p>
    </article>
  )
}

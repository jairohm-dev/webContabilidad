import { BookOpen, Menu } from 'lucide-react'
import { courseUnits } from '../data/courseTopics'
import { quizQuestions } from '../data/quizQuestions'
import { useGameStore } from '../store/useGameStore'

export function GameHUD() {
  const phase = useGameStore((state) => state.phase)
  const points = useGameStore((state) => state.points)
  const answeredQuestions = useGameStore((state) => state.answeredQuestions)
  const setPdfOpen = useGameStore((state) => state.setPdfOpen)
  const setMenuOpen = useGameStore((state) => state.setMenuOpen)

  const phaseIndex = ['intro', 'classroom', 'market', 'company', 'summary'].indexOf(phase)
  const progress = Math.max(0, Math.min(100, (phaseIndex / 4) * 100))
  const topicCount = courseUnits.reduce((total, unit) => total + unit.topics.length, 0)

  return (
    <header className="pointer-events-auto absolute left-4 right-4 top-4 z-20 rounded-3xl border border-white/10 bg-slate-950/70 p-4 text-white shadow-2xl backdrop-blur-xl lg:left-6 lg:right-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-orange-300">
            Decisiones Financieras
          </p>
          <h1 className="text-lg font-bold tracking-tight sm:text-xl">
            Aventura Contable
          </h1>
        </div>

        <div className="grid flex-1 gap-2 lg:max-w-xl">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Progreso del estudiante</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-300 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-slate-300">
            <span>{points} puntos</span>
            <span>·</span>
            <span>{answeredQuestions}/{quizQuestions.length} preguntas</span>
            <span>·</span>
            <span>{topicCount} temas</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPdfOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium transition hover:bg-white/15"
          >
            <BookOpen className="h-4 w-4" />
            PDF
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 transition hover:bg-white/15"
            aria-label="Abrir menú"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  )
}

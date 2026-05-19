import { motion } from 'framer-motion'
import type { GameWeek } from '../../data/gameWeeksData'
import { Portrait } from './Portrait'
import { asset } from '../../utils/asset'

type ClassroomStageProps = {
  focusBoard?: boolean
  week?: GameWeek
}

export function ClassroomStage({
  focusBoard = false,
  week,
}: ClassroomStageProps) {
  const theoryPoints = week?.theory?.points ?? []

  return (
    <div className={`vn-classroom-stage ${focusBoard ? 'is-focused' : ''}`}>
      <img
        className="vn-classroom-stage-bg"
        src={asset('/novel/backgrounds/classroom-pov.webp')}
        alt=""
        aria-hidden="true"
      />

      <div className="vn-classroom-stage-vignette" />

      <div className="vn-css-board" aria-hidden="true">
        <div className="vn-css-board-frame">
          <div className="vn-css-board-surface">
            <p className="vn-day-board-course">Curso: Contabilidad Gerencial</p>
            <p className="vn-day-board-meta">
              {week ? `${week.unit} · Semana ${week.weekNumber}` : 'Clase'}
            </p>
            <h2 className="vn-day-board-title">
              {week?.title ?? 'Tema del día'}
            </h2>
            <p className="vn-day-board-summary">
              {week?.summary ??
                'La clase de hoy aparecerá aquí cuando inicie el capítulo.'}
            </p>

            {theoryPoints.length ? (
              <ul className="vn-day-board-list">
                {theoryPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            ) : null}

            {week?.formula ? (
              <p className="vn-day-board-formula">{week.formula}</p>
            ) : null}
          </div>
        </div>
      </div>

      <motion.div
        className="vn-professor-stage"
        initial={{ opacity: 0, x: 34, y: 18 }}
        animate={{
          opacity: focusBoard ? 0.35 : 1,
          x: focusBoard ? 90 : 0,
          y: focusBoard ? 8 : [0, -8, 0],
        }}
        transition={{
          opacity: { duration: 0.45 },
          x: { duration: 0.7, ease: 'easeInOut' },
          y: focusBoard
            ? { duration: 0.7, ease: 'easeInOut' }
            : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <Portrait speaker="profesor" mood="neutral" />
      </motion.div>
    </div>
  )
}

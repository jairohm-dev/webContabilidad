import { House, MoonStar, SunMedium, X } from 'lucide-react'
import { gameCourseUnits } from '../../data/gameWeeksData'
import type { Theme } from '../../hooks/useTheme'

type Props = {
  open: boolean
  activeTopicCode: string | null
  theme: Theme
  onOpen: () => void
  onClose: () => void
  onSelectTopic: (topicCode: string) => void
  onToggleTheme: (origin: { x: number; y: number }) => void
  onExit: () => void
}

export function GameNavigator({
  open,
  activeTopicCode,
  theme,
  onOpen,
  onClose,
  onSelectTopic,
  onToggleTheme,
  onExit,
}: Props) {
  return (
    <>
      <div
        className="vn-navigator-hotspot"
        onMouseEnter={onOpen}
        aria-hidden="true"
      />

      <aside
        className={`vn-navigator ${open ? 'vn-navigator-open' : ''}`}
        onMouseEnter={onOpen}
        onMouseLeave={onClose}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="vn-navigator-head">
          <div>
            <p className="vn-navigator-eyebrow">Temario</p>
            <p className="vn-navigator-title">Carrera Contable</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="vn-navigator-close"
            aria-label="Cerrar temario"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="vn-navigator-actions">
          <button type="button" onClick={onExit} className="vn-navigator-action">
            <House className="h-4 w-4" />
            Índice
          </button>

          <button
            type="button"
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect()
              onToggleTheme({
                x: rect.left + rect.width / 2,
                y: rect.top + rect.height / 2,
              })
            }}
            className="vn-navigator-action"
          >
            {theme === 'light' ? (
              <MoonStar className="h-4 w-4" />
            ) : (
              <SunMedium className="h-4 w-4" />
            )}
            {theme === 'light' ? 'Modo oscuro' : 'Modo claro'}
          </button>
        </div>

        <div className="vn-navigator-scroll">
          {gameCourseUnits.map((unit) => (
            <section key={unit.id} className="vn-navigator-section">
              <p className="vn-navigator-eyebrow">{unit.title}</p>

              <div className="vn-navigator-topics">
                {unit.weeks.map((week) => {
                  const isActive = week.id === activeTopicCode

                  return (
                    <button
                      key={week.id}
                      type="button"
                      onClick={() => onSelectTopic(week.id)}
                      className={`vn-topic-jump ${isActive ? 'is-active' : ''} ${
                        week.available ? '' : 'is-pending'
                      }`}
                      disabled={!week.available}
                    >
                      <span>Semana {week.weekNumber}</span>
                      <strong>{week.title}</strong>
                      {!week.available ? (
                        <em>Pendiente de material</em>
                      ) : week.materials?.length ? (
                        <em>
                          {week.materials
                            .map((material) => material.label)
                            .join(' · ')}
                        </em>
                      ) : null}
                    </button>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      </aside>
    </>
  )
}

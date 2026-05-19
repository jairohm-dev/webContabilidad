import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { presentationUnits } from '../../data/presentationWeeksData'

type TopicNavigatorProps = {
  open: boolean
  currentWeekId: string | null
  onSelectWeek: (weekId: string) => void
  onOpen: () => void
  onClose: () => void
}

export function TopicNavigator({
  open,
  currentWeekId,
  onSelectWeek,
  onOpen,
  onClose,
}: TopicNavigatorProps) {
  const navigatorRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null
      const element = event.target as Element | null

      if (
        !target ||
        navigatorRef.current?.contains(target) ||
        element?.closest('[data-topic-navigator-trigger]')
      ) {
        return
      }

      onClose()
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [onClose, open])

  return (
    <>
      <div
        className="topic-navigator-hotspot hidden lg:block"
        onMouseEnter={onOpen}
      />

      <aside
        ref={navigatorRef}
        className={`topic-navigator ${open ? 'topic-navigator-open' : ''}`}
        onMouseEnter={onOpen}
        onMouseLeave={onClose}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="eyebrow">Temario</p>
            <p className="mt-1 text-sm font-semibold">Ir a una semana</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface-muted)] lg:hidden"
            aria-label="Cerrar temario"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="contained-scroll mt-5 min-h-0 flex-1 space-y-5 overflow-y-auto pr-1">
          {presentationUnits.map((unit) => (
            <section key={unit.id}>
              <p className="eyebrow">{unit.label}</p>
              <div className="mt-3 space-y-2">
                {unit.weeks.map((week) => {
                  const isActive = week.id === currentWeekId

                  return (
                    <button
                      key={week.id}
                      type="button"
                      onClick={() => onSelectWeek(week.id)}
                      className={`focus-ring topic-jump-card w-full rounded-[22px] p-3 text-left transition ${
                        isActive ? 'topic-jump-card-active' : ''
                      }`}
                    >
                      <p className="text-xs font-bold text-[var(--accent-strong)]">
                        {week.label}
                      </p>
                      <p className="mt-1 text-sm font-semibold leading-5">
                        {week.title}
                      </p>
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

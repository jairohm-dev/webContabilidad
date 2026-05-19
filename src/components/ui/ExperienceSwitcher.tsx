import { motion } from 'framer-motion'
import { Gamepad2, House, Presentation, School } from 'lucide-react'
import type { ExperienceId } from '../../pages/ExperienceHubPage'

type ExperienceSwitcherProps = {
  current: ExperienceId
  onSelect: (experience: ExperienceId) => void
  onExitToHub: () => void
}

const items: Array<{
  id: ExperienceId
  label: string
  icon: typeof School
}> = [
  { id: 'classroom', label: 'Aula', icon: School },
  { id: 'presentation', label: 'Presentación', icon: Presentation },
  { id: 'game', label: 'Juego', icon: Gamepad2 },
]

export function ExperienceSwitcher({
  current,
  onSelect,
  onExitToHub,
}: ExperienceSwitcherProps) {
  return (
    <motion.div
      className="experience-switcher"
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 60, opacity: 0 }}
      transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        type="button"
        onClick={onExitToHub}
        className="experience-switcher-item focus-ring"
        aria-label="Volver al inicio"
      >
        <House className="h-4 w-4" />
        <span className="hidden sm:inline">Inicio</span>
      </button>

      {items.map((item) => {
        const isActive = item.id === current
        const Icon = item.icon

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              if (!isActive) onSelect(item.id)
            }}
            className={`experience-switcher-item focus-ring ${
              isActive ? 'experience-switcher-item-active' : ''
            }`}
            aria-pressed={isActive}
          >
            {isActive ? (
              <motion.span
                layoutId="experience-switcher-bubble"
                className="experience-switcher-bubble"
                transition={{
                  type: 'spring',
                  stiffness: 360,
                  damping: 30,
                }}
              />
            ) : null}
            <Icon className="h-4 w-4 relative z-10" />
            <span className="relative z-10 hidden sm:inline">
              {item.label}
            </span>
          </button>
        )
      })}
    </motion.div>
  )
}

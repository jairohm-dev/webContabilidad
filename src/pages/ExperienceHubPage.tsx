import {
  ArrowRight,
  ArrowUpRight,
  Gamepad2,
  Presentation,
  School,
  Sparkles,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { ThemeToggle } from '../components/theme/ThemeToggle'
import { AmbientCanvas } from '../components/ui/AmbientCanvas'
import { portfolioData } from '../data/portfolioData'
import type { Theme } from '../hooks/useTheme'

export type ExperienceId = 'classroom' | 'presentation' | 'game'

type ExperienceHubPageProps = {
  theme: Theme
  onToggleTheme: (origin: { x: number; y: number }) => void
  onSelectExperience: (experience: ExperienceId) => void
}

type ExperienceCard = {
  id: ExperienceId
  title: string
  tag: string
  description: string
  icon: typeof School
  glowClass: string
}

const experiences: ExperienceCard[] = [
  {
    id: 'classroom',
    title: 'Aula virtual',
    tag: 'Explorar',
    description:
      'Mapa del curso, unidades, recursos y progreso del estudiante en una plataforma navegable.',
    icon: School,
    glowClass: 'hub-card-classroom',
  },
  {
    id: 'presentation',
    title: 'Presentación',
    tag: 'Exponer',
    description:
      'Flujo cinematográfico de slides con teoría, práctica y PDF contextual para sustentar en clase.',
    icon: Presentation,
    glowClass: 'hub-card-presentation',
  },
  {
    id: 'game',
    title: 'Videojuego',
    tag: 'Jugar',
    description:
      'Una novela interactiva con misiones, decisiones y mini-quizzes para aprender jugando.',
    icon: Gamepad2,
    glowClass: 'hub-card-game',
  },
]

const cardEntrance = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  }),
}

export function ExperienceHubPage({
  theme,
  onToggleTheme,
  onSelectExperience,
}: ExperienceHubPageProps) {
  const topicCount = portfolioData.sections.reduce(
    (total, section) => total + section.topics.length,
    0,
  )

  return (
    <main className="hub-stage">
      <AmbientCanvas variant="hub" intensity="medium" />
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />

      <div className="hub-container">
        <motion.nav
          className="hub-nav"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="hub-brand">
            <span className="hub-brand-mark">CG</span>
            <span className="text-sm sm:text-base">
              Contabilidad Gerencial
            </span>
          </div>
          <div className="hub-nav-meta">
            <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-[var(--accent-strong)]" />
            Unidades I · II
          </div>
        </motion.nav>

        <section className="hub-hero">
          <div>
            <motion.span
              className="hub-eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.45 }}
            >
              <Sparkles className="h-3 w-3" />
              Una sola experiencia
            </motion.span>

            <motion.h1
              className="hub-headline"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: 'easeOut' }}
            >
              Tres modos.{' '}
              <span className="hub-headline-accent">Un mismo curso.</span>
            </motion.h1>

            <motion.p
              className="hub-lede"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.55 }}
            >
              Aula, presentación y videojuego compartiendo el mismo contenido
              de Contabilidad Gerencial. Cambia entre ellos en cualquier momento
              sin perder el hilo del tema.
            </motion.p>

            <motion.div
              className="hub-cta-row"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.5 }}
            >
              <button
                type="button"
                onClick={() => onSelectExperience('presentation')}
                className="hub-cta-primary focus-ring"
              >
                Iniciar presentación
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectExperience('classroom')}
                className="hub-cta-secondary focus-ring"
              >
                Explorar aula virtual
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </motion.div>

            <motion.div
              className="hub-stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.6 }}
            >
              <HubStat
                value={String(portfolioData.sections.length).padStart(2, '0')}
                label="Unidades"
              />
              <HubStat
                value={String(topicCount).padStart(2, '0')}
                label="Temas"
              />
              <HubStat value="03" label="Modos de estudio" />
              <HubStat value="∞" label="Combinaciones" />
            </motion.div>
          </div>

          <div className="hub-cards">
            {experiences.map((experience, index) => (
              <motion.button
                key={experience.id}
                type="button"
                onClick={() => onSelectExperience(experience.id)}
                className={`hub-card focus-ring ${experience.glowClass}`}
                custom={0.35 + index * 0.12}
                variants={cardEntrance}
                initial="hidden"
                animate="show"
                whileHover={{ y: -3 }}
              >
                <div className="flex items-center gap-3">
                  <span className="hub-card-icon">
                    <experience.icon className="h-5 w-5" />
                  </span>
                  <span className="hub-card-tag">{experience.tag}</span>
                </div>
                <h2 className="hub-card-title">{experience.title}</h2>
                <p className="hub-card-summary">{experience.description}</p>
                <span className="hub-card-arrow">
                  Entrar
                  <ArrowRight className="h-4 w-4" />
                </span>
              </motion.button>
            ))}
          </div>
        </section>

        <motion.div
          className="hub-divider"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          Recorrido
        </motion.div>

        <motion.p
          className="display-serif text-xl sm:text-2xl lg:text-3xl text-[var(--text-secondary)] leading-relaxed max-w-3xl"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.7 }}
        >
          "La información financiera adquiere valor cuando ayuda a actuar con
          criterio."
        </motion.p>
      </div>
    </main>
  )
}

type HubStatProps = {
  value: string
  label: string
}

function HubStat({ value, label }: HubStatProps) {
  return (
    <div className="hub-stat-block">
      <span className="hub-stat-value">{value}</span>
      <span className="hub-stat-label">{label}</span>
    </div>
  )
}

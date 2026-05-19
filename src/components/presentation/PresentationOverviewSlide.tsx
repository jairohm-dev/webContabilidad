import { BookOpen, FileText, UsersRound } from 'lucide-react'
import { presentationUnits } from '../../data/presentationWeeksData'
import { SlideFrame } from './SlideFrame'

export function PresentationOverviewSlide() {
  return (
    <SlideFrame
      eyebrow="Presentación"
      title="Cómo se recorre"
      accentTitle="el curso completo."
      description="Las dos unidades se recorren semana por semana: teoría apoyada en el PDF original y práctica convertida en minijuego."
    >
      <div className="grid h-full gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="slide-panel rounded-[30px] p-5 sm:p-6">
          <p className="text-sm font-semibold">Unidades revisadas</p>
          <div className="mt-5 space-y-4">
            {presentationUnits.map((unit, index) => (
              <article
                key={unit.id}
                className="overview-unit-card rounded-[26px] bg-[var(--surface-muted)] p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="slide-index">0{index + 1}</span>
                  <div>
                    <p className="eyebrow">{unit.label}</p>
                    <h2 className="mt-2 text-lg font-semibold">
                      {unit.title}
                    </h2>
                  </div>
                </div>
                <p className="muted-copy mt-3 leading-7">{unit.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {unit.weeks.map((week) => (
                    <span key={week.id} className="presentation-chip">
                      {week.label}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <LearningModeCard
            icon={BookOpen}
            title="Teoría"
            description="Puntos clave visibles junto al PDF original."
          />
          <LearningModeCard
            icon={FileText}
            title="PDF expandible"
            description="Vista lateral por defecto y modal para leer a pantalla grande."
          />
          <LearningModeCard
            icon={UsersRound}
            title="Práctica narrativa"
            description="Ayuda a María y a otros personajes con los ejercicios reales."
          />
        </div>
      </div>
    </SlideFrame>
  )
}

type LearningModeCardProps = {
  icon: typeof BookOpen
  title: string
  description: string
}

function LearningModeCard({
  icon: Icon,
  title,
  description,
}: LearningModeCardProps) {
  return (
    <article className="slide-panel flex items-center gap-4 rounded-[28px] p-5">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="muted-copy mt-1">{description}</p>
      </div>
    </article>
  )
}

import { ArrowRight, BookOpenCheck, Sparkles } from 'lucide-react'

type PortfolioHeroProps = {
  title: string
  subtitle: string
  summary: string
  objective: string
  focusAreas: string[]
  unitCount: number
  topicCount: number
  onExplore: () => void
}

export function PortfolioHero({
  title,
  subtitle,
  summary,
  objective,
  focusAreas,
  unitCount,
  topicCount,
  onExplore,
}: PortfolioHeroProps) {
  return (
    <section className="exhibit-hero overflow-hidden rounded-[34px] p-5 sm:p-7">
      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_420px] xl:items-center">
        <div>
          <span className="eyebrow inline-flex items-center gap-2 rounded-full bg-[var(--surface-muted)] px-3 py-2">
            <Sparkles className="h-3.5 w-3.5" />
            {subtitle}
          </span>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-[-0.07em] sm:text-6xl">
            {title}
          </h1>
          <p className="muted-copy mt-5 max-w-3xl text-base leading-8">{summary}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExplore}
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-3 text-sm font-semibold text-[var(--bg)] transition hover:-translate-y-0.5"
            >
              Iniciar recorrido
              <ArrowRight className="h-4 w-4" />
            </button>
            <div className="flex flex-wrap gap-2">
              {focusAreas.slice(0, 3).map((area) => (
                <span key={area} className="atlas-pill">
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-7 grid max-w-2xl gap-3 sm:grid-cols-3">
            <StatCard value={String(unitCount)} label="unidades" />
            <StatCard value={String(topicCount)} label="temas" />
            <StatCard value="3" label="formas de aprender" />
          </div>
        </div>

        <aside className="hero-orbit relative min-h-[410px] overflow-hidden rounded-[30px] p-5">
          <div className="hero-orbit-ring hero-orbit-ring-one" />
          <div className="hero-orbit-ring hero-orbit-ring-two" />
          <div className="hero-orbit-core">
            <BookOpenCheck className="h-7 w-7" />
            <span>Contabilidad</span>
          </div>
          <div className="hero-orbit-node hero-orbit-node-theory">
            <span>01</span>
            Teórica
          </div>
          <div className="hero-orbit-node hero-orbit-node-practice">
            <span>02</span>
            Práctica
          </div>
          <div className="hero-orbit-node hero-orbit-node-playful">
            <span>03</span>
            Lúdica
          </div>
          <div className="hero-objective">
            <p className="eyebrow">Objetivo</p>
            <p className="mt-3 text-sm leading-7">{objective}</p>
          </div>
        </aside>
      </div>
    </section>
  )
}

type StatCardProps = {
  value: string
  label: string
}

function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="stat-pulse rounded-[24px] px-4 py-3">
      <p className="text-2xl font-bold tracking-[-0.04em]">{value}</p>
      <p className="muted-copy mt-1 text-sm">{label}</p>
    </div>
  )
}

import { ArrowRight } from 'lucide-react'
import type { PortfolioSection } from '../../data/portfolioData'

type UnitPreviewGridProps = {
  sections: PortfolioSection[]
  onSelect: (sectionId: string) => void
}

export function UnitPreviewGrid({
  sections,
  onSelect,
}: UnitPreviewGridProps) {
  return (
    <section className="space-y-4">
      <div>
        <p className="eyebrow">Unidades revisadas</p>
        <h2 className="section-title mt-2">
          Contenido organizado por unidad
        </h2>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {sections.map((section, index) => (
          <button
            key={section.id}
            type="button"
            onClick={() => onSelect(section.id)}
            className="unit-portal focus-ring group rounded-[32px] p-5 text-left transition hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <span className="portal-index">0{index + 1}</span>
              <div className={`h-1.5 w-24 rounded-full bg-gradient-to-r ${section.accent}`} />
            </div>
            <div className="mt-8 flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">{section.kicker}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
                  {section.title}
                </h3>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)] transition group-hover:translate-x-1">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
            <p className="muted-copy mt-4 leading-7">{section.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {section.topics.slice(0, 3).map((topic) => (
                <span
                  key={topic.code}
                  className="rounded-full bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-medium"
                >
                  {topic.code} · {topic.title}
                </span>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-[var(--text-muted)]">
              <span className="atlas-pill">
                Teórica
              </span>
              <span className="atlas-pill">
                Práctica
              </span>
              <span className="atlas-pill">
                Lúdica
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}

import { BarChart3, Compass, Lightbulb } from 'lucide-react'

const steps = [
  {
    title: 'Información financiera',
    description:
      'Diferencias entre contabilidad financiera, de costos y gerencial.',
    icon: Compass,
  },
  {
    title: 'Comportamiento de costos',
    description:
      'Costos estándar, variables, fijos y desviaciones frente a lo previsto.',
    icon: BarChart3,
  },
  {
    title: 'Decisiones operativas',
    description:
      'Modelo costo-volumen-utilidad y costos relevantes de corto plazo.',
    icon: Lightbulb,
  },
]

export function PresentationFlow() {
  return (
    <section className="space-y-4">
      <div>
        <p className="eyebrow">Ejes de estudio</p>
        <h2 className="section-title mt-2">
          Tres ideas presentes en ambas unidades
        </h2>
      </div>

      <div className="decision-ribbon grid gap-4 lg:grid-cols-3">
        {steps.map(({ title, description, icon: Icon }, index) => (
          <article key={title} className="decision-card rounded-[28px] p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                <Icon className="h-5 w-5" />
              </span>
              <span className="muted-copy text-sm font-semibold">
                0{index + 1}
              </span>
            </div>
            <h3 className="mt-5 text-xl font-semibold">{title}</h3>
            <p className="muted-copy mt-3 leading-7">{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

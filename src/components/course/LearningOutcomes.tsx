import { Brain, Calculator, ChartSpline, ShieldCheck } from 'lucide-react'

const outcomes = [
  {
    title: 'Interpretar',
    description:
      'Leer información financiera para apoyar decisiones gerenciales.',
    icon: Brain,
  },
  {
    title: 'Calcular',
    description:
      'Distinguir costos variables, fijos y desviaciones relevantes.',
    icon: Calculator,
  },
  {
    title: 'Modelar',
    description:
      'Usar costo-volumen-utilidad para anticipar escenarios.',
    icon: ChartSpline,
  },
  {
    title: 'Decidir',
    description:
      'Elegir con criterio usando costos relevantes y objetivos claros.',
    icon: ShieldCheck,
  },
]

export function LearningOutcomes() {
  return (
    <section className="space-y-4">
      <div>
        <p className="eyebrow">Lo que desarrollarás</p>
        <h2 className="section-title mt-2">
          Aprendizaje visto como capacidades, no solo como temas
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {outcomes.map(({ title, description, icon: Icon }) => (
          <article key={title} className="soft-card rounded-[28px] p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
            <p className="muted-copy mt-2 text-sm leading-6">{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

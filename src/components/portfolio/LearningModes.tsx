import { BookOpen, Calculator, Gamepad2 } from 'lucide-react'

const modes = [
  {
    title: 'Teórica',
    description:
      'Conceptos, definiciones y relaciones necesarias para comprender cada tema.',
    icon: BookOpen,
  },
  {
    title: 'Práctica',
    description:
      'Ejercicios, cálculos y casos breves para aplicar lo revisado en clase.',
    icon: Calculator,
  },
  {
    title: 'Lúdica',
    description:
      'Actividades visuales para reforzar conceptos de manera más dinámica.',
    icon: Gamepad2,
  },
]

export function LearningModes() {
  return (
    <section className="space-y-4">
      <div>
        <p className="eyebrow">Estructura por tema</p>
        <h2 className="section-title mt-2">
          Cada tema se trabaja en tres partes
        </h2>
      </div>

      <div className="learning-triptych grid gap-4 lg:grid-cols-3">
        {modes.map(({ title, description, icon: Icon }, index) => (
          <article key={title} className="mode-panel rounded-[30px] p-5">
            <div className="flex items-start justify-between gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                <Icon className="h-5 w-5" />
              </span>
              <span className="muted-copy text-sm font-bold">0{index + 1}</span>
            </div>
            <h3 className="mt-8 text-2xl font-semibold tracking-[-0.04em]">
              {title}
            </h3>
            <p className="muted-copy mt-3 leading-7">{description}</p>
            <div className="mt-5 h-px w-full bg-[var(--border)]" />
            <p className="mt-4 text-sm font-medium">
              {title === 'Teórica'
                ? 'Comprender'
                : title === 'Práctica'
                  ? 'Aplicar'
                  : 'Explorar'}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

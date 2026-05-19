import { CheckCircle2 } from 'lucide-react'
import { presentationSynthesis } from '../../data/presentationWeeksData'
import { SlideFrame } from './SlideFrame'

export function ClosingSlide() {
  return (
    <SlideFrame
      eyebrow="Cierre"
      title="De la teoría"
      accentTitle="a la decisión."
      description="Las dos unidades quedan conectadas por una misma idea: calcular mejor para decidir mejor."
    >
      <div className="grid h-full gap-4 lg:grid-cols-[1fr_0.85fr]">
        <div className="slide-panel rounded-[32px] p-5 sm:p-6">
          <p className="text-sm font-semibold">Ideas finales</p>
          <div className="mt-5 space-y-3">
            {presentationSynthesis.map((item) => (
              <article
                key={item}
                className="closing-synthesis-card flex gap-3 rounded-[24px] bg-[var(--surface-muted)] p-4"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-strong)]" />
                <p className="leading-7">{item}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="closing-quote rounded-[32px] p-5 sm:p-6">
          <p className="eyebrow">Conclusión</p>
          <p className="display-serif mt-5 text-2xl leading-snug text-[var(--text-primary)] sm:text-3xl">
            "La contabilidad gerencial no solo explica cifras; convierte los
            números en decisiones."
          </p>
        </div>
      </div>
    </SlideFrame>
  )
}

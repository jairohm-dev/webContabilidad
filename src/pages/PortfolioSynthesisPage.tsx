import { ConceptComparison } from '../components/portfolio/ConceptComparison'
import { SynthesisMap } from '../components/portfolio/SynthesisMap'
import { portfolioData } from '../data/portfolioData'

export function PortfolioSynthesisPage() {
  return (
    <>
      <SynthesisMap items={portfolioData.synthesis} />
      <ConceptComparison comparisons={portfolioData.comparisons} />
      <section className="closing-stage overflow-hidden rounded-[34px] p-5 sm:p-7">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px] xl:items-end">
          <div>
            <p className="eyebrow">Conclusión</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.06em]">
              Qué dejan en conjunto las dos unidades
            </h2>
            <p className="muted-copy mt-4 max-w-4xl leading-8">
              La contabilidad gerencial no se limita a registrar costos. También
              permite comparar lo real con lo esperado, entender cómo cambian los
              resultados y evaluar decisiones sobre precios, volumen y estructura
              de costos.
            </p>
          </div>

          <div className="grid gap-3">
            <span className="closing-chip">Planear</span>
            <span className="closing-chip">Controlar</span>
            <span className="closing-chip">Decidir</span>
          </div>
        </div>
      </section>
    </>
  )
}

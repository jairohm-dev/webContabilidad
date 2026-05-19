import { AnimatePresence, motion } from 'framer-motion'
import { Calculator } from 'lucide-react'
import { useMemo } from 'react'
import { useGameStore } from '../store/useGameStore'

export function FinancialCalculator() {
  const calculatorOpen = useGameStore((state) => state.calculatorOpen)
  const financialInputs = useGameStore((state) => state.financialInputs)
  const updateFinancialInputs = useGameStore((state) => state.updateFinancialInputs)
  const finishGame = useGameStore((state) => state.finishGame)

  const results = useMemo(() => {
    const contributionMargin = financialInputs.salePrice - financialInputs.variableCost
    const breakEven = contributionMargin > 0 ? financialInputs.fixedCosts / contributionMargin : 0
    const estimatedProfit = contributionMargin * financialInputs.unitsSold - financialInputs.fixedCosts
    return { contributionMargin, breakEven, estimatedProfit }
  }, [financialInputs])

  return (
    <AnimatePresence>
      {calculatorOpen ? (
        <motion.section
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          className="pointer-events-auto absolute bottom-4 right-4 top-28 z-20 flex w-[min(92vw,430px)] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/90 text-white shadow-2xl backdrop-blur-xl lg:right-6 lg:top-32"
        >
          <div className="border-b border-white/10 p-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-400/20 text-orange-300">
                <Calculator className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-300">
                  Empresa
                </p>
                <h2 className="text-xl font-bold">Calculadora CVU</h2>
              </div>
            </div>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-5">
            <div className="grid gap-4">
              <NumericField
                label="Precio de venta"
                value={financialInputs.salePrice}
                onChange={(salePrice) => updateFinancialInputs({ salePrice })}
              />
              <NumericField
                label="Costo variable unitario"
                value={financialInputs.variableCost}
                onChange={(variableCost) => updateFinancialInputs({ variableCost })}
              />
              <NumericField
                label="Costos fijos"
                value={financialInputs.fixedCosts}
                onChange={(fixedCosts) => updateFinancialInputs({ fixedCosts })}
              />
              <NumericField
                label="Unidades vendidas"
                value={financialInputs.unitsSold}
                onChange={(unitsSold) => updateFinancialInputs({ unitsSold })}
              />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <ResultCard label="Margen de contribución" value={`S/ ${results.contributionMargin.toFixed(2)}`} />
              <ResultCard label="Punto de equilibrio" value={`${results.breakEven.toFixed(0)} unid.`} />
              <ResultCard label="Utilidad estimada" value={`S/ ${results.estimatedProfit.toFixed(2)}`} />
            </div>
          </div>

          <div className="border-t border-white/10 p-5">
            <button
              type="button"
              onClick={finishGame}
              className="w-full rounded-full bg-orange-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-orange-300"
            >
              Finalizar misión
            </button>
          </div>
        </motion.section>
      ) : null}
    </AnimatePresence>
  )
}

type NumericFieldProps = {
  label: string
  value: number
  onChange: (value: number) => void
}

function NumericField({ label, value, onChange }: NumericFieldProps) {
  return (
    <label className="grid gap-2 text-sm text-slate-300">
      {label}
      <input
        type="number"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-orange-300"
      />
    </label>
  )
}

type ResultCardProps = {
  label: string
  value: string
}

function ResultCard({ label, value }: ResultCardProps) {
  return (
    <article className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mt-2 text-lg font-bold text-white">{value}</p>
    </article>
  )
}

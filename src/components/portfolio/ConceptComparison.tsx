type ConceptComparisonProps = {
  comparisons: Array<{
    left: string
    right: string
    leftPoints: string[]
    rightPoints: string[]
  }>
}

export function ConceptComparison({
  comparisons,
}: ConceptComparisonProps) {
  return (
    <section className="space-y-4">
      <div>
        <p className="eyebrow">Comparaciones básicas</p>
        <h2 className="section-title mt-2">
          Diferencias que conviene tener claras
        </h2>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {comparisons.map((comparison) => (
          <article key={comparison.left} className="comparison-board rounded-[32px] p-5">
            <div className="mb-4 flex items-center justify-center">
              <span className="comparison-vs">vs</span>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <ConceptColumn title={comparison.left} points={comparison.leftPoints} />
              <ConceptColumn title={comparison.right} points={comparison.rightPoints} emphasized />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

type ConceptColumnProps = {
  title: string
  points: string[]
  emphasized?: boolean
}

function ConceptColumn({
  title,
  points,
  emphasized = false,
}: ConceptColumnProps) {
  return (
    <div
      className={`comparison-column rounded-[26px] p-4 ${
        emphasized ? 'comparison-column-accent' : ''
      }`}
    >
      <h3 className="font-semibold">{title}</h3>
      <ul className="mt-4 space-y-3 text-sm leading-6">
        {points.map((point) => (
          <li key={point} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-strong)]" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

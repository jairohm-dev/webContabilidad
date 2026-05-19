type UnitVisualSummaryProps = {
  title: string
  description: string
  items: string[]
  footer: string
}

export function UnitVisualSummary({
  title,
  description,
  items,
  footer,
}: UnitVisualSummaryProps) {
  return (
    <section className="signal-panel rounded-[32px] p-5 sm:p-6">
      <div className="max-w-3xl">
        <p className="eyebrow">Esquema de la unidad</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
          {title}
        </h2>
        <p className="muted-copy mt-3 leading-7">{description}</p>
      </div>

      <div className="signal-track mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item, index) => (
          <article
            key={item}
            className="signal-step relative rounded-[24px] p-4"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-bold text-[var(--accent-strong)]">
              {index + 1}
            </span>
            <p className="mt-4 font-semibold">{item}</p>
            {index < items.length - 1 ? (
              <span className="visual-summary-link hidden xl:block" />
            ) : null}
          </article>
        ))}
      </div>

      <div className="mt-5 rounded-[22px] border border-dashed border-[var(--border-strong)] bg-[var(--surface-muted)] px-4 py-3 text-sm font-medium">
        {footer}
      </div>
    </section>
  )
}

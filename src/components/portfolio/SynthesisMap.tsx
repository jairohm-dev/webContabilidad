type SynthesisMapProps = {
  items: string[]
}

export function SynthesisMap({ items }: SynthesisMapProps) {
  return (
    <section className="space-y-4">
      <div>
        <p className="eyebrow">Relación entre temas</p>
        <h2 className="section-title mt-2">
          Ideas principales de las dos unidades
        </h2>
      </div>

      <div className="synthesis-stage rounded-[34px] p-5 sm:p-6">
        <div className="synthesis-core mx-auto max-w-md rounded-[28px] p-5 text-center">
          <p className="eyebrow">Centro</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
            Datos que se convierten en decisión
          </h3>
        </div>

        <div className="mt-6 grid gap-3 xl:grid-cols-5">
          {items.map((item, index) => (
            <article
              key={item}
              className="synthesis-node relative rounded-[26px] p-4"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-bold text-[var(--accent-strong)]">
                {index + 1}
              </span>
              <p className="mt-4 text-sm leading-7">{item}</p>
              {index < items.length - 1 ? (
                <span className="synthesis-link hidden xl:block" />
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

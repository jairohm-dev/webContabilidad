import { BookOpen, FileText, Maximize2 } from 'lucide-react'
import { Suspense, lazy, useState } from 'react'
import type { PresentationWeek } from '../../data/presentationWeeksData'
import { SlideFrame } from './SlideFrame'

const PdfViewerModal = lazy(() =>
  import('./PdfViewerModal').then((m) => ({ default: m.PdfViewerModal })),
)

type WeekTheorySlideProps = {
  week: PresentationWeek
  weekIndex: number
  weekCount: number
}

export function WeekTheorySlide({
  week,
  weekIndex,
  weekCount,
}: WeekTheorySlideProps) {
  const [pdfOpen, setPdfOpen] = useState(false)

  return (
    <>
      <SlideFrame
        eyebrow="Parte teórica"
        title={`${week.unitLabel} · ${week.label}`}
        accentTitle={week.title}
        description={`Semana ${weekIndex + 1} de ${weekCount} · teoría con el material original a la vista`}
      >
        <div className="theory-presentation-grid">
          <section className="theory-summary-card">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                <BookOpen className="h-5 w-5" />
              </span>
              <div>
                <p className="eyebrow">Puntos importantes</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em]">
                  {week.theory.headline}
                </h2>
              </div>
            </div>

            <p className="muted-copy mt-5 leading-8">{week.theory.intro}</p>

            <div className="mt-5 grid gap-3">
              {week.theory.points.map((point, index) => (
                <article key={point} className="theory-point-card">
                  <span>0{index + 1}</span>
                  <p>{point}</p>
                </article>
              ))}
            </div>

            <div className="mt-5 rounded-[26px] bg-[var(--surface-strong)] p-4">
              <p className="eyebrow">Fórmulas clave</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {week.theory.formulas.map((formula) => (
                  <span key={formula} className="formula-chip">
                    {formula}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="pdf-inline-card">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-[var(--accent-strong)]" />
                  <p className="eyebrow">PDF teórico</p>
                </div>
                <h2 className="mt-2 text-lg font-semibold">{week.title}</h2>
              </div>

              <button
                type="button"
                onClick={() => setPdfOpen(true)}
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-[var(--surface-muted)] px-3 py-2 text-sm font-semibold"
              >
                <Maximize2 className="h-4 w-4" />
                Expandir
              </button>
            </div>

            <div className="mt-4 min-h-0 flex-1 overflow-hidden rounded-[26px] border border-[var(--border)] bg-white">
              <iframe
                title={`PDF teórico de ${week.label}`}
                src={`${week.theoryPdf}#toolbar=0`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full"
              />
            </div>
          </section>
        </div>
      </SlideFrame>

      {pdfOpen ? (
        <Suspense fallback={null}>
          <PdfViewerModal
            open={pdfOpen}
            title={`${week.unitLabel} · ${week.label} · ${week.title}`}
            src={week.theoryPdf}
            onClose={() => setPdfOpen(false)}
          />
        </Suspense>
      ) : null}
    </>
  )
}

import { FileText, X } from 'lucide-react'

type PdfPanelProps = {
  open: boolean
  title: string
  label: string
  src: string
  onClose: () => void
}

export function PdfPanel({
  open,
  title,
  label,
  src,
  onClose,
}: PdfPanelProps) {
  return (
    <aside className={`pdf-panel ${open ? 'pdf-panel-open' : ''}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-[var(--accent-strong)]" />
            <p className="eyebrow">{label}</p>
          </div>
          <h2 className="mt-3 text-lg font-semibold tracking-[-0.03em]">
            {title}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="focus-ring flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface-muted)]"
          aria-label="Cerrar PDF"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 min-h-0 flex-1 overflow-hidden rounded-[24px] border border-[var(--border)] bg-white">
        <iframe
          title="Material de apoyo"
          src={`${src}#toolbar=0`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full"
        />
      </div>
    </aside>
  )
}

import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useGameStore } from '../store/useGameStore'
import { asset } from '../utils/asset'

export function PdfModal() {
  const pdfOpen = useGameStore((state) => state.pdfOpen)
  const setPdfOpen = useGameStore((state) => state.setPdfOpen)

  return (
    <AnimatePresence>
      {pdfOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-auto absolute inset-0 z-30 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
        >
          <motion.section
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="flex h-[min(86vh,820px)] w-[min(94vw,1100px)] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Material del curso
                </p>
                <h2 className="text-lg font-bold text-slate-900">Teoría en PDF</h2>
              </div>
              <button
                type="button"
                onClick={() => setPdfOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
                aria-label="Cerrar PDF"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <iframe
              src={asset('/materials/contabilidad-gerencial.pdf')}
              title="Teoría de Contabilidad Gerencial"
              className="min-h-0 flex-1"
            />
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

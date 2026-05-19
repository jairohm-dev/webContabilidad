import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Gamepad2, X } from 'lucide-react'
import { createPortal } from 'react-dom'

type GameEmbedModalProps = {
  open: boolean
  title: string
  src: string
  onClose: () => void
}

export function GameEmbedModal({
  open,
  title,
  src,
  onClose,
}: GameEmbedModalProps) {
  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pdf-modal-backdrop"
        >
          <motion.section
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 18 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="pdf-modal-shell"
          >
            <header className="flex items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Gamepad2 className="h-4 w-4 text-[var(--accent-strong)]" />
                  <p className="eyebrow">Otro juego</p>
                </div>
                <h2 className="mt-2 truncate text-lg font-semibold">{title}</h2>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={src}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring inline-flex items-center gap-2 rounded-full bg-[var(--surface-muted)] px-3 py-2 text-sm font-semibold"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span className="hidden sm:inline">Abrir en pestaña</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)]"
                  aria-label="Cerrar juego"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            <iframe
              title={title}
              src={src}
              loading="lazy"
              referrerPolicy="no-referrer"
              allow="fullscreen; autoplay; allow-top-navigation-by-user-activation"
              allowFullScreen
              className="min-h-0 flex-1 bg-white"
            />
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}

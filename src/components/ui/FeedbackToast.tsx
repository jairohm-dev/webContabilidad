import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, CloudUpload } from 'lucide-react'
import type { SyncStatus } from '../../hooks/useCourseProgress'

type FeedbackToastProps = {
  message: string | null
  syncStatus: SyncStatus
}

export function FeedbackToast({
  message,
  syncStatus,
}: FeedbackToastProps) {
  return (
    <AnimatePresence>
      {message ? (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="glass-panel fixed left-1/2 top-3 z-[60] flex -translate-x-1/2 items-center gap-3 rounded-full px-4 py-3 text-sm font-medium shadow-[var(--shadow-shell)] sm:top-5"
        >
          {syncStatus === 'saving' ? (
            <CloudUpload className="h-4 w-4 animate-pulse text-[var(--accent-strong)]" />
          ) : (
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          )}
          {message}
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

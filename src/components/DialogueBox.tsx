import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { useGameStore } from '../store/useGameStore'

export function DialogueBox() {
  const dialogueVisible = useGameStore((state) => state.dialogueVisible)
  const dialogueLines = useGameStore((state) => state.dialogueLines)
  const dialogueIndex = useGameStore((state) => state.dialogueIndex)
  const advanceDialogue = useGameStore((state) => state.advanceDialogue)
  const boardFocused = useGameStore((state) => state.boardFocused)
  const focusBoard = useGameStore((state) => state.focusBoard)
  const phase = useGameStore((state) => state.phase)

  const line = dialogueLines[dialogueIndex]

  const handleContinue = () => {
    const isLastLine = dialogueIndex === dialogueLines.length - 1
    advanceDialogue()
    if (phase === 'classroom' && isLastLine && !boardFocused) {
      focusBoard()
    }
  }

  return (
    <AnimatePresence>
      {dialogueVisible && line ? (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 18 }}
          className="pointer-events-auto absolute bottom-5 left-1/2 z-20 w-[min(92vw,860px)] -translate-x-1/2 rounded-[28px] border border-white/10 bg-slate-950/80 p-5 text-white shadow-2xl backdrop-blur-xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-orange-300">
            {line.speaker}
          </p>
          <p className="dialogue-text mt-3 text-base leading-7 sm:text-lg">{line.text}</p>
          <div className="mt-4 flex items-center justify-between gap-4 text-sm text-slate-300">
            <span>
              {dialogueIndex + 1} / {dialogueLines.length}
            </span>
            <button
              type="button"
              onClick={handleContinue}
              className="inline-flex items-center gap-2 rounded-full bg-orange-400 px-4 py-2 font-semibold text-slate-950 transition hover:bg-orange-300"
            >
              Continuar
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

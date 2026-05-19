import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { NovelPlayer } from '../novel/NovelPlayer'
import { SplashScreen } from '../novel/SplashScreen'
import type { Theme } from '../hooks/useTheme'

type Stage = 'splash' | 'novel'

type GamePageProps = {
  theme: Theme
  onToggleTheme: (origin: { x: number; y: number }) => void
  onExit: () => void
}

export function GamePage({
  theme,
  onToggleTheme,
  onExit,
}: GamePageProps) {
  const [stage, setStage] = useState<Stage>('splash')

  return (
    <AnimatePresence mode="wait">
      {stage === 'splash' ? (
        <motion.div
          key="splash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <SplashScreen onStart={() => setStage('novel')} />
        </motion.div>
      ) : (
        <motion.div
          key="novel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <NovelPlayer
            theme={theme}
            onToggleTheme={onToggleTheme}
            onExit={() => onExit()}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

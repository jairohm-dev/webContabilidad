import { motion } from 'framer-motion'
import type { CharacterOnStage, SpeakerId } from '../engine/types'
import { Portrait } from './Portrait'

type StageCharactersProps = {
  cast: CharacterOnStage[]
  activeId?: SpeakerId
}

export function StageCharacters({
  cast,
  activeId,
}: StageCharactersProps) {
  return (
    <div className="vn-characters">
      {cast.map((character, index) => {
        const isActive = character.id === activeId

        return (
          <motion.div
            key={character.id}
            className={`vn-character ${isActive ? '' : 'is-inactive'}`}
            initial={{
              opacity: 0,
              x: character.position === 'left' ? -42 : 42,
              y: 18,
            }}
            animate={{
              opacity: 1,
              x: 0,
              y: isActive ? [0, -8, 0] : 12,
            }}
            transition={{
              opacity: { duration: 0.35, delay: index * 0.08 },
              x: { duration: 0.45, ease: 'easeOut', delay: index * 0.08 },
              y: isActive
                ? { duration: 4, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.45, ease: 'easeOut' },
            }}
          >
            <Portrait speaker={character.id} mood={character.mood} />
          </motion.div>
        )
      })}
    </div>
  )
}

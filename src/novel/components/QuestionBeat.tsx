import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { useState } from 'react'
import type { TopicQuizQuestion } from '../../data/topicQuizData'

type Props = {
  eyebrow: string
  question: TopicQuizQuestion
  onAnswer: (correct: boolean) => void
}

export function QuestionBeat({ eyebrow, question, onAnswer }: Props) {
  const [selected, setSelected] = useState<number | null>(null)

  const handleClick = (i: number) => {
    if (selected !== null) return
    setSelected(i)
    const ok = i === question.answerIndex
    window.setTimeout(() => onAnswer(ok), 1600)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="vn-question"
      onClick={(e) => e.stopPropagation()}
    >
      <p className="vn-q-eyebrow">{eyebrow}</p>
      <p className="vn-q-prompt">«{question.prompt}»</p>

      <div className="vn-q-options">
        {question.options.map((opt, i) => {
          const isSel = selected === i
          const isAns = question.answerIndex === i
          const state =
            selected === null
              ? ''
              : isAns
                ? 'is-right'
                : isSel
                  ? 'is-wrong'
                  : 'is-dim'
          return (
            <button
              key={opt}
              type="button"
              disabled={selected !== null}
              onClick={() => handleClick(i)}
              className={`vn-q-option ${state}`}
            >
              <span className="vn-q-letter">{String.fromCharCode(65 + i)}</span>
              <span style={{ flex: 1 }}>{opt}</span>
              {selected !== null && isAns ? (
                <Check className="h-4 w-4" style={{ color: '#34c759' }} />
              ) : null}
              {selected !== null && isSel && !isAns ? (
                <X className="h-4 w-4" style={{ color: '#ff3b30' }} />
              ) : null}
            </button>
          )
        })}
      </div>

      {selected !== null ? (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="vn-q-explain"
        >
          <strong>
            {selected === question.answerIndex ? '¡Correcto!' : 'No del todo.'}{' '}
          </strong>
          {question.explanation}
        </motion.div>
      ) : null}
    </motion.div>
  )
}

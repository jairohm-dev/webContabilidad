import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type SlideFrameProps = {
  eyebrow?: string
  title: string
  accentTitle?: string
  description?: string
  children: ReactNode
  tone?: 'default' | 'accent'
  fillContent?: boolean
  contentClassName?: string
}

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  }),
}

export function SlideFrame({
  eyebrow,
  title,
  accentTitle,
  description,
  children,
  tone = 'default',
  fillContent = false,
  contentClassName = '',
}: SlideFrameProps) {
  return (
    <section
      className={`presentation-slide ${
        tone === 'accent' ? 'presentation-slide-accent' : ''
      }`}
    >
      <div
        className={`slide-scroll-area contained-scroll min-h-0 flex-1 overflow-y-auto pr-1 sm:pr-2 ${
          fillContent ? 'flex flex-col' : ''
        }`}
      >
        <div className="slide-heading">
          {eyebrow ? (
            <motion.p
              className="eyebrow"
              variants={fadeUp}
              custom={0.05}
              initial="hidden"
              animate="show"
            >
              {eyebrow}
            </motion.p>
          ) : null}
          <motion.h1
            className="mt-3 text-3xl font-semibold tracking-[-0.05em] leading-[1.05] sm:text-5xl lg:text-[3.6rem]"
            variants={fadeUp}
            custom={0.12}
            initial="hidden"
            animate="show"
          >
            {title}
            {accentTitle ? (
              <span className="slide-heading-accent text-2xl sm:text-4xl lg:text-5xl mt-1.5 block">
                {accentTitle}
              </span>
            ) : null}
          </motion.h1>
          {description ? (
            <motion.p
              className="muted-copy mt-4 max-w-4xl text-base leading-[1.75]"
              variants={fadeUp}
              custom={0.22}
              initial="hidden"
              animate="show"
            >
              {description}
            </motion.p>
          ) : null}
        </div>

        <motion.div
          className={`mt-6 ${
            fillContent ? 'flex min-h-0 flex-1 flex-col' : ''
          } ${contentClassName}`}
          variants={fadeUp}
          custom={0.32}
          initial="hidden"
          animate="show"
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}

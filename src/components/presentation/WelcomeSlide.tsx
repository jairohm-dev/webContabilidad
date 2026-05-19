import { ArrowRight, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { presentationUnits } from '../../data/presentationWeeksData'
import { asset } from '../../utils/asset'

type WelcomeSlideProps = {
  onStart: () => void
}

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  }),
}

export function WelcomeSlide({ onStart }: WelcomeSlideProps) {
  return (
    <div className="welcome-shell">
      <motion.div
        aria-hidden
        className="welcome-video-card-layer"
        initial={{
          opacity: 0,
          visibility: 'hidden',
          y: 22,
          scale: 1.025,
          filter: 'blur(6px)',
        }}
        animate={{
          opacity: 1,
          visibility: 'visible',
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
        }}
        transition={{ delay: 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <video
          className="welcome-video-bg"
          src={asset('/fondoRosa-3.mp4')}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
      </motion.div>

      <div className="absolute inset-0">
        {/* Light */}
        <div className="absolute inset-0 dark:hidden bg-gradient-to-r from-white via-white/90 to-white/10" />
        <div className="absolute inset-0 dark:hidden bg-gradient-to-t from-white/70 via-white/0 to-white/0" />
       {/*  <div className="absolute inset-0 dark:hidden bg-[radial-gradient(900px_560px_at_18%_28%,rgba(168,85,247,0.16),transparent_60%)]" />

        {/* Dark */}
        <div className="absolute inset-0 hidden dark:block bg-black/45" />
        <div className="absolute inset-0 hidden dark:block bg-gradient-to-r from-black/90 via-black/55 to-transparent" />
        <div className="absolute inset-0 hidden dark:block bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent" />
        <div className="absolute inset-0 hidden dark:block bg-[radial-gradient(900px_560px_at_18%_28%,rgba(139,92,246,0.22),transparent_60%)]" />

        {/* Glows */}
        <div className="absolute -right-48 top-24 h-[26rem] w-[26rem] rounded-full bg-fuchsia-500/25 blur-[80px] dark:bg-fuchsia-400/15 animate-floatSoft animate-glowPulse will-change-transform" />
        <div
          className="absolute -right-80 top-44 h-[32rem] w-[32rem] rounded-full bg-purple-500/20 blur-[90px] dark:bg-purple-400/14 animate-floatSoft animate-glowPulse will-change-transform"
          style={{ animationDelay: '1.2s' }}
        />
        <div
          className="absolute -left-72 bottom-[-12rem] h-[30rem] w-[30rem] rounded-full bg-pink-400/18 blur-[90px] dark:bg-pink-500/12 animate-floatSoft animate-glowPulse will-change-transform"
          style={{ animationDelay: '0.6s' }}
        />
      </div>

      <section className="welcome-slide">

        <div className="relative z-10 max-w-5xl">
          <motion.span
            className="hub-eyebrow"
            variants={fadeUp}
            custom={0.05}
            initial="hidden"
            animate="show"
          >
            <Sparkles className="h-3 w-3" />
            Unidades I y II
          </motion.span>

          <motion.h1
            className="mt-6 text-4xl font-bold tracking-[-0.06em] leading-[0.98] sm:text-7xl lg:text-[5.5rem]"
            variants={fadeUp}
            custom={0.15}
            initial="hidden"
            animate="show"
          >
            Contabilidad Gerencial
            <span className="block display-serif text-3xl sm:text-5xl lg:text-6xl text-[var(--accent-strong)] mt-3">
              presentación interactiva.
            </span>
          </motion.h1>

          <motion.p
            className="muted-copy mt-7 max-w-3xl text-base leading-[1.75] sm:text-lg"
            variants={fadeUp}
            custom={0.28}
            initial="hidden"
            animate="show"
          >
            Un recorrido visual por las dos unidades del curso: primero lees las
            ideas clave junto al PDF original y luego entras a un minijuego para
            ayudar a María a resolver los ejercicios de cada semana.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-2"
            variants={fadeUp}
            custom={0.38}
            initial="hidden"
            animate="show"
          >
            {presentationUnits.map((unit, index) => (
              <motion.span
                key={unit.id}
                className="presentation-chip"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.45 + index * 0.05,
                  duration: 0.4,
                  ease: 'easeOut',
                }}
              >
                {unit.label} · {unit.weeks.length} semanas
              </motion.span>
            ))}
          </motion.div>

          <motion.button
            type="button"
            onClick={onStart}
            className="hub-cta-primary focus-ring mt-10"
            variants={fadeUp}
            custom={0.55}
            initial="hidden"
            animate="show"
            whileHover={{ y: -2 }}
          >
            Comenzar exposición
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
      </section>
    </div>
  )
}

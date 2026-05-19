import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import type React from 'react'
import { playableGameWeeks } from '../data/gameWeeksData'
import { asset } from '../utils/asset'

type Props = {
  onStart: () => void
}

export function SplashScreen({ onStart }: Props) {
  return (
    <div className="vn-splash">
      <div
        className="vn-splash-bg"
        style={
          {
            '--vn-splash-bg-image': `url(${asset('/novel/backgrounds/dawn-lima.webp')})`,
          } as React.CSSProperties
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="vn-splash-card"
      >
        <p className="vn-splash-eyebrow">Videojuego educativo narrativo</p>
        <h1 className="vn-splash-title">Decisiones Financieras</h1>
        <p className="vn-splash-sub">
          Aventura Contable. Maya Rivera aprende contabilidad gerencial entre
          el aula, el mercado, el taller, la oficina y la sala de reuniones.
        </p>

        <div className="vn-splash-facts">
          <span>Unidades I y II</span>
          <span>{playableGameWeeks.length} semanas jugables</span>
          <span>PDFs del curso</span>
        </div>

        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={onStart}
          className="vn-splash-cta"
        >
          <Play className="h-5 w-5" />
          Comenzar
        </motion.button>

        <p className="vn-splash-meta">
          Historia guiada · teoría en pizarra · decisiones aplicadas
        </p>
      </motion.div>
    </div>
  )
}

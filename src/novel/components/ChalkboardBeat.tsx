import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ExternalLink,
  FileText,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import type { GameWeek } from '../../data/gameWeeksData'

type Props = {
  week: GameWeek
  onContinue: () => void
}

export function ChalkboardBeat({ week, onContinue }: Props) {
  const [zoom, setZoom] = useState(false)
  const [pdf, setPdf] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const block = week.theory
  const materials = week.materials ?? []
  const [activeMaterialId, setActiveMaterialId] = useState(
    () =>
      materials.find((material) => material.kind === 'theory')?.id ??
      materials[0]?.id ??
      '',
  )
  const activeMaterial =
    materials.find((material) => material.id === activeMaterialId) ??
    materials.find((material) => material.kind === 'theory') ??
    materials[0]

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (expanded) setExpanded(false)
        else if (pdf) setPdf(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [expanded, pdf])

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={`vn-board ${zoom ? 'is-zoomed' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="vn-board-tools">
          <button
            type="button"
            onClick={() => setZoom((z) => !z)}
            className={`vn-tool ${zoom ? 'is-on' : ''}`}
          >
            {zoom ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
            {zoom ? 'Alejar' : 'Acercar'}
          </button>
          <button
            type="button"
            onClick={() => setPdf((p) => !p)}
            className={`vn-tool ${pdf ? 'is-on' : ''}`}
            disabled={!materials.length}
          >
            <FileText className="h-3.5 w-3.5" />
            Materiales
          </button>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="vn-tool"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Expandir
          </button>
        </div>

        <div className="vn-board-surface">
          {block ? <BoardBody week={week} block={block} /> : null}
          <div
            style={{
              position: 'absolute',
              right: 24,
              bottom: 20,
            }}
          >
            <button
              type="button"
              onClick={onContinue}
              className="vn-tool"
              style={{
                background: 'linear-gradient(180deg, #ff8a3d, #ff5e1a)',
                color: 'white',
                fontWeight: 600,
                padding: '0.6rem 1rem',
                border: 'none',
              }}
            >
              Continuar
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {pdf ? (
          <motion.aside
            key="pdf"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            className="vn-pdf"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="vn-pdf-head">
              <div>
                <p
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'rgba(0,0,0,0.55)',
                    fontWeight: 500,
                  }}
                  >
                  Material · Semana {week.weekNumber}
                </p>
                <p style={{ fontWeight: 700, marginTop: 2 }}>
                  {activeMaterial?.title ?? 'PDF no disponible'}
                </p>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                {activeMaterial ? (
                  <a
                    href={activeMaterial.src}
                    target="_blank"
                    rel="noreferrer"
                    className="vn-tool"
                    style={{ color: '#0f1115', background: 'rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.1)' }}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Abrir
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => setPdf(false)}
                  className="vn-tool"
                  style={{ color: '#0f1115', background: 'rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.1)' }}
                  aria-label="Cerrar PDF"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            {materials.length > 1 ? (
              <div className="vn-pdf-tabs">
                {materials.map((material) => (
                  <button
                    key={material.id}
                    type="button"
                    className={`vn-pdf-tab ${
                      material.id === activeMaterial?.id ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveMaterialId(material.id)}
                  >
                    {material.label}
                  </button>
                ))}
              </div>
            ) : null}
            <div className="vn-pdf-frame">
              {activeMaterial ? (
                <iframe
                  src={activeMaterial.src}
                  title={`PDF de semana ${week.weekNumber}`}
                />
              ) : null}
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {expanded ? (
          <motion.div
            key="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="vn-modal"
            onClick={() => setExpanded(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              style={{
                position: 'relative',
                width: 'min(96%, 1200px)',
                height: 'min(92vh, 800px)',
                background: 'linear-gradient(180deg, #6a4326 0%, #3e2614 100%)',
                borderRadius: 18,
                padding: 14,
                boxShadow: '0 30px 80px rgba(0,0,0,0.6)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="vn-tool"
                style={{
                  position: 'absolute',
                  top: 18,
                  right: 18,
                  background: 'rgba(0,0,0,0.55)',
                  color: 'white',
                  zIndex: 5,
                }}
                aria-label="Cerrar"
              >
                <X className="h-3.5 w-3.5" />
              </button>
              <div className="vn-board-surface" style={{ height: '100%' }}>
                {block ? <BoardBody week={week} block={block} large /> : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}

function BoardBody({
  week,
  block,
  large,
}: {
  week: GameWeek
  block: NonNullable<GameWeek['theory']>
  large?: boolean
}) {
  return (
    <div>
      <p className="vn-board-eyebrow">
        {week.unit} · Semana {week.weekNumber} · Pizarra del profesor
      </p>
      <h2 className="vn-board-title" style={large ? { fontSize: '2.6rem' } : undefined}>
        {block.title}
      </h2>
      <p className="vn-board-desc" style={large ? { fontSize: '1.2rem' } : undefined}>
        {block.description}
      </p>
      <div className="vn-board-points">
        {block.points.map((point, index) => (
          <div className="vn-board-point" key={point}>
            <span className="vn-board-point-num">{index + 1}</span>
            <span style={{ flex: 1 }}>{point}</span>
          </div>
        ))}
      </div>

      {week.formula || week.application ? (
        <div className="vn-board-insights">
          {week.formula ? (
            <div className="vn-board-insight">
              <span>Fórmula clave</span>
              <strong>{week.formula}</strong>
            </div>
          ) : null}

          {week.application ? (
            <div className="vn-board-insight">
              <span>Aplicación</span>
              <strong>{week.application}</strong>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

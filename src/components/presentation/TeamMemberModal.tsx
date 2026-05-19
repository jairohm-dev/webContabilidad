import { AnimatePresence, motion } from 'framer-motion'
import { AtSign, User, X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useEffect } from 'react'
import type { PresentationTeamMember } from '../../data/presentationWeeksData'
import { maskEmail } from './teamUtils'

type TeamMemberModalProps = {
  member: PresentationTeamMember | null
  onClose: () => void
}

export function TeamMemberModal({ member, onClose }: TeamMemberModalProps) {
  useEffect(() => {
    if (!member) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [member, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {member ? (
        <motion.div
          className="team-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.section
            className="team-modal-shell"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="focus-ring team-modal-close"
              aria-label="Cerrar ficha"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="team-modal-avatar">
              <User className="h-12 w-12" aria-hidden="true" />
            </div>

            <div>
              <p className="eyebrow">Integrante</p>
              <h2>{member.shortName}</h2>

              {member.email ? (
                <div className="team-modal-email-row">
                  <span className="team-modal-email">
                    <AtSign className="h-4 w-4" />
                    <span>{maskEmail(member.email)}</span>
                  </span>
                </div>
              ) : (
                <p className="team-modal-pending">Correo pendiente de agregar</p>
              )}
            </div>
          </motion.section>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}

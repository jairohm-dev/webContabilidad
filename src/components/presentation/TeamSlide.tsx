import { motion } from 'framer-motion'
import { Code2, Mail, User } from 'lucide-react'
import { Suspense, lazy, useState } from 'react'
import {
  presentationCredits,
  type PresentationTeamMember,
} from '../../data/presentationWeeksData'
import { SlideFrame } from './SlideFrame'
import { maskEmail } from './teamUtils'
import { asset } from '../../utils/asset'

const TeamMemberModal = lazy(() =>
  import('./TeamMemberModal').then((m) => ({ default: m.TeamMemberModal })),
)

export function TeamSlide() {
  const [selectedMember, setSelectedMember] =
    useState<PresentationTeamMember | null>(null)

  return (
    <>
      <SlideFrame
        eyebrow="Colaboradores"
        title="Equipo"
        accentTitle="de trabajo."
        description="Integrantes responsables del contenido académico de la presentación."
        fillContent
      >
        <div className="team-showcase">
          <div className="team-grid">
            {presentationCredits.groupMembers.map((member, index) => (
              <motion.button
                key={member.id}
                type="button"
                onClick={() => setSelectedMember(member)}
                className="focus-ring team-member-card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.06 * index,
                  duration: 0.4,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -6 }}
              >
                <div className="team-member-photo">
                  <User className="h-10 w-10" aria-hidden="true" />
                  <span
                    className="team-member-insignia"
                    aria-label="Universidad Nacional de Trujillo"
                    title="Universidad Nacional de Trujillo"
                  >
                    <img src={asset('/logoUniversidad.png')} alt="" />
                  </span>
                </div>
                <div className="team-member-body">
                  <strong>{member.shortName}</strong>
                  {member.email ? (
                    <span className="team-member-email">
                      <Mail className="h-3.5 w-3.5" />
                      {maskEmail(member.email)}
                    </span>
                  ) : null}
                </div>
              </motion.button>
            ))}
          </div>

          <footer className="team-developer-footer">
            <Code2 className="h-3.5 w-3.5" />
            <span>{presentationCredits.developer.label} ·</span>
            <a
              href={presentationCredits.developer.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="focus-ring team-developer-link"
            >
              {presentationCredits.developer.instagramHandle}
            </a>
          </footer>
        </div>
      </SlideFrame>

      {selectedMember ? (
        <Suspense fallback={null}>
          <TeamMemberModal
            member={selectedMember}
            onClose={() => setSelectedMember(null)}
          />
        </Suspense>
      ) : null}
    </>
  )
}

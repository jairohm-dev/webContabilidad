// Copia este archivo como teamData.ts y rellena con los datos reales del equipo.
// teamData.ts está en .gitignore para proteger datos personales.
// shortName debe ser: "Nombre I. I." (primer nombre + iniciales de los 2 apellidos).
// El correo se enmascara automáticamente al mostrarse (ver maskEmail en teamUtils).
import type { PresentationCredits } from './presentationWeeksData'

export const presentationCredits: PresentationCredits = {
  groupMembers: [
    {
      id: 'integrante-1',
      shortName: 'Nombre A. B.',
      email: 'correo@unitru.edu.pe',
    },
  ],
  developer: {
    name: 'jairohm.dev',
    label: 'Desarrollador',
    instagramHandle: '@jairohm.dev',
    instagramUrl: 'https://jairohm.dev',
  },
}

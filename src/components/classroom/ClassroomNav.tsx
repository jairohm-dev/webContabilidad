import {
  BookOpen,
  Compass,
  House,
  Map,
  RotateCcw,
  type LucideIcon,
} from 'lucide-react'

export type ClassroomPageId = 'home' | 'summary' | 'continue' | 'map'

type ClassroomNavProps = {
  activePage: ClassroomPageId
  onNavigate: (pageId: ClassroomPageId) => void
  onExit: () => void
  onResetProgress: () => void
}

const classroomNavItems = [
  { id: 'home', label: 'Inicio', shortLabel: 'Inicio', icon: House },
  { id: 'summary', label: 'Resumen', shortLabel: 'Resumen', icon: Compass },
  {
    id: 'continue',
    label: 'Continuar',
    shortLabel: 'Continuar',
    icon: BookOpen,
  },
  { id: 'map', label: 'Mapa', shortLabel: 'Mapa', icon: Map },
] satisfies Array<{
  id: ClassroomPageId
  label: string
  shortLabel: string
  icon: LucideIcon
}>

export function ClassroomSidebar({
  activePage,
  onNavigate,
  onExit,
  onResetProgress,
}: ClassroomNavProps) {
  return (
    <aside className="atlas-rail sidebar-adaptive hidden h-full rounded-[34px] p-4 lg:flex lg:w-[248px] lg:flex-col lg:overflow-hidden">
      <div className="sidebar-scroll contained-scroll min-h-0 flex-1 overflow-y-auto pr-1">
        <div className="atlas-brand rounded-[28px] p-4">
          <div className="flex items-center gap-3">
            <div className="sidebar-brand-icon flex h-14 w-14 shrink-0 items-center justify-center rounded-[22px] bg-[var(--accent-soft)] text-[var(--accent-strong)] shadow-[var(--shadow-soft)]">
              <BookOpen className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="sidebar-brand-title text-base font-bold tracking-[-0.04em]">
                Aula virtual
              </p>
              <p className="sidebar-brand-subtitle muted-copy mt-1 text-sm font-medium">
                Contabilidad Gerencial
              </p>
            </div>
          </div>

          <p className="sidebar-brand-copy muted-copy mt-4 text-sm leading-6">
            Estudia por unidades, revisa recursos y sigue tu avance tema a tema.
          </p>
        </div>

        <nav className="sidebar-nav mt-5 space-y-2">
          {classroomNavItems.map(({ id, label, icon: Icon }, index) => {
            const isActive = id === activePage

            return (
              <button
                key={label}
                type="button"
                onClick={() => onNavigate(id)}
                className={`nav-item atlas-nav-item focus-ring flex w-full items-center gap-3 rounded-[22px] px-3 py-3 text-left text-sm text-[var(--text-secondary)] transition ${
                  isActive ? 'nav-item-active' : ''
                }`}
              >
                <span className="muted-copy w-5 text-xs font-bold">
                  0{index + 1}
                </span>
                <span className="nav-item-icon flex h-9 w-9 items-center justify-center rounded-2xl transition">
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </button>
            )
          })}
        </nav>
      </div>

      <div className="mt-4 space-y-2">
        <button
          type="button"
          onClick={onResetProgress}
          className="focus-ring flex w-full items-center gap-3 rounded-[22px] border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-3 text-left text-sm font-medium"
        >
          <RotateCcw className="h-4 w-4" />
          Reiniciar demo
        </button>
        <button
          type="button"
          onClick={onExit}
          className="focus-ring flex w-full items-center gap-3 rounded-[22px] bg-[var(--text-primary)] px-3 py-3 text-left text-sm font-semibold text-[var(--bg)]"
        >
          <House className="h-4 w-4" />
          Volver al índice
        </button>
      </div>
    </aside>
  )
}

export function ClassroomBottomNav({
  activePage,
  onNavigate,
}: Pick<ClassroomNavProps, 'activePage' | 'onNavigate'>) {
  return (
    <nav className="atlas-bottom-nav fixed inset-x-3 bottom-3 z-40 flex items-center justify-between rounded-[24px] px-2 py-2 sm:inset-x-4 sm:bottom-4 sm:px-3 lg:hidden">
      {classroomNavItems.map(({ id, shortLabel, icon: Icon }, index) => (
        <button
          key={id}
          type="button"
          onClick={() => onNavigate(id)}
          className={`focus-ring flex min-w-0 flex-1 flex-col items-center gap-1 rounded-2xl px-1.5 py-2 text-[10px] font-medium text-[var(--text-muted)] transition hover:text-[var(--text-primary)] sm:px-2 sm:text-[11px] ${
            activePage === id ? 'bottom-nav-item-active' : ''
          }`}
        >
          <span className="text-[9px] font-bold">0{index + 1}</span>
          <Icon className="h-4 w-4" />
          <span>{shortLabel}</span>
        </button>
      ))}
    </nav>
  )
}

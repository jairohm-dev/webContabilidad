import { Orbit } from 'lucide-react'
import { navItems, type PageId } from '../../data/navigation'

type SidebarProps = {
  activePage: PageId
  onNavigate: (pageId: PageId) => void
}

export function Sidebar({
  activePage,
  onNavigate,
}: SidebarProps) {
  return (
    <aside className="atlas-rail sidebar-adaptive hidden h-full rounded-[34px] p-4 lg:flex lg:w-[220px] lg:flex-col lg:overflow-hidden">
      <div className="sidebar-scroll contained-scroll min-h-0 flex-1 overflow-y-auto pr-1">
        <div className="atlas-brand rounded-[28px] p-4">
          <div className="flex items-center gap-3">
            <div className="sidebar-brand-icon flex h-14 w-14 shrink-0 items-center justify-center rounded-[22px] bg-[var(--accent-soft)] text-[var(--accent-strong)] shadow-[var(--shadow-soft)]">
              <Orbit className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="sidebar-brand-title text-base font-bold tracking-[-0.04em]">
                Atlas CG
              </p>
              <p className="sidebar-brand-subtitle muted-copy mt-1 text-sm font-medium">
                Unidades I · II
              </p>
            </div>
          </div>

          <p className="sidebar-brand-copy muted-copy mt-4 text-sm leading-6">
            Recorrido visual para explicar teoría, práctica y lúdica.
          </p>
        </div>

        <nav className="sidebar-nav mt-5 space-y-2">
          {navItems.map(({ id, label, icon: Icon }, index) => {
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
                <span className="muted-copy w-5 text-xs font-bold">0{index + 1}</span>
                <span className="nav-item-icon flex h-9 w-9 items-center justify-center rounded-2xl transition">
                  <Icon className="h-4 w-4" />
                </span>
                {label}
              </button>
            )
          })}
        </nav>
      </div>

      <div className="atlas-footer mt-4 rounded-[24px] p-4">
        <p className="eyebrow">Capas</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="atlas-pill">Teórica</span>
          <span className="atlas-pill">Práctica</span>
          <span className="atlas-pill">Lúdica</span>
        </div>
      </div>
    </aside>
  )
}

import { navItems, type PageId } from '../../data/navigation'

type BottomNavProps = {
  activePage: PageId
  onNavigate: (pageId: PageId) => void
}

export function BottomNav({ activePage, onNavigate }: BottomNavProps) {
  return (
    <nav className="atlas-bottom-nav fixed inset-x-3 bottom-3 z-40 flex items-center justify-between rounded-[24px] px-2 py-2 sm:inset-x-4 sm:bottom-4 sm:px-3 lg:hidden">
      {navItems.map(({ id, label, shortLabel, icon: Icon }, index) => (
        <button
          key={label}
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

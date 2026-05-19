import { MoonStar, SunMedium } from 'lucide-react'
import type { MouseEvent } from 'react'
import type { Theme } from '../../hooks/useTheme'

type ThemeToggleProps = {
  theme: Theme
  onToggle: (origin: { x: number; y: number }) => void
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const handleToggle = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    onToggle({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    })
  }

  return (
    <button
      type="button"
      aria-label="Cambiar tema"
      onClick={handleToggle}
      className="focus-ring fixed right-3 top-3 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-strong)] text-[var(--text-primary)] shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5 sm:right-4 sm:top-4 sm:h-12 sm:w-12 md:right-6 md:top-6"
    >
      {theme === 'light' ? (
        <MoonStar className="h-5 w-5" />
      ) : (
        <SunMedium className="h-5 w-5" />
      )}
    </button>
  )
}

import { useCallback, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'learning-path-theme'
const THEME_BAR_COLORS = {
  light: '#fff7fb',
  dark: '#06070d',
} satisfies Record<Theme, string>

const REVEAL_DURATION_MS = 520
const REVEAL_EASING = 'cubic-bezier(0.16, 1, 0.3, 1)'

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
  return stored === 'light' || stored === 'dark' ? stored : 'dark'
}

function setMetaThemeColor(color: string) {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'theme-color'
    document.head.append(meta)
  }
  meta.content = color
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
  setMetaThemeColor(THEME_BAR_COLORS[theme])
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    /* storage may be unavailable */
  }
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  const toggleTheme = useCallback(
    (origin: { x: number; y: number }) => {
      setTheme((current) => {
        const next: Theme = current === 'light' ? 'dark' : 'light'

        if (prefersReducedMotion()) return next

        const farthestX = Math.max(origin.x, window.innerWidth - origin.x)
        const farthestY = Math.max(origin.y, window.innerHeight - origin.y)
        const radius = Math.hypot(farthestX, farthestY)
        const nextBg = THEME_BAR_COLORS[next]

        const overlay = document.createElement('div')
        overlay.setAttribute('aria-hidden', 'true')
        overlay.style.cssText = [
          'position:fixed',
          'inset:0',
          `background:${nextBg}`,
          'z-index:2147483646',
          'pointer-events:none',
          `clip-path:circle(0px at ${origin.x}px ${origin.y}px)`,
          'will-change:clip-path',
        ].join(';')
        document.body.appendChild(overlay)

        // Force layout so the transition runs from the initial state.
        void overlay.getBoundingClientRect()

        overlay.style.transition = `clip-path ${REVEAL_DURATION_MS}ms ${REVEAL_EASING}`
        overlay.style.clipPath = `circle(${radius}px at ${origin.x}px ${origin.y}px)`

        const finish = () => {
          applyTheme(next)
          // Let the new theme paint before removing the overlay.
          requestAnimationFrame(() => overlay.remove())
        }

        overlay.addEventListener('transitionend', finish, { once: true })
        // Safety net in case transitionend doesn't fire.
        window.setTimeout(finish, REVEAL_DURATION_MS + 200)

        return next
      })
    },
    [],
  )

  return { theme, toggleTheme }
}

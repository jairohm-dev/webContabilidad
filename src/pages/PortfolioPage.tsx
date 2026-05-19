import { PresentationDeck } from '../components/presentation/PresentationDeck'
import type { Theme } from '../hooks/useTheme'

type PortfolioPageProps = {
  theme: Theme
  onToggleTheme: (origin: { x: number; y: number }) => void
}

export function PortfolioPage({
  theme,
  onToggleTheme,
}: PortfolioPageProps) {
  return <PresentationDeck theme={theme} onToggleTheme={onToggleTheme} />
}

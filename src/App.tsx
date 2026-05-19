import { useTheme } from './hooks/useTheme'
import { PortfolioPage } from './pages/PortfolioPage'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <PortfolioPage theme={theme} onToggleTheme={toggleTheme} />
  )
}

export default App

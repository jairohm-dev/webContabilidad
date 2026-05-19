import type { PortfolioSection } from '../data/portfolioData'
import { UnitShowcase } from '../components/portfolio/UnitShowcase'

type PortfolioUnitPageProps = {
  section: PortfolioSection
}

export function PortfolioUnitPage({ section }: PortfolioUnitPageProps) {
  return <UnitShowcase section={section} />
}

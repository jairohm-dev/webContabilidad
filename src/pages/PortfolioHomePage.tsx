import { ConceptComparison } from '../components/portfolio/ConceptComparison'
import { LearningModes } from '../components/portfolio/LearningModes'
import { PresentationFlow } from '../components/portfolio/PresentationFlow'
import { PortfolioHero } from '../components/portfolio/PortfolioHero'
import { UnitPreviewGrid } from '../components/portfolio/UnitPreviewGrid'
import { portfolioData } from '../data/portfolioData'

type PortfolioHomePageProps = {
  onExplore: () => void
  onSelectSection: (sectionId: string) => void
}

export function PortfolioHomePage({
  onExplore,
  onSelectSection,
}: PortfolioHomePageProps) {
  const topicCount = portfolioData.sections.reduce(
    (total, section) => total + section.topics.length,
    0,
  )

  return (
    <>
      <PortfolioHero
        title={portfolioData.title}
        subtitle={portfolioData.subtitle}
        summary={portfolioData.summary}
        objective={portfolioData.objective}
        focusAreas={portfolioData.focusAreas}
        unitCount={portfolioData.sections.length}
        topicCount={topicCount}
        onExplore={onExplore}
      />
      <LearningModes />
      <UnitPreviewGrid
        sections={portfolioData.sections}
        onSelect={onSelectSection}
      />
      <PresentationFlow />
      <ConceptComparison comparisons={portfolioData.comparisons} />
    </>
  )
}

import type { CourseTopic, CourseUnit } from '../data/courseData'
import { CourseFilters } from '../components/course/CourseFilters'
import { LearningPath } from '../components/course/LearningPath'
import { TopicDetailPanel } from '../components/course/TopicDetailPanel'

type MapPageProps = {
  units: CourseUnit[]
  filteredUnits: CourseUnit[]
  query: string
  activeUnitId: string | 'all'
  selectedTopic: CourseTopic
  selectedUnit?: CourseUnit
  onQueryChange: (value: string) => void
  onUnitChange: (unitId: string | 'all') => void
  onSelectTopic: (topic: CourseTopic) => void
  onOpenTopic: (topicId: string) => void
}

export function MapPage({
  units,
  filteredUnits,
  query,
  activeUnitId,
  selectedTopic,
  selectedUnit,
  onQueryChange,
  onUnitChange,
  onSelectTopic,
  onOpenTopic,
}: MapPageProps) {
  return (
    <div className="flex flex-col gap-4 sm:gap-5 xl:h-full xl:min-h-0">
      <CourseFilters
        query={query}
        onQueryChange={onQueryChange}
        units={units}
        activeUnitId={activeUnitId}
        onUnitChange={onUnitChange}
      />
      <div className="grid gap-4 sm:gap-5 xl:min-h-0 xl:flex-1 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="contained-scroll xl:min-h-0 xl:overflow-y-auto xl:pr-1">
          <LearningPath
            units={filteredUnits}
            selectedTopicId={selectedTopic.id}
            onSelectTopic={onSelectTopic}
          />
        </div>
        <div className="xl:min-h-0">
          <TopicDetailPanel
            topic={selectedTopic}
            unit={selectedUnit}
            scrollable
            onOpenTopic={onOpenTopic}
          />
        </div>
      </div>
    </div>
  )
}

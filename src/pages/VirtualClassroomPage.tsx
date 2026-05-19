import { House, RotateCcw } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import {
  ClassroomBottomNav,
  ClassroomSidebar,
  type ClassroomPageId,
} from '../components/classroom/ClassroomNav'
import { ThemeToggle } from '../components/theme/ThemeToggle'
import { AmbientCanvas } from '../components/ui/AmbientCanvas'
import { FeedbackToast } from '../components/ui/FeedbackToast'
import { WorkspaceShell } from '../components/layout/WorkspaceShell'
import { courseData } from '../data/courseData'
import { useCourseExplorer } from '../hooks/useCourseExplorer'
import { useCourseProgress } from '../hooks/useCourseProgress'
import type { Theme } from '../hooks/useTheme'
import { ContinuePage } from './ContinuePage'
import { HomePage } from './HomePage'
import { MapPage } from './MapPage'
import { SummaryPage } from './SummaryPage'
import { TopicPage } from './TopicPage'

type VirtualClassroomPageProps = {
  theme: Theme
  onToggleTheme: (origin: { x: number; y: number }) => void
  onExit: () => void
}

export function VirtualClassroomPage({
  theme,
  onToggleTheme,
  onExit,
}: VirtualClassroomPageProps) {
  const contentRef = useRef<HTMLElement | null>(null)
  const {
    course,
    activity,
    syncStatus,
    feedback,
    startTopic,
    advanceTopic,
    completeTopic,
    resetProgress,
  } = useCourseProgress(courseData)
  const {
    query,
    setQuery,
    activeUnitId,
    setActiveUnitId,
    filteredUnits,
    allTopics,
    nextTopic,
    courseProgress,
    statusCount,
  } = useCourseExplorer(course)
  const [activePage, setActivePage] = useState<ClassroomPageId>('home')
  const [selectedTopicId, setSelectedTopicId] = useState(nextTopic.id)
  const [openTopicId, setOpenTopicId] = useState<string | null>(null)

  const selectedTopic =
    allTopics.find((topic) => topic.id === selectedTopicId) ?? nextTopic
  const openTopic = allTopics.find((topic) => topic.id === openTopicId)
  const selectedUnit = course.units.find((unit) =>
    unit.topics.some((topic) => topic.id === selectedTopic.id),
  )
  const openUnit = course.units.find((unit) =>
    unit.topics.some((topic) => topic.id === openTopic?.id),
  )
  const queueTopics = useMemo(() => {
    const unfinishedTopics = allTopics.filter(
      (topic) => topic.status !== 'completed',
    )
    return (unfinishedTopics.length > 0 ? unfinishedTopics : allTopics).slice(
      0,
      3,
    )
  }, [allTopics])
  const openTopicIndex = openTopic
    ? allTopics.findIndex((topic) => topic.id === openTopic.id)
    : -1
  const nextOpenTopic =
    openTopicIndex >= 0 ? allTopics[openTopicIndex + 1] : undefined

  const scrollWorkspaceToTop = () => {
    window.requestAnimationFrame(() => {
      contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }

  const navigate = (pageId: ClassroomPageId) => {
    setOpenTopicId(null)
    setActivePage(pageId)
    scrollWorkspaceToTop()
  }

  const openCourseTopic = (topicId: string) => {
    setSelectedTopicId(topicId)
    setOpenTopicId(topicId)
    scrollWorkspaceToTop()
  }

  const selectUnit = (unitId: string) => {
    setActiveUnitId(unitId)
    navigate('map')
  }

  const renderWorkspace = () => {
    if (openTopic) {
      return (
        <TopicPage
          topic={openTopic}
          unit={openUnit}
          nextTopic={nextOpenTopic}
          syncStatus={syncStatus}
          onBack={() => navigate('map')}
          onStart={startTopic}
          onAdvance={advanceTopic}
          onComplete={completeTopic}
          onOpenNext={openCourseTopic}
        />
      )
    }

    switch (activePage) {
      case 'home':
        return (
          <HomePage
            course={course}
            courseProgress={courseProgress}
            totalTopics={allTopics.length}
            completedTopics={statusCount.completed}
            nextTopic={nextTopic}
            onOpenTopic={openCourseTopic}
            onNavigate={navigate}
          />
        )
      case 'summary':
        return (
          <SummaryPage
            course={course}
            statusCount={statusCount}
            onSelectUnit={selectUnit}
            activity={activity}
          />
        )
      case 'continue':
        return (
          <ContinuePage
            nextTopic={nextTopic}
            selectedTopic={selectedTopic}
            selectedUnit={selectedUnit}
            queueTopics={queueTopics}
            onSelectTopic={setSelectedTopicId}
            onOpenTopic={openCourseTopic}
          />
        )
      case 'map':
        return (
          <MapPage
            units={course.units}
            filteredUnits={filteredUnits}
            query={query}
            activeUnitId={activeUnitId}
            selectedTopic={selectedTopic}
            selectedUnit={selectedUnit}
            onQueryChange={setQuery}
            onUnitChange={setActiveUnitId}
            onSelectTopic={(topic) => setSelectedTopicId(topic.id)}
            onOpenTopic={openCourseTopic}
          />
        )
    }
  }

  return (
    <div className="classroom-shell relative h-dvh overflow-hidden p-3 sm:p-4">
      <AmbientCanvas variant="classroom" intensity="low" />
      <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      <FeedbackToast message={feedback} syncStatus={syncStatus} />

      <div className="mx-auto flex h-full max-w-[1480px] gap-3 pb-20 lg:gap-4 lg:pb-0">
        <ClassroomSidebar
          activePage={activePage}
          onNavigate={navigate}
          onExit={onExit}
          onResetProgress={resetProgress}
        />

        <WorkspaceShell
          contentRef={contentRef}
          scrollable={activePage !== 'map' || Boolean(openTopic)}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pr-12 lg:hidden">
            <button
              type="button"
              onClick={onExit}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-2 text-sm font-semibold"
            >
              <House className="h-4 w-4" />
              Índice
            </button>
            <button
              type="button"
              onClick={resetProgress}
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-[var(--surface-muted)] px-4 py-2 text-sm font-semibold"
            >
              <RotateCcw className="h-4 w-4" />
              Reiniciar
            </button>
          </div>

          {renderWorkspace()}
        </WorkspaceShell>
      </div>

      {!openTopic ? (
        <ClassroomBottomNav activePage={activePage} onNavigate={navigate} />
      ) : null}
    </div>
  )
}

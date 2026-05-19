import type { CourseTopic, CourseUnit } from '../data/courseData'
import { ContinueLearningCard } from '../components/course/ContinueLearningCard'
import { ContinueQueue } from '../components/course/ContinueQueue'
import { TopicDetailPanel } from '../components/course/TopicDetailPanel'

type ContinuePageProps = {
  nextTopic: CourseTopic
  selectedTopic: CourseTopic
  selectedUnit?: CourseUnit
  queueTopics: CourseTopic[]
  onSelectTopic: (topicId: string) => void
  onOpenTopic: (topicId: string) => void
}

export function ContinuePage({
  nextTopic,
  selectedTopic,
  selectedUnit,
  queueTopics,
  onSelectTopic,
  onOpenTopic,
}: ContinuePageProps) {
  return (
    <>
      <ContinueLearningCard topic={nextTopic} onOpenTopic={onOpenTopic} />
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <ContinueQueue
          topics={queueTopics}
          selectedTopicId={selectedTopic.id}
          onSelectTopic={onSelectTopic}
        />
        <TopicDetailPanel
          topic={selectedTopic}
          unit={selectedUnit}
          onOpenTopic={onOpenTopic}
        />
      </div>
    </>
  )
}

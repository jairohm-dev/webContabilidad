import type { Course, CourseTopic } from '../data/courseData'
import { ContinueLearningCard } from '../components/course/ContinueLearningCard'
import { CourseHero } from '../components/course/CourseHero'
import { LearningOutcomes } from '../components/course/LearningOutcomes'

type HomePageProps = {
  course: Course
  courseProgress: number
  totalTopics: number
  completedTopics: number
  nextTopic: CourseTopic
  onOpenTopic: (topicId: string) => void
  onNavigate: (pageId: 'continue' | 'map') => void
}

export function HomePage({
  course,
  courseProgress,
  totalTopics,
  completedTopics,
  nextTopic,
  onOpenTopic,
  onNavigate,
}: HomePageProps) {
  return (
    <>
      <CourseHero
        course={course}
        courseProgress={courseProgress}
        totalTopics={totalTopics}
        completedTopics={completedTopics}
        onContinue={() => onNavigate('continue')}
        onExploreMap={() => onNavigate('map')}
      />
      <ContinueLearningCard
        topic={nextTopic}
        onOpenTopic={onOpenTopic}
      />
      <LearningOutcomes />
    </>
  )
}

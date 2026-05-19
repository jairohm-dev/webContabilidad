import type { Course } from '../data/courseData'
import { CourseSummary } from '../components/course/CourseSummary'
import { LearningOutcomes } from '../components/course/LearningOutcomes'
import { RecentActivity } from '../components/course/RecentActivity'
import type { CourseActivity } from '../hooks/useCourseProgress'

type SummaryPageProps = {
  course: Course
  statusCount: {
    completed: number
    'in-progress': number
    pending: number
  }
  onSelectUnit: (unitId: string) => void
  activity: CourseActivity[]
}

export function SummaryPage({
  course,
  statusCount,
  onSelectUnit,
  activity,
}: SummaryPageProps) {
  return (
    <>
      <CourseSummary
        course={course}
        statusCount={statusCount}
        onSelectUnit={onSelectUnit}
      />
      <LearningOutcomes />
      <RecentActivity activity={activity} />
    </>
  )
}

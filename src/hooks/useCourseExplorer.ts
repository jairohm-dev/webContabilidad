import { useMemo, useState } from 'react'
import type { Course, CourseTopic } from '../data/courseData'

export function useCourseExplorer(course: Course) {
  const [query, setQuery] = useState('')
  const [activeUnitId, setActiveUnitId] = useState<string | 'all'>('all')

  const normalizedQuery = query.trim().toLowerCase()

  const filteredUnits = useMemo(
    () =>
      course.units
        .filter((unit) => activeUnitId === 'all' || unit.id === activeUnitId)
        .map((unit) => ({
          ...unit,
          topics: unit.topics.filter((topic) => {
            if (!normalizedQuery) {
              return true
            }

            const searchableText = [
              topic.code,
              topic.title,
              topic.description,
              ...topic.bullets,
            ]
              .join(' ')
              .toLowerCase()

            return searchableText.includes(normalizedQuery)
          }),
        }))
        .filter((unit) => unit.topics.length > 0 || !normalizedQuery),
    [activeUnitId, course.units, normalizedQuery],
  )

  const allTopics = useMemo(
    () => course.units.flatMap((unit) => unit.topics),
    [course.units],
  )

  const visibleTopics = useMemo(
    () => filteredUnits.flatMap((unit) => unit.topics),
    [filteredUnits],
  )

  const nextTopic = useMemo(
    () =>
      allTopics.find((topic) => topic.status === 'in-progress') ??
      allTopics.find((topic) => topic.status === 'pending') ??
      allTopics[0],
    [allTopics],
  )

  const courseProgress = useMemo(
    () =>
      Math.round(
        allTopics.reduce((sum, topic) => sum + topic.progress, 0) /
          allTopics.length,
      ),
    [allTopics],
  )

  const statusCount = useMemo(
    () =>
      allTopics.reduce(
        (acc, topic) => {
          acc[topic.status] += 1
          return acc
        },
        {
          completed: 0,
          'in-progress': 0,
          pending: 0,
        } as Record<CourseTopic['status'], number>,
      ),
    [allTopics],
  )

  return {
    query,
    setQuery,
    activeUnitId,
    setActiveUnitId,
    filteredUnits,
    allTopics,
    visibleTopics,
    nextTopic,
    courseProgress,
    statusCount,
  }
}

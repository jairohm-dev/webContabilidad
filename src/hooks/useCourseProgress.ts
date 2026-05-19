import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Course, TopicStatus } from '../data/courseData'

export type SyncStatus = 'idle' | 'saving' | 'saved'

export type CourseActivity = {
  id: string
  topicId: string
  title: string
  action: 'started' | 'advanced' | 'completed'
  timestamp: string
}

type PersistedCourseState = {
  progressByTopicId: Record<string, number>
  activity: CourseActivity[]
}

const STORAGE_KEY = 'learning-path-course-progress-v1'

function getInitialProgress(course: Course) {
  return Object.fromEntries(
    course.units.flatMap((unit) =>
      unit.topics.map((topic) => [topic.id, topic.progress]),
    ),
  )
}

function resolveStatus(progress: number): TopicStatus {
  if (progress >= 100) {
    return 'completed'
  }

  if (progress > 0) {
    return 'in-progress'
  }

  return 'pending'
}

function readPersistedState(course: Course): PersistedCourseState {
  const initialProgress = getInitialProgress(course)

  if (typeof window === 'undefined') {
    return {
      progressByTopicId: initialProgress,
      activity: [],
    }
  }

  try {
    const rawState = window.localStorage.getItem(STORAGE_KEY)

    if (!rawState) {
      return {
        progressByTopicId: initialProgress,
        activity: [],
      }
    }

    const parsedState = JSON.parse(rawState) as Partial<PersistedCourseState>

    return {
      progressByTopicId: {
        ...initialProgress,
        ...parsedState.progressByTopicId,
      },
      activity: Array.isArray(parsedState.activity) ? parsedState.activity : [],
    }
  } catch {
    return {
      progressByTopicId: initialProgress,
      activity: [],
    }
  }
}

function findTopic(course: Course, topicId: string) {
  return course.units.flatMap((unit) => unit.topics).find((topic) => topic.id === topicId)
}

function buildCourseWithProgress(
  course: Course,
  progressByTopicId: Record<string, number>,
) {
  return {
    ...course,
    units: course.units.map((unit) => ({
      ...unit,
      topics: unit.topics.map((topic) => {
        const progress = progressByTopicId[topic.id] ?? topic.progress

        return {
          ...topic,
          progress,
          status: resolveStatus(progress),
        }
      }),
    })),
  }
}

export function useCourseProgress(baseCourse: Course) {
  const initialState = useMemo(() => readPersistedState(baseCourse), [baseCourse])
  const [progressByTopicId, setProgressByTopicId] = useState(
    initialState.progressByTopicId,
  )
  const [activity, setActivity] = useState(initialState.activity)
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle')
  const [feedback, setFeedback] = useState<string | null>(null)
  const timeouts = useRef<number[]>([])

  useEffect(
    () => () => {
      timeouts.current.forEach((timeout) => window.clearTimeout(timeout))
    },
    [],
  )

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        progressByTopicId,
        activity,
      } satisfies PersistedCourseState),
    )
  }, [activity, progressByTopicId])

  const course = useMemo(
    () => buildCourseWithProgress(baseCourse, progressByTopicId),
    [baseCourse, progressByTopicId],
  )

  const scheduleMutation = useCallback(
    (
      topicId: string,
      action: CourseActivity['action'],
      updateProgress: (currentProgress: number) => number,
      message: string,
    ) => {
      const topic = findTopic(baseCourse, topicId)

      if (!topic) {
        return
      }

      const currentProgress = progressByTopicId[topicId] ?? topic.progress
      const nextProgress = updateProgress(currentProgress)

      if (nextProgress === currentProgress) {
        setFeedback(
          currentProgress >= 100
            ? 'Este tema ya está completado.'
            : 'No hay cambios pendientes por guardar.',
        )
        timeouts.current.push(
          window.setTimeout(() => setFeedback(null), 1600),
        )
        return
      }

      setSyncStatus('saving')
      setFeedback('Guardando progreso...')

      timeouts.current.push(
        window.setTimeout(() => {
          setProgressByTopicId((currentState) => ({
            ...currentState,
            [topicId]: updateProgress(
              currentState[topicId] ?? topic.progress,
            ),
          }))
          setActivity((currentActivity) => [
            {
              id: `${topicId}-${Date.now()}`,
              topicId,
              title: topic.title,
              action,
              timestamp: new Date().toISOString(),
            },
            ...currentActivity,
          ].slice(0, 6))
          setSyncStatus('saved')
          setFeedback(message)

          timeouts.current.push(
            window.setTimeout(() => {
              setSyncStatus('idle')
              setFeedback(null)
            }, 1800),
          )
        }, 480),
      )
    },
    [baseCourse, progressByTopicId],
  )

  const startTopic = useCallback(
    (topicId: string) => {
      scheduleMutation(
        topicId,
        'started',
        (currentProgress) => Math.max(currentProgress, 15),
        'Tema iniciado y guardado.',
      )
    },
    [scheduleMutation],
  )

  const advanceTopic = useCallback(
    (topicId: string) => {
      scheduleMutation(
        topicId,
        'advanced',
        (currentProgress) => Math.min(100, Math.max(15, currentProgress) + 20),
        'Avance actualizado.',
      )
    },
    [scheduleMutation],
  )

  const completeTopic = useCallback(
    (topicId: string) => {
      scheduleMutation(topicId, 'completed', () => 100, 'Tema completado.')
    },
    [scheduleMutation],
  )

  const resetProgress = useCallback(() => {
    setProgressByTopicId(getInitialProgress(baseCourse))
    setActivity([])
    setSyncStatus('saved')
    setFeedback('Demo reiniciada.')

    timeouts.current.push(
      window.setTimeout(() => {
        setSyncStatus('idle')
        setFeedback(null)
      }, 1600),
    )
  }, [baseCourse])

  return {
    course,
    activity,
    syncStatus,
    feedback,
    startTopic,
    advanceTopic,
    completeTopic,
    resetProgress,
  }
}

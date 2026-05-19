import {
  Captions,
  Maximize2,
  Pause,
  Play,
  SkipForward,
  Volume2,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import type { CourseTopic } from '../../data/courseData'
import { ProgressBar } from '../ui/ProgressBar'

type LessonVideoPlayerProps = {
  topic: CourseTopic
}

export function LessonVideoPlayer({ topic }: LessonVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [playbackProgress, setPlaybackProgress] = useState(
    Math.min(topic.progress, 72),
  )

  useEffect(() => {
    if (!isPlaying) {
      return
    }

    const interval = window.setInterval(() => {
      setPlaybackProgress((currentProgress) =>
        currentProgress >= 100 ? 100 : currentProgress + 1,
      )
    }, 900)

    return () => window.clearInterval(interval)
  }, [isPlaying])

  return (
    <section className="soft-card overflow-hidden rounded-[30px]">
      <div className="relative aspect-video overflow-hidden bg-[#0d1020]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(192,132,252,0.28),transparent_32%),radial-gradient(circle_at_80%_15%,rgba(244,114,182,0.22),transparent_24%),linear-gradient(135deg,#111827_0%,#171826_52%,#090b13_100%)]" />
        <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:32px_32px]" />

        <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-black/25 px-3 py-1 text-xs font-semibold text-white/85 backdrop-blur">
              Reproductor conectado
            </span>
            <span className="rounded-full bg-black/25 px-3 py-1 text-xs font-semibold text-white/85 backdrop-blur">
              HD · 1x
            </span>
          </div>

          <div className="mx-auto flex max-w-xl flex-col items-center text-center">
            <button
              type="button"
              onClick={() => setIsPlaying((current) => !current)}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-white/14 text-white backdrop-blur transition hover:scale-105"
            >
              {isPlaying ? (
                <Pause className="h-7 w-7" />
              ) : (
                <Play className="ml-1 h-7 w-7" />
              )}
            </button>
            <p className="mt-4 text-sm font-medium text-white/72">
              Lección en video
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white sm:text-2xl">
              {topic.title}
            </h2>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-white/72">
              <span>12:18</span>
              <span>{topic.duration}</span>
            </div>
            <ProgressBar value={playbackProgress} compact />
            <div className="flex items-center justify-between text-white/90">
              <div className="flex items-center gap-2">
                <ControlButton icon={isPlaying ? Pause : Play} />
                <ControlButton icon={SkipForward} />
                <ControlButton icon={Volume2} />
              </div>
              <div className="flex items-center gap-2">
                <ControlButton icon={Captions} />
                <ControlButton icon={Maximize2} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

type ControlButtonProps = {
  icon: typeof Play
}

function ControlButton({ icon: Icon }: ControlButtonProps) {
  return (
    <button
      type="button"
      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur transition hover:bg-white/18"
    >
      <Icon className="h-4 w-4" />
    </button>
  )
}

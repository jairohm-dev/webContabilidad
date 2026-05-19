import { useMemo, type CSSProperties } from 'react'

type SnowTransitionProps = {
  eventKey: number
}

export function SnowTransition({ eventKey }: SnowTransitionProps) {
  const flakes = useMemo(
    () =>
      Array.from({ length: 42 }, (_, index) => ({
        id: index,
        left: `${(index * 23) % 100}%`,
        size: 4 + ((index * 7) % 11),
        delay: `${((index * 37) % 180) / 1000}s`,
        drift: `${((index % 7) - 3) * 18}px`,
        duration: `${0.72 + ((index * 11) % 35) / 100}s`,
      })),
    [],
  )

  return (
    <div className="snow-transition" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={`${eventKey}-${flake.id}`}
          className="snow-flake"
          style={{
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            '--flake-drift': flake.drift,
          } as CSSProperties}
        />
      ))}
    </div>
  )
}

type ProgressBarProps = {
  value: number
  compact?: boolean
}

export function ProgressBar({ value, compact = false }: ProgressBarProps) {
  return (
    <div
      className={`overflow-hidden rounded-full bg-[var(--accent-soft)] ${
        compact ? 'h-2' : 'h-3'
      }`}
      aria-label={`Progreso ${value}%`}
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 via-pink-500 to-rose-400 transition-all duration-500"
        style={{ width: `${value}%` }}
      />
    </div>
  )
}

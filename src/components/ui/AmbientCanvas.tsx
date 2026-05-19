type AmbientCanvasProps = {
  variant?: 'hub' | 'classroom' | 'presentation' | 'game'
  intensity?: 'low' | 'medium' | 'high'
}

export function AmbientCanvas({
  variant = 'hub',
  intensity = 'medium',
}: AmbientCanvasProps) {
  const opacityClass =
    intensity === 'high'
      ? 'ambient-canvas-high'
      : intensity === 'low'
      ? 'ambient-canvas-low'
      : 'ambient-canvas-medium'

  return (
    <div
      aria-hidden
      className={`ambient-canvas ambient-canvas-${variant} ${opacityClass}`}
    >
      <div className="ambient-grid" />
      <div className="ambient-aurora ambient-aurora-1" />
      <div className="ambient-aurora ambient-aurora-2" />
      <div className="ambient-aurora ambient-aurora-3" />
    </div>
  )
}

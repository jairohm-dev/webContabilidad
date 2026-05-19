import { Search } from 'lucide-react'
import type { CourseUnit } from '../../data/courseData'

type CourseFiltersProps = {
  query: string
  onQueryChange: (value: string) => void
  units: CourseUnit[]
  activeUnitId: string | 'all'
  onUnitChange: (unitId: string | 'all') => void
}

export function CourseFilters({
  query,
  onQueryChange,
  units,
  activeUnitId,
  onUnitChange,
}: CourseFiltersProps) {
  return (
    <div className="glass-panel rounded-[28px] p-4">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative block flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Buscar temas o subtemas"
            className="focus-ring w-full rounded-full border border-[var(--border)] bg-[var(--surface-strong)] py-3 pl-11 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
        </label>

        <div className="flex flex-wrap gap-2">
          <FilterChip
            active={activeUnitId === 'all'}
            label="Todas"
            onClick={() => onUnitChange('all')}
          />
          {units.map((unit) => (
            <FilterChip
              key={unit.id}
              active={activeUnitId === unit.id}
              label={unit.code}
              onClick={() => onUnitChange(unit.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

type FilterChipProps = {
  active: boolean
  label: string
  onClick: () => void
}

function FilterChip({ active, label, onClick }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`focus-ring rounded-full px-4 py-2 text-sm font-medium transition ${
        active
          ? 'bg-[var(--text-primary)] text-[var(--bg)]'
          : 'border border-[var(--border)] bg-[var(--surface-strong)] text-[var(--text-secondary)] hover:-translate-y-0.5'
      }`}
    >
      {label}
    </button>
  )
}

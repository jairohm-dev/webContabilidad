import type { BackgroundKind } from '../engine/types'
import { asset } from '../../utils/asset'

type Props = {
  kind: BackgroundKind
  focusBoard?: boolean
}

const BACKGROUNDS: Partial<Record<BackgroundKind, string>> = {
  'dawn-lima': asset('/novel/backgrounds/dawn-lima.webp'),
  classroom: asset('/novel/backgrounds/classroom.webp'),
  market: asset('/novel/backgrounds/market.webp'),
  workshop: asset('/novel/backgrounds/workshop.webp'),
  office: asset('/novel/backgrounds/office.webp'),
  meeting: asset('/novel/backgrounds/meeting.webp'),
  sunset: asset('/novel/backgrounds/sunset.webp'),
  study: asset('/novel/backgrounds/study.webp'),
}

export function Background({ kind, focusBoard = false }: Props) {
  if (kind === 'black') {
    return <div className="vn-bg vn-bg-black" />
  }

  return (
    <div
      className={`vn-bg vn-photo-bg vn-grain ${
        focusBoard ? 'is-board-focused' : ''
      }`}
    >
      <img src={BACKGROUNDS[kind]} alt="" aria-hidden="true" />
    </div>
  )
}

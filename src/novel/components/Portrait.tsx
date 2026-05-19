import type { Mood, SpeakerId } from '../engine/types'
import { asset } from '../../utils/asset'

type Props = {
  speaker: SpeakerId
  mood?: Mood
}

const PORTRAITS: Record<Exclude<SpeakerId, 'narrator'>, string> = {
  maya: asset('/novel/characters/maya.webp'),
  profesor: asset('/novel/characters/profesor.webp'),
  pepe: asset('/novel/characters/pepe.webp'),
  torres: asset('/novel/characters/torres.webp'),
}

export function Portrait({ speaker, mood = 'neutral' }: Props) {
  if (speaker === 'narrator') return null

  return (
    <div className={`vn-portrait vn-portrait-${speaker} is-${mood}`}>
      <img src={PORTRAITS[speaker]} alt="" aria-hidden="true" />
    </div>
  )
}

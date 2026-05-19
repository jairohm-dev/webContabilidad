import type { GameWeek } from '../../data/gameWeeksData'
import type { TopicQuizQuestion } from '../../data/topicQuizData'

export type SpeakerId = 'maya' | 'profesor' | 'pepe' | 'torres' | 'narrator'

export type Mood = 'neutral' | 'happy' | 'thinking' | 'serious'

export type BackgroundKind =
  | 'dawn-lima'
  | 'classroom'
  | 'market'
  | 'workshop'
  | 'office'
  | 'meeting'
  | 'sunset'
  | 'study'
  | 'black'

export type CharacterOnStage = {
  id: SpeakerId
  position: 'left' | 'center' | 'right'
  mood?: Mood
}

export type Beat =
  | {
      kind: 'chapter-card'
      number: number
      title: string
    }
  | {
      kind: 'narration'
      text: string
      background: BackgroundKind
    }
  | {
      kind: 'dialogue'
      speaker: SpeakerId
      text: string
      mood?: Mood
      background: BackgroundKind
      cast: CharacterOnStage[]
    }
  | {
      kind: 'chalkboard'
      week: GameWeek
      background: BackgroundKind
      cast: CharacterOnStage[]
    }
  | {
      kind: 'question'
      asker: SpeakerId
      eyebrow: string
      question: TopicQuizQuestion
      background: BackgroundKind
      cast: CharacterOnStage[]
    }
  | {
      kind: 'chapter-end'
      number: number
      stars: 0 | 1 | 2 | 3
    }
  | {
      kind: 'credits'
    }

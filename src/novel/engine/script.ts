import { playableGameWeeks, type GameWeek } from '../../data/gameWeeksData'
import { topicQuizByCode } from '../../data/topicQuizData'
import type { Beat, CharacterOnStage, Mood } from './types'

const CAST_CLASS = (mayaMood: Mood = 'neutral'): CharacterOnStage[] => [
  { id: 'profesor', position: 'left', mood: 'neutral' },
  { id: 'maya', position: 'right', mood: mayaMood },
]

const CAST_MARKET = (
  pepeMood: Mood = 'happy',
  mayaMood: Mood = 'neutral',
): CharacterOnStage[] => [
  { id: 'pepe', position: 'left', mood: pepeMood },
  { id: 'maya', position: 'right', mood: mayaMood },
]

const CAST_MEETING = (
  torresMood: Mood = 'serious',
  mayaMood: Mood = 'neutral',
): CharacterOnStage[] => [
  { id: 'torres', position: 'left', mood: torresMood },
  { id: 'maya', position: 'right', mood: mayaMood },
]

function topicMerchantOpener(weekId: string): string {
  const map: Record<string, string> = {
    'u1-w1':
      'A ver, dígame, ¿esto que estudia me sirve para mi puesto de naranjas?',
    'u1-w2':
      'Yo siempre calculo cuánto debería costarme el saco antes de comprarlo. ¿Eso es de su materia?',
    'u1-w3':
      'A veces mi proveedor me cobra más de lo pactado. ¿Eso tiene nombre, joven?',
    'u1-w4':
      'Si vendo más fruta, ¿qué costos cambian conmigo y cuáles se quedan igual?',
    'u2-w1':
      'Si cambia mi precio o vendo más cajas, ¿cómo sé si realmente gano más?',
  }
  return map[weekId] ?? 'Una preguntita, señorita Maya, antes de cargarle.'
}

function topicTorresPrompt(week: GameWeek): string {
  return `Repasemos lo de la semana ${week.weekNumber}. Quiero ver si lo entendió.`
}

function buildChapterBeats(
  week: GameWeek,
  chapterNumber: number,
): Beat[] {
  const beats: Beat[] = []

  // 1. Chapter card
  beats.push({
    kind: 'chapter-card',
    number: chapterNumber,
    title: `Semana ${week.weekNumber} · ${week.title}`,
  })

  // 2. Narration intro (varies per chapter for flavor)
  if (chapterNumber === 1) {
    beats.push({
      kind: 'narration',
      text:
        'Lima, lunes. 7:50 a.m. Primer día de prácticas pre-profesionales para Maya Rivera.',
      background: 'dawn-lima',
    })
    beats.push({
      kind: 'narration',
      text:
        'Antes de entrar a la oficina, una clase más con el profesor. Hoy se inaugura un semestre que lo va a cambiar todo.',
      background: 'dawn-lima',
    })
  } else if (chapterNumber === playableGameWeeks.length) {
    beats.push({
      kind: 'narration',
      text: 'Última semana del semestre. Maya ya no es la misma de marzo.',
      background: 'sunset',
    })
  } else {
    const interludeBackground =
      week.id === 'u1-w2' || week.id === 'u1-w3' ? 'workshop' : 'study'
    beats.push({
      kind: 'narration',
      text: `Capítulo ${chapterNumber}. La rutina ya se siente propia: aula, mercado, oficina.`,
      background: interludeBackground,
    })
  }

  // 3. University dialogue intro
  beats.push({
    kind: 'dialogue',
    speaker: 'profesor',
    text: `Buen día, Maya. Hoy trabajaremos la semana ${week.weekNumber}: ${week.title.toLowerCase()}.`,
    mood: 'neutral',
    background: 'classroom',
    cast: CAST_CLASS(),
  })
  beats.push({
    kind: 'dialogue',
    speaker: 'maya',
    text: '¿Y por qué es importante esto en la práctica, profesor?',
    mood: 'thinking',
    background: 'classroom',
    cast: CAST_CLASS('thinking'),
  })
  beats.push({
    kind: 'dialogue',
    speaker: 'profesor',
    text: week.summary,
    mood: 'neutral',
    background: 'classroom',
    cast: CAST_CLASS(),
  })
  beats.push({
    kind: 'dialogue',
    speaker: 'profesor',
    text: 'Te dejo esto en la pizarra. Léelo con calma, puedes acercarte o revisar el PDF.',
    mood: 'neutral',
    background: 'classroom',
    cast: CAST_CLASS(),
  })

  // 4. Chalkboard (theory)
  beats.push({
    kind: 'chalkboard',
    week,
    background: 'classroom',
    cast: CAST_CLASS(),
  })

  beats.push({
    kind: 'dialogue',
    speaker: 'maya',
    text: 'Listo, profe. Lo anoté todo en mi cuaderno.',
    mood: 'happy',
    background: 'classroom',
    cast: CAST_CLASS(),
  })

  // 5. Narration → market
  beats.push({
    kind: 'narration',
    text:
      'Camino al trabajo, Maya pasa por el mercado. Don Pepe ya la conoce y nunca la deja pasar sin una pregunta.',
    background: 'market',
  })

  // 6. Market dialogue
  beats.push({
    kind: 'dialogue',
    speaker: 'pepe',
    text: '¡Señorita Maya! Justo a tiempo. Hoy traje las naranjas más jugosas de Huaral.',
    mood: 'happy',
    background: 'market',
    cast: CAST_MARKET('happy'),
  })
  beats.push({
    kind: 'dialogue',
    speaker: 'pepe',
    text: topicMerchantOpener(week.id),
    mood: 'neutral',
    background: 'market',
    cast: CAST_MARKET('neutral', 'thinking'),
  })

  // 7. Merchant question
  const allQuiz = topicQuizByCode[week.quizCode ?? ''] ?? []
  const merchantQ = allQuiz[0]
  if (merchantQ) {
    beats.push({
      kind: 'question',
      asker: 'pepe',
      eyebrow: 'Don Pepe pregunta',
      question: merchantQ,
      background: 'market',
      cast: CAST_MARKET(),
    })
  }

  beats.push({
    kind: 'dialogue',
    speaker: 'pepe',
    text: 'Está aprendiendo. Eso es lo que me gusta de los jóvenes de hoy.',
    mood: 'happy',
    background: 'market',
    cast: CAST_MARKET('happy', 'happy'),
  })

  // 8. Narration → office
  beats.push({
    kind: 'narration',
    text: 'Maya llega a Constructora Andina. La Sra. Torres ya la espera en la sala de reuniones.',
    background: 'office',
  })

  // 9. Meeting dialogue + exam question
  beats.push({
    kind: 'dialogue',
    speaker: 'torres',
    text: topicTorresPrompt(week),
    mood: 'serious',
    background: 'meeting',
    cast: CAST_MEETING(),
  })

  const torresQ = allQuiz[1] ?? allQuiz[0]
  if (torresQ) {
    beats.push({
      kind: 'question',
      asker: 'torres',
      eyebrow: 'Sra. Torres evalúa',
      question: torresQ,
      background: 'meeting',
      cast: CAST_MEETING(),
    })
  }

  beats.push({
    kind: 'dialogue',
    speaker: 'torres',
    text: 'Bien. Sigues mostrando criterio. Eso es lo que pedimos en esta empresa.',
    mood: 'happy',
    background: 'meeting',
    cast: CAST_MEETING('happy'),
  })

  // 10. Chapter close
  beats.push({
    kind: 'narration',
    text: 'Maya cierra el día con la sensación de que entiende un poco más. La próxima semana traerá otra decisión.',
    background: 'sunset',
  })
  beats.push({
    kind: 'chapter-end',
    number: chapterNumber,
    stars: 0, // overwritten by the player based on results, but the beat has a slot
  })

  return beats
}

export function buildFullScript(): Beat[] {
  const beats: Beat[] = []
  let chapter = 1
  for (const week of playableGameWeeks) {
    const chapterBeats = buildChapterBeats(week, chapter)
    beats.push(...chapterBeats)
    chapter += 1
  }
  beats.push({ kind: 'credits' })
  return beats
}

export type QuizQuestion = {
  prompt: string
  options: string[]
  answerIndex: number
  explanation: string
}

export const quizQuestions: QuizQuestion[] = [
  {
    prompt:
      '¿Qué tipo de contabilidad se usa principalmente para apoyar decisiones internas?',
    options: [
      'Contabilidad financiera',
      'Contabilidad gerencial',
      'Contabilidad tributaria',
      'Auditoría externa',
    ],
    answerIndex: 1,
    explanation:
      'La contabilidad gerencial organiza información para planear, controlar y decidir dentro de la organización.',
  },
  {
    prompt: '¿Cuál de estos costos suele considerarse variable?',
    options: ['Alquiler', 'Materia prima', 'Seguro anual', 'Sueldo fijo administrativo'],
    answerIndex: 1,
    explanation:
      'La materia prima cambia con el volumen de producción, por eso se clasifica como costo variable.',
  },
  {
    prompt:
      'Si el costo real fue menor que el costo estándar, la desviación puede considerarse…',
    options: ['Favorable', 'Irrelevante', 'Fija', 'Semivariable'],
    answerIndex: 0,
    explanation:
      'Cuando el costo real es menor que el previsto, la diferencia suele ser favorable.',
  },
  {
    prompt:
      '¿Qué calcula la planeación de utilidades cuando una empresa vende varios productos?',
    options: [
      'Solo el costo fijo total',
      'El punto de equilibrio usando mezcla de ventas',
      'Únicamente la depreciación',
      'La utilidad histórica del año anterior',
    ],
    answerIndex: 1,
    explanation:
      'En empresas multiproducto se usa la mezcla de ventas y el margen de contribución ponderado.',
  },
  {
    prompt:
      'En una decisión de corto plazo, ¿qué costo debe tomarse en cuenta?',
    options: [
      'Un costo hundido',
      'Un costo que no cambia entre alternativas',
      'Un costo futuro que sí cambia entre opciones',
      'Cualquier costo histórico',
    ],
    answerIndex: 2,
    explanation:
      'Los costos relevantes son futuros y cambian entre alternativas.',
  },
]

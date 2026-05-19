export type QuizQuestion = {
  id: string
  prompt: string
  options: string[]
  answer: string
  explanation: string
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'Si una empresa vende más unidades, ¿qué costos aumentan directamente?',
    options: ['Costos variables', 'Costos fijos', 'Costos hundidos'],
    answer: 'Costos variables',
    explanation: 'Los costos variables cambian con el volumen de actividad.',
  },
  {
    id: 'q2',
    prompt: 'Si el alquiler del local no cambia aunque venda más o menos, ¿qué tipo de costo es?',
    options: ['Costo fijo', 'Costo variable', 'Costo diferencial'],
    answer: 'Costo fijo',
    explanation: 'El alquiler se mantiene estable dentro del rango relevante.',
  },
  {
    id: 'q3',
    prompt: '¿Para qué sirve el punto de equilibrio?',
    options: [
      'Para saber cuántas unidades debe vender la empresa para no perder ni ganar',
      'Para calcular solamente el impuesto anual',
      'Para identificar todos los costos hundidos',
    ],
    answer: 'Para saber cuántas unidades debe vender la empresa para no perder ni ganar',
    explanation: 'En el punto de equilibrio, los ingresos cubren exactamente los costos totales.',
  },
  {
    id: 'q4',
    prompt: 'Si el precio de venta baja, ¿qué puede pasar con el punto de equilibrio?',
    options: [
      'Puede aumentar porque se necesita vender más para cubrir los costos',
      'Siempre disminuye automáticamente',
      'No cambia nunca',
    ],
    answer: 'Puede aumentar porque se necesita vender más para cubrir los costos',
    explanation: 'Si baja el margen por unidad, se necesitan más ventas para cubrir los costos fijos.',
  },
]

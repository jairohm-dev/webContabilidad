export type CourseUnit = {
  id: string
  title: string
  topics: string[]
}

export const courseTitle = 'Contabilidad Gerencial'

export const courseUnits: CourseUnit[] = [
  {
    id: 'unidad-i',
    title: 'Unidad I: El papel de la información financiera en la toma de decisiones',
    topics: [
      '1.1 El concepto de contabilidad administrativa o gerencial; objetivo, contabilidad financiera, contabilidad de costos, planeación y contraloría.',
      '1.2 Costos estándar; gasto indirecto en este tipo de predeterminación y hoja de costos estándar.',
      '1.3 Mecánica contable; procedimiento parcial, desviaciones entre costo real y costo estándar y particularidades del proceso.',
      '1.4 Costeo variable o directo; costos variables, costos fijos y comparación entre ambos.',
      '1.5 Costeo variable en el Estado de Resultados, normas de información financiera y métodos de segmentación de costos semivariables.',
    ],
  },
  {
    id: 'unidad-ii',
    title: 'Unidad II: Sistemas de Costos',
    topics: [
      '2.1 Modelo costo volumen-utilidad: por ecuación, por contribución y gráficamente.',
      '2.2 Planeación de utilidades y cálculo del punto de equilibrio para empresas con más de un artículo.',
      '2.3 Uso de los costos relevantes en la toma de decisiones a corto plazo.',
      '2.4 Variables del modelo costo volumen-utilidad: costos variables, precios de venta, costos fijos y volumen de operaciones.',
    ],
  },
]

export const classroomBoardLines = [
  'CURSO: CONTABILIDAD GERENCIAL',
  'I UNIDAD: EL PAPEL DE LA INFORMACIÓN FINANCIERA EN LA TOMA DE DECISIONES',
  '1.1 Concepto de contabilidad administrativa o gerencial · objetivo · contabilidad financiera · contabilidad de costos · planeación · contraloría',
  '1.2 Costos estándar · gasto indirecto · hoja de costos estándar',
  '1.3 Mecánica contable · procedimiento parcial · desviaciones entre costo real y estándar',
  '1.4 Costeo variable o directo · costos variables · costos fijos',
  '1.5 Costeo variable en el Estado de Resultados · normas de información financiera · segmentación de costos semivariables',
  'UNIDAD II: SISTEMAS DE COSTOS',
  '2.1 Modelo costo volumen-utilidad · ecuación · contribución · gráficamente',
  '2.2 Planeación de utilidades · punto de equilibrio multiproducto',
  '2.3 Costos relevantes en decisiones a corto plazo',
  '2.4 Variables del modelo CVU · costos variables · precios · costos fijos · volumen',
]

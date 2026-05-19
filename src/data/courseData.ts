export type TopicStatus = 'completed' | 'in-progress' | 'pending'

export type CourseTopic = {
  id: string
  code: string
  title: string
  description: string
  bullets: string[]
  duration: string
  progress: number
  status: TopicStatus
}

export type CourseUnit = {
  id: string
  code: string
  title: string
  description: string
  accent: string
  topics: CourseTopic[]
}

export type Course = {
  title: string
  subtitle: string
  summary: string
  professor: string
  units: CourseUnit[]
}

export const courseData: Course = {
  title: 'Contabilidad Gerencial',
  subtitle: 'Ruta de aprendizaje interactiva',
  summary:
    'Una experiencia enfocada en decisiones, costos y análisis financiero para convertir datos contables en criterio gerencial.',
  professor: 'Escuela de Negocios',
  units: [
    {
      id: 'unit-1',
      code: 'Unidad I',
      title: 'El papel de la información financiera en la toma de decisiones',
      description:
        'Fundamentos de la contabilidad gerencial, costos estándar, mecánica contable y costeo variable.',
      accent: 'from-fuchsia-500 to-pink-400',
      topics: [
        {
          id: 'topic-1-1',
          code: '1.1',
          title: 'Socialización del sílabo',
          description:
            'Introducción a la contabilidad administrativa o gerencial y su valor para planear, controlar y decidir.',
          bullets: [
            'Concepto de contabilidad administrativa o gerencial',
            'Objetivo de la contabilidad administrativa o gerencial',
            'Contabilidad financiera, de costos y administrativa',
            'Planeación',
            'Controlaría',
          ],
          duration: '42 min',
          progress: 100,
          status: 'completed',
        },
        {
          id: 'topic-1-2',
          code: '1.2',
          title: 'Costos estándar',
          description:
            'Cómo se predeterminan costos y cómo se estructura una hoja de costos estándar.',
          bullets: [
            'Gasto indirecto en este tipo de predeterminación',
            'Hoja de costos estándar',
          ],
          duration: '36 min',
          progress: 100,
          status: 'completed',
        },
        {
          id: 'topic-1-3',
          code: '1.3',
          title: 'La mecánica contable',
          description:
            'Lectura de desviaciones entre costo real y costo estándar dentro de los procesos contables.',
          bullets: [
            'Procedimiento parcial',
            'Desviaciones entre costo real y costo estándar',
            'Particularidad de los procesos en costo estándar',
          ],
          duration: '48 min',
          progress: 58,
          status: 'in-progress',
        },
        {
          id: 'topic-1-4',
          code: '1.4',
          title: 'Costeo variable o directo',
          description:
            'Distinción práctica entre costos variables, costos fijos y su impacto en la gestión.',
          bullets: [
            'Costos variables',
            'Costos fijos',
            'Costos variables vs. costos fijos',
          ],
          duration: '40 min',
          progress: 0,
          status: 'pending',
        },
        {
          id: 'topic-1-5',
          code: '1.5',
          title: 'El costeo variable en el Estado de Resultados',
          description:
            'Aplicación del costeo variable y segmentación de costos semivariables.',
          bullets: [
            'Costeo variable y normas de información financiera',
            'Métodos de segmentación de costos semivariables',
          ],
          duration: '44 min',
          progress: 0,
          status: 'pending',
        },
      ],
    },
    {
      id: 'unit-2',
      code: 'Unidad II',
      title: 'Sistemas de costos',
      description:
        'Modelos de costo-volumen-utilidad, planeación de utilidades, costos relevantes y variables clave para decidir a corto plazo.',
      accent: 'from-rose-500 to-fuchsia-400',
      topics: [
        {
          id: 'topic-2-1',
          code: '2.1',
          title: 'El modelo costo volumen-utilidad',
          description:
            'Tres maneras de interpretar la relación entre costos, volumen de actividad y utilidad.',
          bullets: ['Por ecuación', 'Por contribución', 'Gráficamente'],
          duration: '46 min',
          progress: 0,
          status: 'pending',
        },
        {
          id: 'topic-2-2',
          code: '2.2',
          title: 'Planeación de utilidades',
          description:
            'Cálculo del punto de equilibrio para empresas que manejan más de un artículo.',
          bullets: [
            'Mezcla de ventas',
            'Margen de contribución ponderado',
            'Punto de equilibrio multiproducto',
          ],
          duration: '38 min',
          progress: 0,
          status: 'pending',
        },
        {
          id: 'topic-2-3',
          code: '2.3',
          title: 'Costos relevantes en decisiones a corto plazo',
          description:
            'Uso de información relevante para comparar alternativas operativas inmediatas.',
          bullets: [],
          duration: '34 min',
          progress: 0,
          status: 'pending',
        },
        {
          id: 'topic-2-4',
          code: '2.4',
          title: 'Variables del modelo costo volumen-utilidad',
          description:
            'Cómo cambian las decisiones cuando se modifican precios, costos y volumen de operaciones.',
          bullets: [
            'Variación en los costos variables',
            'Variación en los precios de venta',
            'Variación en los costos fijos',
            'Variación en el volumen de las operaciones',
          ],
          duration: '50 min',
          progress: 0,
          status: 'pending',
        },
      ],
    },
  ],
}

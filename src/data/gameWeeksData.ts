import type { LearningBlock } from './portfolioData'
import { asset } from '../utils/asset'

export type GameMaterial = {
  id: string
  label: string
  kind: 'theory' | 'exercise'
  title: string
  src: string
}

export type GameWeek = {
  id: string
  unit: 'Unidad I' | 'Unidad II'
  weekNumber: number
  title: string
  summary: string
  formula?: string
  application?: string
  theory?: LearningBlock
  materials?: GameMaterial[]
  quizCode?: string
  available: boolean
}

export type GameUnit = {
  id: string
  title: 'Unidad I' | 'Unidad II'
  weeks: GameWeek[]
}

export const gameCourseUnits: GameUnit[] = [
  {
    id: 'unit-1',
    title: 'Unidad I',
    weeks: [
      {
        id: 'u1-w1',
        unit: 'Unidad I',
        weekNumber: 1,
        title: 'Contabilidad gerencial',
        summary:
          'La contabilidad gerencial convierte datos financieros y operativos en información útil para planear, controlar y decidir dentro de la empresa.',
        formula: 'Gestión = planeación + control + toma de decisiones',
        application:
          'Ayuda a transformar la información diaria en decisiones internas más claras.',
        quizCode: '1.1',
        available: true,
        materials: [
          {
            id: 'u1-w1-theory',
            label: 'Teoría',
            kind: 'theory',
            title: 'Teoría · Unidad I · Semana 1',
            src: asset('/materials/unidad1/semana1/teoria.pdf'),
          },
          {
            id: 'u1-w1-exercises',
            label: 'Ejercicios',
            kind: 'exercise',
            title: 'Ejercicios · Unidad I · Semana 1',
            src: asset('/materials/unidad1/semana1/ejercicios.pdf'),
          },
        ],
        theory: {
          title: 'Contabilidad gerencial',
          description:
            'La contabilidad gerencial organiza información financiera y operativa para apoyar decisiones internas.',
          points: [
            'Distingue la contabilidad administrativa de la financiera y de costos.',
            'Se relaciona con planeación, control y contraloría.',
            'Convierte datos en información útil para decidir dentro de la empresa.',
          ],
        },
      },
      {
        id: 'u1-w2',
        unit: 'Unidad I',
        weekNumber: 2,
        title: 'Costos estándar',
        summary:
          'Los costos estándar se calculan antes de producir y sirven como referencia para comparar lo planeado con lo real.',
        formula: 'Costo estándar = MPD + MOD + GIF',
        application:
          'Permite presupuestar antes de producir y luego evaluar la eficiencia real.',
        quizCode: '1.2',
        available: true,
        materials: [
          {
            id: 'u1-w2-theory',
            label: 'Teoría',
            kind: 'theory',
            title: 'Teoría · Unidad I · Semana 2',
            src: asset('/materials/unidad1/semana2/teoria.pdf'),
          },
          {
            id: 'u1-w2-exercises',
            label: 'Ejercicios',
            kind: 'exercise',
            title: 'Ejercicios · Unidad I · Semana 2',
            src: asset('/materials/unidad1/semana2/ejercicios.pdf'),
          },
        ],
        theory: {
          title: 'Costos estándar',
          description:
            'El costo estándar representa lo que debería costar un producto bajo condiciones normales de eficiencia.',
          points: [
            'Incluye materiales, mano de obra y gastos indirectos predeterminados.',
            'La hoja de costos estándar resume el costo planeado por producto.',
            'Sirve como patrón para comparar después contra el costo real.',
          ],
        },
      },
      {
        id: 'u1-w3',
        unit: 'Unidad I',
        weekNumber: 3,
        title: 'Mecánica contable y desviaciones',
        summary:
          'La mecánica contable del costo estándar permite comparar el costo real con el estándar y explicar desviaciones.',
        formula: 'Desviación = costo real − costo estándar',
        application:
          'Si el costo real supera al estándar, la empresa investiga precios, consumo y eficiencia.',
        quizCode: '1.3',
        available: true,
        materials: [
          {
            id: 'u1-w3-theory',
            label: 'Teoría',
            kind: 'theory',
            title: 'Teoría · Unidad I · Semana 3',
            src: asset('/materials/unidad1/semana3/teoria.pdf'),
          },
          {
            id: 'u1-w3-exercises',
            label: 'Ejercicios',
            kind: 'exercise',
            title: 'Ejercicios · Unidad I · Semana 3',
            src: asset('/materials/unidad1/semana3/ejercicios.pdf'),
          },
        ],
        theory: {
          title: 'Mecánica contable y desviaciones',
          description:
            'El procedimiento parcial registra a costo estándar y luego compara contra lo real para detectar variaciones.',
          points: [
            'Las desviaciones muestran cuánto se apartó lo real de lo previsto.',
            'Pueden ser favorables o desfavorables.',
            'Se analizan materiales, mano de obra y costos indirectos.',
          ],
        },
      },
      {
        id: 'u1-w4',
        unit: 'Unidad I',
        weekNumber: 4,
        title: 'Costeo variable o directo',
        summary:
          'El costeo variable separa costos fijos y variables para entender mejor cómo cambia la utilidad con el volumen.',
        formula: 'Margen de contribución = ventas − costos variables',
        application:
          'Sirve para analizar decisiones de precio, mezcla y volumen sin confundir costos fijos con variables.',
        quizCode: '1.4',
        available: true,
        materials: [
          {
            id: 'u1-w4-theory-a',
            label: 'Teoría 1',
            kind: 'theory',
            title: 'Costeo variable · Parte 1',
            src: asset('/materials/unidad1/semana4/teoria.pdf'),
          },
          {
            id: 'u1-w4-theory-b',
            label: 'Teoría 2',
            kind: 'theory',
            title: 'Costeo variable · Parte 2',
            src: asset('/materials/unidad1/semana4/ejercicios.pdf'),
          },
        ],
        theory: {
          title: 'Costeo variable o directo',
          description:
            'El costeo variable distingue costos variables y fijos para mostrar con más claridad el margen de contribución.',
          points: [
            'Los costos variables cambian con el volumen de actividad.',
            'Los costos fijos permanecen constantes dentro de un rango relevante.',
            'Separarlos ayuda a interpretar el Estado de Resultados y la rentabilidad.',
          ],
        },
      },
      {
        id: 'u1-w5',
        unit: 'Unidad I',
        weekNumber: 5,
        title: 'Costeo variable en el Estado de Resultados',
        summary:
          'La semana todavía no tiene materiales cargados en la carpeta local.',
        available: false,
      },
    ],
  },
  {
    id: 'unit-2',
    title: 'Unidad II',
    weeks: [
      {
        id: 'u2-w1',
        unit: 'Unidad II',
        weekNumber: 1,
        title: 'Modelo costo-volumen-utilidad',
        summary:
          'El modelo costo-volumen-utilidad relaciona precios, costos, volumen y utilidad para apoyar decisiones.',
        formula: 'Utilidad = (precio − costo variable unitario) × volumen − costos fijos',
        application:
          'Permite evaluar cuánto vender, qué pasa si cambia el precio y cómo se mueve el punto de equilibrio.',
        quizCode: '2.1',
        available: true,
        materials: [
          {
            id: 'u2-w1-theory',
            label: 'Teoría',
            kind: 'theory',
            title: 'Teoría · Unidad II · Semana 1',
            src: asset('/materials/unidad2/semana1/teoria.pdf'),
          },
          {
            id: 'u2-w1-exercises',
            label: 'Ejercicios',
            kind: 'exercise',
            title: 'Ejercicios · Unidad II · Semana 1',
            src: asset('/materials/unidad2/semana1/ejercicios.pdf'),
          },
        ],
        theory: {
          title: 'Modelo costo-volumen-utilidad',
          description:
            'El modelo CVU permite ver cómo costos, precio, volumen y utilidad se afectan entre sí.',
          points: [
            'Puede analizarse por ecuación, por contribución y de forma gráfica.',
            'El margen de contribución cubre costos fijos y luego genera utilidad.',
            'Es la base para estudiar el punto de equilibrio y cambios en variables.',
          ],
        },
      },
      {
        id: 'u2-w2',
        unit: 'Unidad II',
        weekNumber: 2,
        title: 'Planeación de utilidades y punto de equilibrio',
        summary:
          'La semana todavía no tiene materiales cargados en la carpeta local.',
        available: false,
      },
      {
        id: 'u2-w3',
        unit: 'Unidad II',
        weekNumber: 3,
        title: 'Costos relevantes',
        summary:
          'La semana todavía no tiene materiales cargados en la carpeta local.',
        available: false,
      },
      {
        id: 'u2-w4',
        unit: 'Unidad II',
        weekNumber: 4,
        title: 'Variables del modelo costo-volumen-utilidad',
        summary:
          'La semana todavía no tiene materiales cargados en la carpeta local.',
        available: false,
      },
    ],
  },
]

export const playableGameWeeks = gameCourseUnits.flatMap((unit) =>
  unit.weeks.filter((week) => week.available && week.theory),
)

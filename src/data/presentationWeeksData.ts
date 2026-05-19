import { asset } from '../utils/asset'

export type PresentationUnitId = 'unidad-1' | 'unidad-2'

export type PresentationCharacterId =
  | 'maria'
  | 'profesor-salazar'
  | 'pepe'
  | 'senora-torres'

export type PresentationCharacter = {
  id: PresentationCharacterId
  name: string
  role: string
  src: string
  gender: 'f' | 'm'
}

export type PracticeQuestion = {
  exercise: string
  prompt: string
  options: string[]
  answerIndex: number
  explanation: string
}

export type PresentationWeek = {
  id: string
  unitId: PresentationUnitId
  unitLabel: string
  unitTitle: string
  weekNumber: number
  label: string
  title: string
  summary: string
  theoryPdf: string
  exercisesPdf: string
  solutionsPdf: string
  theory: {
    headline: string
    intro: string
    points: string[]
    formulas: string[]
  }
  practice: {
    title: string
    intro: string
    goal: string
    backgroundSrc: string
    protagonistId: PresentationCharacterId
    protagonistGreeting: string
    storyHeadline: string
    cast: PresentationCharacterId[]
    questions: PracticeQuestion[]
    externalGameUrl?: string
  }
}

export type PresentationUnit = {
  id: PresentationUnitId
  label: string
  title: string
  summary: string
  weeks: PresentationWeek[]
}

export type PresentationTeamMember = {
  id: string
  shortName: string
  email?: string
}

export type PresentationCredits = {
  groupMembers: PresentationTeamMember[]
  developer: {
    name: string
    label: string
    instagramHandle: string
    instagramUrl: string
  }
}

export const presentationCharacters: Record<
  PresentationCharacterId,
  PresentationCharacter
> = {
  maria: {
    id: 'maria',
    name: 'María',
    role: 'Estudiante que necesita tu ayuda',
    src: asset('/presentation/characters/maria.webp'),
    gender: 'f',
  },
  'profesor-salazar': {
    id: 'profesor-salazar',
    name: 'Profesor Salazar',
    role: 'Guía del curso',
    src: asset('/presentation/characters/profesor-salazar.webp'),
    gender: 'm',
  },
  pepe: {
    id: 'pepe',
    name: 'Don Pepe',
    role: 'Emprendedor invitado',
    src: asset('/presentation/characters/pepe.webp'),
    gender: 'm',
  },
  'senora-torres': {
    id: 'senora-torres',
    name: 'Sra. Torres',
    role: 'Gerente de operaciones',
    src: asset('/presentation/characters/senora-torres.webp'),
    gender: 'f',
  },
}

export { presentationCredits } from './teamData'

const unitOne = {
  id: 'unidad-1' as const,
  label: 'Unidad I',
  title: 'El papel de la información financiera en la toma de decisiones',
  summary:
    'Fundamentos de contabilidad gerencial, costos estándar, desviaciones y costeo variable.',
}

const unitTwo = {
  id: 'unidad-2' as const,
  label: 'Unidad II',
  title: 'Sistemas de costos',
  summary:
    'Modelo costo-volumen-utilidad, planeación de utilidades, costos relevantes y sensibilidad del resultado.',
}

export const presentationWeeks: PresentationWeek[] = [
  {
    id: 'u1-s1',
    unitId: unitOne.id,
    unitLabel: unitOne.label,
    unitTitle: unitOne.title,
    weekNumber: 1,
    label: 'Semana 1',
    title: 'Fundamentos de contabilidad gerencial',
    summary:
      'Cómo la información financiera se transforma en planeación, control y mejores decisiones internas.',
    theoryPdf: asset('/materials/unidad1/semana1/teoria.pdf'),
    exercisesPdf: asset('/materials/unidad1/semana1/ejercicios.pdf'),
    solutionsPdf: asset('/materials/unidad1/semana1/soluciones.pdf'),
    theory: {
      headline: 'Convertir datos en decisiones internas',
      intro:
        'La contabilidad gerencial recopila y analiza información financiera y operativa para ayudar a planear, controlar y decidir dentro de la empresa.',
      points: [
        'Apoya a gerentes, administradores y jefes de área con información útil y oportuna.',
        'Se conecta con tres funciones clave: planeación, control y toma de decisiones.',
        'Permite reducir costos innecesarios, mejorar productividad e incrementar rentabilidad.',
        'Sus salidas más comunes son presupuestos, reportes de desempeño y costos de producción.',
      ],
      formulas: [
        'Utilidad = Ingresos − Costos',
        'Variación de ventas = Meta proyectada − Venta real',
        'Nuevo valor = Valor actual × (1 + variación)',
      ],
    },
    practice: {
      title: 'Resuelve con María sus primeros casos gerenciales',
      intro:
        'Antes de su primera clase, María repasa los conceptos básicos y quiere convertir cada dato en una decisión clara.',
      goal: 'Resuelve los 5 ejercicios para que María domine la base de la contabilidad gerencial.',
      backgroundSrc: asset('/novel/backgrounds/study.webp'),
      protagonistId: 'maria',
      protagonistGreeting:
        'Mmm… estoy empezando con la contabilidad gerencial. ¿Resolvemos estos ejercicios juntos para entender mejor el tema?',
      storyHeadline: 'María repasa antes de su primera clase',
      cast: ['maria', 'profesor-salazar'],
      externalGameUrl:
        'https://wordwall.net/es/embed/90d0c37bfca64da48345112944a89631?themeId=1&templateId=5&fontStackId=0',
      questions: [
        {
          exercise: 'Ejercicio 1',
          prompt:
            'Dulce Aroma vende 1,500 cajas de café a S/ 18. Sus costos son S/ 9,000, S/ 4,500 y S/ 3,000. ¿Cuál es su utilidad mensual?',
          options: ['S/ 10,500', 'S/ 16,500', 'S/ 27,000'],
          answerIndex: 0,
          explanation:
            'Los ingresos son 1,500×18 = 27,000 y los costos totales 16,500; la utilidad es S/ 10,500.',
        },
        {
          exercise: 'Ejercicio 2',
          prompt:
            'Fresh Drink tiene un costo unitario de S/ 7 y vende cada jugo a S/ 11. ¿Cuál es la ganancia por unidad?',
          options: ['S/ 4', 'S/ 7', 'S/ 18'],
          answerIndex: 0,
          explanation: '11 − 7 = S/ 4 de ganancia por unidad vendida.',
        },
        {
          exercise: 'Ejercicio 3',
          prompt:
            'Comercial Nova proyectó vender 900 productos, pero solo vendió 720. ¿Cuántas unidades dejó de vender?',
          options: ['180 unidades', '120 unidades', '220 unidades'],
          answerIndex: 0,
          explanation: '900 − 720 = 180 unidades no vendidas.',
        },
        {
          exercise: 'Ejercicio 4',
          prompt:
            'Textiles Modernos tenía costos mensuales de S/ 12,000 y estos subieron 15%. ¿Cuál es el nuevo costo mensual?',
          options: ['S/ 13,800', 'S/ 12,150', 'S/ 14,400'],
          answerIndex: 0,
          explanation: '12,000 × 1.15 = S/ 13,800.',
        },
        {
          exercise: 'Ejercicio 5',
          prompt:
            'EcoMarket vende S/ 40,000 mensuales y quiere crecer 20%. ¿Cuánto serían sus nuevas ventas proyectadas?',
          options: ['S/ 48,000', 'S/ 44,000', 'S/ 60,000'],
          answerIndex: 0,
          explanation: '40,000 × 1.20 = S/ 48,000.',
        },
      ],
    },
  },
  {
    id: 'u1-s2',
    unitId: unitOne.id,
    unitLabel: unitOne.label,
    unitTitle: unitOne.title,
    weekNumber: 2,
    label: 'Semana 2',
    title: 'Costos estándar',
    summary:
      'Predeterminación de costos, gastos indirectos y uso de la hoja de costos estándar.',
    theoryPdf: asset('/materials/unidad1/semana2/teoria.pdf'),
    exercisesPdf: asset('/materials/unidad1/semana2/ejercicios.pdf'),
    solutionsPdf: asset('/materials/unidad1/semana2/soluciones.pdf'),
    theory: {
      headline: 'Planear antes de producir',
      intro:
        'Los costos estándar se calculan antes del proceso productivo y sirven como referencia para controlar, comparar y detectar desviaciones.',
      points: [
        'El costo estándar reúne materia prima directa, mano de obra directa y gastos indirectos de fabricación.',
        'La tasa predeterminada permite aplicar GIF antes de conocer el costo real.',
        'La hoja de costos estándar resume cantidades, costos unitarios y costo total del producto.',
        'Este sistema mejora la planeación, el control y la evaluación de eficiencia.',
      ],
      formulas: [
        'Costo estándar = MPD + MOD + GIF',
        'Tasa predeterminada = GIF presupuestados ÷ Base presupuestada',
        'Costo estándar total = Costo unitario × Unidades',
      ],
    },
    practice: {
      title: 'Supera la prueba del Profesor Salazar',
      intro:
        'En el taller de producción, el Profesor Salazar quiere comprobar si el grupo sabe construir una hoja de costos estándar antes de pasar al siguiente tema.',
      goal: 'Resuelve 5 retos de costos estándar y supera la prueba del profesor.',
      backgroundSrc: asset('/novel/backgrounds/workshop.webp'),
      protagonistId: 'profesor-salazar',
      protagonistGreeting:
        'Hoy los pondré a prueba. Veamos si los costos estándar quedaron claros resolviendo estos casos paso a paso.',
      storyHeadline: 'El Profesor Salazar lleva la clase al taller',
      cast: ['profesor-salazar', 'maria'],
      externalGameUrl:
        'https://es.educaplay.com/juego/29173976-costos_estandar.html',
      questions: [
        {
          exercise: 'Ejercicio 1',
          prompt:
            'Una mesa requiere 8 kg de MPD a S/ 5, 4 horas de MOD a S/ 12 y GIF por S/ 20. ¿Cuál es el costo estándar unitario?',
          options: ['S/ 108', 'S/ 88', 'S/ 120'],
          answerIndex: 0,
          explanation: '40 de MPD + 48 de MOD + 20 de GIF = S/ 108.',
        },
        {
          exercise: 'Ejercicio 2',
          prompt:
            'Si los GIF estimados son S/ 60,000 y se esperan 12,000 horas máquina, ¿cuál es la tasa predeterminada?',
          options: ['S/ 5 por hora', 'S/ 12 por hora', 'S/ 72,000 por hora'],
          answerIndex: 0,
          explanation: '60,000 ÷ 12,000 = S/ 5 por hora máquina.',
        },
        {
          exercise: 'Ejercicio 3',
          prompt:
            'Para una silla: madera 6×7, mano de obra 3×15 y GIF S/ 18. ¿Qué costo total debe mostrar la hoja estándar?',
          options: ['S/ 105', 'S/ 87', 'S/ 60'],
          answerIndex: 0,
          explanation: '42 + 45 + 18 = S/ 105.',
        },
        {
          exercise: 'Ejercicio 4',
          prompt:
            'Si el costo estándar fue S/ 150 y el real S/ 170, ¿qué variación se produjo?',
          options: ['S/ 20 desfavorable', 'S/ 20 favorable', 'S/ 320 desfavorable'],
          answerIndex: 0,
          explanation: '170 − 150 = 20; como se gastó más de lo previsto, es desfavorable.',
        },
        {
          exercise: 'Ejercicio 5',
          prompt:
            'Una empresa produce 500 unidades con MPD S/ 25, MOD S/ 18 y GIF S/ 12 por unidad. ¿Cuál es el costo estándar total?',
          options: ['S/ 27,500', 'S/ 55,000', 'S/ 12,500'],
          answerIndex: 0,
          explanation: '(25 + 18 + 12) × 500 = 55 × 500 = S/ 27,500.',
        },
      ],
    },
  },
  {
    id: 'u1-s3',
    unitId: unitOne.id,
    unitLabel: unitOne.label,
    unitTitle: unitOne.title,
    weekNumber: 3,
    label: 'Semana 3',
    title: 'Mecánica contable y desviaciones',
    summary:
      'Comparación entre costo real y estándar, procedimiento parcial y análisis de desviaciones.',
    theoryPdf: asset('/materials/unidad1/semana3/teoria.pdf'),
    exercisesPdf: asset('/materials/unidad1/semana3/ejercicios.pdf'),
    solutionsPdf: asset('/materials/unidad1/semana3/soluciones.pdf'),
    theory: {
      headline: 'Detectar dónde la operación se apartó del plan',
      intro:
        'La mecánica contable en costos estándar permite registrar la producción, comparar lo real con lo previsto y explicar las desviaciones.',
      points: [
        'El procedimiento parcial registra primero la producción al estándar y compara al final del período.',
        'Una desviación favorable ocurre cuando se gasta menos de lo previsto; una desfavorable, cuando se gasta más.',
        'Las desviaciones pueden originarse en materiales, mano de obra o costos indirectos.',
        'Analizar precio, cantidad, tasa y eficiencia ayuda a ubicar la causa concreta.',
      ],
      formulas: [
        'Desviación general = Costo real − Costo estándar',
        'Desviación de precio = (Precio real − Precio estándar) × Cantidad real',
        'Desviación de eficiencia = (Horas reales − Horas estándar) × Tasa estándar',
      ],
    },
    practice: {
      title: 'Ayuda a Don Pepe a entender las desviaciones de su taller',
      intro:
        'Don Pepe revisa los reportes de su pequeña fábrica y los números no cuadran con lo que tenía planeado. Antes de invertir más, quiere entender qué pasó.',
      goal: 'Resuelve 5 casos y clasifica si las desviaciones fueron favorables o desfavorables.',
      backgroundSrc: asset('/novel/backgrounds/workshop.webp'),
      protagonistId: 'pepe',
      protagonistGreeting:
        'Joven, este mes mis costos salieron diferentes a lo que tenía planeado. Ayúdeme a revisar estas desviaciones antes que termine perdiendo plata.',
      storyHeadline: 'Don Pepe revisa los números de su taller',
      cast: ['pepe', 'profesor-salazar'],
      externalGameUrl:
        'https://es.educaplay.com/juego/29167137-desafio_de_palabras_desordenadas.html',
      questions: [
        {
          exercise: 'Ejercicio 1',
          prompt:
            'Textil Andina presenta desviaciones de madera +500, mano de obra −200 y CIF +200. ¿Cuál es la desviación total?',
          options: ['S/ 500 desfavorable', 'S/ 500 favorable', 'S/ 900 desfavorable'],
          answerIndex: 0,
          explanation: '500 − 200 + 200 = 500; el total es desfavorable.',
        },
        {
          exercise: 'Ejercicio 2',
          prompt:
            'Maderera Perú: precio estándar 8, real 10, cantidad estándar 500 y real 550. ¿Qué resultado es correcto?',
          options: [
            'Precio S/ 1,100 desfavorable y cantidad S/ 400 desfavorable',
            'Precio S/ 400 favorable y cantidad S/ 1,100 favorable',
            'Precio S/ 500 desfavorable y cantidad S/ 50 favorable',
          ],
          answerIndex: 0,
          explanation:
            'Precio: (10−8)×550 = 1,100. Cantidad: (550−500)×8 = 400. Ambas son desfavorables.',
        },
        {
          exercise: 'Ejercicio 3',
          prompt:
            'Confecciones Lima: tasa estándar 18, tasa real 22, horas estándar 300 y reales 340. ¿Qué desviaciones se generan?',
          options: [
            'Tasa S/ 1,360 y eficiencia S/ 720, ambas desfavorables',
            'Tasa S/ 720 y eficiencia S/ 1,360, ambas favorables',
            'Tasa S/ 340 y eficiencia S/ 300, ambas desfavorables',
          ],
          answerIndex: 0,
          explanation:
            'Tasa: (22−18)×340 = 1,360. Eficiencia: (340−300)×18 = 720.',
        },
        {
          exercise: 'Ejercicio 4',
          prompt:
            'Industrial Perú: CIF presupuestados 6,000, reales 7,200; horas estándar 400, reales 450; tasa CIF 12. ¿Qué opción es correcta?',
          options: [
            'Presupuesto S/ 1,200 y eficiencia S/ 600, ambas desfavorables',
            'Presupuesto S/ 600 y eficiencia S/ 1,200, ambas favorables',
            'Presupuesto S/ 7,200 y eficiencia S/ 450',
          ],
          answerIndex: 0,
          explanation:
            '7,200−6,000 = 1,200 y (450−400)×12 = 600; ambas desviaciones son desfavorables.',
        },
        {
          exercise: 'Ejercicio 5',
          prompt:
            'Manufacturas Andinas presenta materiales −500, mano de obra +800 y CIF +500. ¿Cuál es el total?',
          options: ['S/ 800 desfavorable', 'S/ 800 favorable', 'S/ 1,800 desfavorable'],
          answerIndex: 0,
          explanation: '−500 + 800 + 500 = 800; el saldo final es desfavorable.',
        },
      ],
    },
  },
  {
    id: 'u1-s4',
    unitId: unitOne.id,
    unitLabel: unitOne.label,
    unitTitle: unitOne.title,
    weekNumber: 4,
    label: 'Semana 4',
    title: 'Costeo variable o directo',
    summary:
      'Diferencias entre costeo variable y absorbente, costos fijos y variables y margen de contribución.',
    theoryPdf: asset('/materials/unidad1/semana4/teoria.pdf'),
    exercisesPdf: asset('/materials/unidad1/semana4/ejercicios.pdf'),
    solutionsPdf: asset('/materials/unidad1/semana4/soluciones.pdf'),
    theory: {
      headline: 'Separar lo que cambia de lo que permanece',
      intro:
        'El costeo variable considera como costo del producto solo los costos variables y lleva los costos fijos al período, lo que facilita decisiones de corto plazo.',
      points: [
        'El costeo variable ayuda a analizar rentabilidad, pedidos especiales y punto de equilibrio.',
        'El costeo absorbente incorpora costos variables y fijos dentro del producto.',
        'Los costos variables cambian con la producción; los costos fijos permanecen dentro de un rango relevante.',
        'El margen de contribución muestra cuánto aporta cada venta para cubrir costos fijos y generar utilidad.',
      ],
      formulas: [
        'MCu = Precio de venta − Costo variable unitario',
        'Contribución total = MCu × Unidades',
        'Utilidad = Contribución total − Costos fijos',
      ],
    },
    practice: {
      title: 'Ayuda a Don Pepe a separar lo fijo de lo variable',
      intro:
        'María se cruza con Don Pepe en el mercado. Él le cuenta que quiere producir más, pero antes necesita separar bien qué costos cambian y cuáles no.',
      goal: 'Resuelve 5 casos de costeo variable y absorbente para ordenar la operación de Don Pepe.',
      backgroundSrc: asset('/novel/backgrounds/market.webp'),
      protagonistId: 'pepe',
      protagonistGreeting:
        'Joven, usted que está estudiando esto, ayúdeme a ordenar mis números: ¿qué costos cambian cuando produzco más y cuáles se quedan fijos?',
      storyHeadline: 'Don Pepe consulta a María en el mercado',
      cast: ['pepe', 'maria'],
      externalGameUrl:
        'https://es.educaplay.com/juego/29169326-sopa_de_letras_financiera.html',
      questions: [
        {
          exercise: 'Ejercicio 1',
          prompt:
            'Urban Style vende 1,200 zapatillas a S/ 95, con CVU S/ 52 y CF S/ 9,000. ¿Cuál es la utilidad bajo costeo variable?',
          options: ['S/ 42,600', 'S/ 51,600', 'S/ 9,000'],
          answerIndex: 0,
          explanation:
            'MCu = 43; contribución total = 43×1,200 = 51,600; utilidad = 51,600−9,000 = 42,600.',
        },
        {
          exercise: 'Ejercicio 2',
          prompt:
            'Fresh Bottle produce 2,500 botellas, con CVU S/ 24 y costos fijos de S/ 12,500. ¿Cuál es el costo total unitario por absorción?',
          options: ['S/ 29', 'S/ 24', 'S/ 5'],
          answerIndex: 0,
          explanation:
            'Costo fijo unitario = 12,500÷2,500 = 5. Total por absorción = 24 + 5 = S/ 29.',
        },
        {
          exercise: 'Ejercicio 3',
          prompt:
            'Color Kids usa tela S/ 11, MOD S/ 6 y empaque S/ 3 para 850 polos. ¿Qué resultado es correcto?',
          options: [
            'CVU S/ 20 y costo variable total S/ 17,000',
            'CVU S/ 17 y costo variable total S/ 20,000',
            'CVU S/ 850 y costo variable total S/ 20',
          ],
          answerIndex: 0,
          explanation: '11 + 6 + 3 = 20; luego 20×850 = S/ 17,000.',
        },
        {
          exercise: 'Ejercicio 4',
          prompt:
            'Office Perú tiene costos fijos de 1,800, 1,200 y 500 para 600 cuadernos. ¿Qué costo fijo total y unitario obtiene?',
          options: ['S/ 3,500 y S/ 5.83', 'S/ 3,000 y S/ 5.00', 'S/ 2,500 y S/ 4.17'],
          answerIndex: 0,
          explanation: '1,800 + 1,200 + 500 = 3,500; 3,500÷600 ≈ S/ 5.83.',
        },
        {
          exercise: 'Ejercicio 5',
          prompt:
            'Thermo Life vende cada termo a S/ 78 y su costo variable es S/ 46. ¿Cuánto aporta cada termo?',
          options: ['S/ 32', 'S/ 46', 'S/ 124'],
          answerIndex: 0,
          explanation: '78 − 46 = S/ 32 de margen de contribución unitario.',
        },
      ],
    },
  },
  {
    id: 'u1-s5',
    unitId: unitOne.id,
    unitLabel: unitOne.label,
    unitTitle: unitOne.title,
    weekNumber: 5,
    label: 'Semana 5',
    title: 'Costeo variable en el estado de resultados',
    summary:
      'Estado de resultados por costeo variable, normas contables y separación de costos semivariables.',
    theoryPdf: asset('/materials/unidad1/semana5/teoria.pdf'),
    exercisesPdf: asset('/materials/unidad1/semana5/ejercicios.pdf'),
    solutionsPdf: asset('/materials/unidad1/semana5/soluciones.pdf'),
    theory: {
      headline: 'Leer el resultado desde el margen de contribución',
      intro:
        'En el costeo variable, el protagonista del estado de resultados es el margen de contribución; además, los costos semivariables deben separarse para analizarse correctamente.',
      points: [
        'El estado de resultados por costeo variable sigue la secuencia ventas, costos variables, margen y costos fijos.',
        'El costeo absorbente se usa para reportes externos porque incluye costos fijos en inventarios.',
        'Los costos semivariables combinan una parte fija y una parte variable.',
        'El método punto alto–punto bajo permite separar costos mixtos usando dos niveles de actividad.',
      ],
      formulas: [
        'Ventas = Precio × Cantidad',
        'Margen de contribución = Ventas − Costos variables',
        'Costo semivariable = Costo fijo + (CVU × Actividad)',
      ],
    },
    practice: {
      title: 'Ayuda a la Sra. Torres a cerrar el estado de resultados',
      intro:
        'La Sra. Torres tiene reunión con la gerencia de Constructora Andina y necesita presentar el estado de resultados antes que comience.',
      goal: 'Resuelve 5 casos y arma la lectura correcta del estado de resultados.',
      backgroundSrc: asset('/novel/backgrounds/meeting.webp'),
      protagonistId: 'senora-torres',
      protagonistGreeting:
        'Por favor, ayúdenme con estos números antes de la reunión. Necesito presentar el margen y la utilidad bien calculados a la gerencia.',
      storyHeadline: 'La Sra. Torres prepara su reporte para la gerencia',
      cast: ['senora-torres', 'maria'],
      externalGameUrl:
        'https://es.educaplay.com/juego/29171341-costo_variable_y_absorbente.html',
      questions: [
        {
          exercise: 'Ejercicio 1',
          prompt:
            'Andes Sport vende 500 mochilas a S/ 80; CVU = 25+15+10 y CF = 12,000. ¿Qué utilidad operativa obtiene?',
          options: ['S/ 3,000', 'S/ 15,000', 'S/ 25,000'],
          answerIndex: 0,
          explanation:
            'CVU = 50; ventas = 40,000; CV total = 25,000; margen = 15,000; utilidad = 3,000.',
        },
        {
          exercise: 'Ejercicio 2',
          prompt:
            'Muebles Modernos produce 2,000 mesas con CVU S/ 45 y CF S/ 30,000. ¿Qué costo total unitario por absorción corresponde?',
          options: ['S/ 60', 'S/ 45', 'S/ 15'],
          answerIndex: 0,
          explanation:
            'Costo fijo unitario = 30,000÷2,000 = 15; total unitario = 45 + 15 = S/ 60.',
        },
        {
          exercise: 'Ejercicio 3',
          prompt:
            'Textiles SAC vende 900 camisas a S/ 70 y tiene CVU de 20+12+8+5. ¿Cuál es la utilidad operativa?',
          options: ['S/ 4,500', 'S/ 22,500', 'S/ 18,000'],
          answerIndex: 0,
          explanation:
            'CVU = 45; ventas = 63,000; CV total = 40,500; margen = 22,500; utilidad = 4,500.',
        },
        {
          exercise: 'Ejercicio 4',
          prompt:
            'Energía eléctrica: cargo fijo S/ 1,500, variable S/ 4 por hora y 800 horas trabajadas. ¿Qué costo semivariable total resulta?',
          options: ['S/ 4,700', 'S/ 3,200', 'S/ 1,500'],
          answerIndex: 0,
          explanation: 'Parte variable = 4×800 = 3,200; total = 1,500 + 3,200 = S/ 4,700.',
        },
        {
          exercise: 'Ejercicio 5',
          prompt:
            'Industrial Norte: punto alto 1,000 horas y S/ 18,000; punto bajo 400 horas y S/ 9,000. ¿Qué ecuación general del costo corresponde?',
          options: ['Y = 3,000 + 15x', 'Y = 15,000 + 3x', 'Y = 9,000 + 18x'],
          answerIndex: 0,
          explanation:
            'CVU = (18,000−9,000)/(1,000−400) = 15. Luego CF = 18,000 − 15×1,000 = 3,000.',
        },
      ],
    },
  },
  {
    id: 'u2-s1',
    unitId: unitTwo.id,
    unitLabel: unitTwo.label,
    unitTitle: unitTwo.title,
    weekNumber: 1,
    label: 'Semana 1',
    title: 'Modelo costo-volumen-utilidad',
    summary:
      'Relación entre precio, costos, volumen de ventas y utilidad mediante ecuación, contribución y representación gráfica.',
    theoryPdf: asset('/materials/unidad2/semana1/teoria.pdf'),
    exercisesPdf: asset('/materials/unidad2/semana1/ejercicios.pdf'),
    solutionsPdf: asset('/materials/unidad2/semana1/soluciones.pdf'),
    theory: {
      headline: 'Entender dónde una empresa deja de perder y empieza a ganar',
      intro:
        'El modelo CVU sirve para calcular el punto de equilibrio, proyectar utilidades y analizar cómo cambian los resultados cuando se mueven los costos o las ventas.',
      points: [
        'El margen de contribución es la diferencia entre precio de venta y costo variable unitario.',
        'El punto de equilibrio aparece cuando los ingresos totales igualan a los costos totales.',
        'El modelo puede resolverse por ecuación, por contribución o de forma gráfica.',
        'Sus supuestos clave son precio constante, costos fijos estables y costos variables proporcionales.',
      ],
      formulas: [
        'MCu = Precio de venta − Costo variable unitario',
        'PE = Costos fijos ÷ Margen de contribución unitario',
        'Unidades meta = (Costos fijos + Utilidad deseada) ÷ MCu',
      ],
    },
    practice: {
      title: 'Ayuda a María a encontrar el punto exacto',
      intro:
        'María prepara una exposición sobre el modelo CVU y quiere comprobar cada resultado antes de presentarlo en clase.',
      goal: 'Resuelve los 5 ejercicios de la guía para que María llegue segura a clase.',
      backgroundSrc: asset('/novel/backgrounds/classroom.webp'),
      protagonistId: 'maria',
      protagonistGreeting:
        'Mañana expongo el modelo CVU y todavía tengo dudas. ¿Resolvemos juntos los casos para llegar segura a clase?',
      storyHeadline: 'María ensaya su exposición del modelo CVU',
      cast: ['maria', 'profesor-salazar'],
      externalGameUrl: 'https://wayground.com/join?gc=43366193',
      questions: [
        {
          exercise: 'Ejercicio 1',
          prompt:
            'Una empresa vende polos a S/ 50, su costo variable unitario es S/ 30 y sus costos fijos son S/ 4,000. ¿Cuál es el punto de equilibrio por contribución?',
          options: ['200 unidades', '150 unidades', '250 unidades'],
          answerIndex: 0,
          explanation:
            'MCu = 50 − 30 = 20. Luego, PE = 4,000 ÷ 20 = 200 unidades.',
        },
        {
          exercise: 'Ejercicio 2',
          prompt:
            'Mochilas: precio S/ 80, costo variable S/ 50, costos fijos S/ 6,000 y utilidad deseada S/ 3,000. ¿Cuántas unidades deben venderse?',
          options: ['300 unidades', '200 unidades', '450 unidades'],
          answerIndex: 0,
          explanation:
            'Unidades meta = (6,000 + 3,000) ÷ (80 − 50) = 9,000 ÷ 30 = 300.',
        },
        {
          exercise: 'Ejercicio 3',
          prompt:
            'Cuadernos: precio S/ 25, costo variable S/ 15 y costos fijos S/ 2,500. ¿Qué pareja es correcta?',
          options: [
            'MCu S/ 10 y PE 250 unidades',
            'MCu S/ 15 y PE 167 unidades',
            'MCu S/ 25 y PE 100 unidades',
          ],
          answerIndex: 0,
          explanation:
            'El margen es 25 − 15 = 10 y el punto de equilibrio es 2,500 ÷ 10 = 250.',
        },
        {
          exercise: 'Ejercicio 4',
          prompt:
            'Zapatillas: precio S/ 120, costo variable S/ 70, costos fijos S/ 10,000 y utilidad meta S/ 5,000. ¿Cuántas unidades se requieren?',
          options: ['300 unidades', '250 unidades', '200 unidades'],
          answerIndex: 0,
          explanation:
            'Unidades meta = (10,000 + 5,000) ÷ (120 − 70) = 15,000 ÷ 50 = 300.',
        },
        {
          exercise: 'Ejercicio 5',
          prompt:
            'Si las ventas son y = 60x y los costos totales y = 35x + 5,000, ¿en qué cantidad se alcanza el punto de equilibrio?',
          options: ['200 unidades', '125 unidades', '500 unidades'],
          answerIndex: 0,
          explanation:
            '60x = 35x + 5,000; por tanto 25x = 5,000 y x = 200 unidades.',
        },
      ],
    },
  },
  {
    id: 'u2-s2',
    unitId: unitTwo.id,
    unitLabel: unitTwo.label,
    unitTitle: unitTwo.title,
    weekNumber: 2,
    label: 'Semana 2',
    title: 'Planeación de utilidades y punto de equilibrio multiproducto',
    summary:
      'Cómo calcular el equilibrio cuando una empresa vende varios productos con márgenes y participaciones distintas.',
    theoryPdf: asset('/materials/unidad2/semana2/teoria.pdf'),
    exercisesPdf: asset('/materials/unidad2/semana2/ejercicios.pdf'),
    solutionsPdf: asset('/materials/unidad2/semana2/soluciones.pdf'),
    theory: {
      headline: 'Cuando hay varios productos, la mezcla de ventas importa',
      intro:
        'En empresas multiproducto no basta con mirar cada artículo por separado: se usa un margen de contribución ponderado según la participación de cada producto.',
      points: [
        'La planeación de utilidades ayuda a fijar metas de ventas y evaluar estrategias.',
        'El punto de equilibrio tradicional se complica cuando existen varios artículos.',
        'El margen ponderado combina el aporte de cada producto con su participación en ventas.',
        'Después de hallar el equilibrio total, se distribuye según la mezcla de ventas.',
      ],
      formulas: [
        'MCu = Precio − Costo variable',
        'MC ponderado = Σ (MCu × participación)',
        'PE multiproducto = Costos fijos ÷ MC ponderado',
      ],
    },
    practice: {
      title: 'Ayuda a Don Pepe a ordenar su mezcla de productos',
      intro:
        'Don Pepe quiere ampliar su puesto del mercado con varios productos. Antes de hacerlo, busca entender cuánto tendría que vender de cada uno.',
      goal: 'Calcula márgenes ponderados y puntos de equilibrio para 5 negocios multiproducto.',
      backgroundSrc: asset('/novel/backgrounds/market.webp'),
      protagonistId: 'pepe',
      protagonistGreeting:
        'Pensé en vender varias cosas a la vez, pero ahí ya me pierdo. Ayúdeme a calcular cuánto tendría que vender para no quedarme corto.',
      storyHeadline: 'Don Pepe planea una nueva mezcla para su puesto',
      cast: ['pepe', 'senora-torres'],
      externalGameUrl:
        'https://wordwall.net/es/embed/e7fd036f94234062898619b6a11fa5c7?themeId=41&templateId=76&fontStackId=0',
      questions: [
        {
          exercise: 'Ejercicio 1',
          prompt:
            'Moda Chic vende polos con MC S/ 20 al 60% y jeans con MC S/ 40 al 40%. Si los costos fijos son S/ 48,000, ¿qué resultado es correcto?',
          options: [
            'MC ponderado S/ 28 y PE ≈ 1,715 unidades',
            'MC ponderado S/ 30 y PE 1,600 unidades',
            'MC ponderado S/ 24 y PE 2,000 unidades',
          ],
          answerIndex: 0,
          explanation:
            '20×0.60 + 40×0.40 = 28. Luego, 48,000 ÷ 28 ≈ 1,714.29; se redondea a 1,715 unidades.',
        },
        {
          exercise: 'Ejercicio 2',
          prompt:
            'Snack Perú tiene márgenes de S/ 3, S/ 5 y S/ 4 con participaciones de 50%, 30% y 20%. ¿Cuál es el margen ponderado?',
          options: ['S/ 3.80', 'S/ 4.20', 'S/ 4.00'],
          answerIndex: 0,
          explanation:
            '3×0.50 + 5×0.30 + 4×0.20 = 1.50 + 1.50 + 0.80 = S/ 3.80.',
        },
        {
          exercise: 'Ejercicio 3',
          prompt:
            'Tech Store vende laptops con MC S/ 800 al 70% y tablets con MC S/ 400 al 30%. Con costos fijos de S/ 180,000, ¿cuál es el PE combinado aproximado?',
          options: ['265 unidades', '225 unidades', '300 unidades'],
          answerIndex: 0,
          explanation:
            'MC ponderado = 800×0.70 + 400×0.30 = 680. Entonces, 180,000 ÷ 680 ≈ 265 unidades.',
        },
        {
          exercise: 'Ejercicio 4',
          prompt:
            'Fresh Market vende jugos con MC S/ 6 al 65% y ensaladas con MC S/ 11 al 35%. ¿Cuál es su margen ponderado?',
          options: ['S/ 7.75', 'S/ 8.50', 'S/ 6.65'],
          answerIndex: 0,
          explanation:
            '6×0.65 + 11×0.35 = 3.90 + 3.85 = S/ 7.75.',
        },
        {
          exercise: 'Ejercicio 5',
          prompt:
            'Beauty Glow tiene MC de S/ 17, S/ 24 y S/ 18 con participaciones 50%, 30% y 20%. Si CF = S/ 52,000, ¿qué punto de equilibrio aproximado resulta?',
          options: ['2,695 unidades', '2,400 unidades', '3,000 unidades'],
          answerIndex: 0,
          explanation:
            'MC ponderado = 17×0.50 + 24×0.30 + 18×0.20 = 19.30. Luego 52,000 ÷ 19.30 ≈ 2,695.',
        },
      ],
    },
  },
  {
    id: 'u2-s3',
    unitId: unitTwo.id,
    unitLabel: unitTwo.label,
    unitTitle: unitTwo.title,
    weekNumber: 3,
    label: 'Semana 3',
    title: 'Costos relevantes en decisiones a corto plazo',
    summary:
      'Cómo elegir entre alternativas usando solo los costos e ingresos que realmente cambian con la decisión.',
    theoryPdf: asset('/materials/unidad2/semana3/teoria.pdf'),
    exercisesPdf: asset('/materials/unidad2/semana3/ejercicios.pdf'),
    solutionsPdf: asset('/materials/unidad2/semana3/soluciones.pdf'),
    theory: {
      headline: 'No todo costo debe entrar en la decisión',
      intro:
        'Los costos relevantes son futuros, cambian entre alternativas y ayudan a decidir sin dejarse arrastrar por gastos hundidos o datos que ya no modifican el resultado.',
      points: [
        'Los costos relevantes son futuros, previsibles y dependen del contexto de decisión.',
        'Los costos hundidos no influyen porque ya ocurrieron.',
        'Entre las aplicaciones comunes están pedidos especiales, fabricar o comprar y eliminar productos.',
        'Se comparan márgenes, costos evitables y costos diferenciales para elegir la mejor alternativa.',
      ],
      formulas: [
        'Margen de contribución = Ventas − Costos variables',
        'Utilidad = Margen de contribución − Costos fijos',
        'Costo diferencial = Costo alternativa A − Costo alternativa B',
      ],
    },
    practice: {
      title: 'Ayuda a la Sra. Torres a decidir entre alternativas',
      intro:
        'La Sra. Torres recibió varios pedidos especiales y propuestas en Constructora Andina. Antes de la reunión necesita separar lo realmente relevante.',
      goal: 'Elige la alternativa correcta en 5 decisiones de corto plazo.',
      backgroundSrc: asset('/novel/backgrounds/office.webp'),
      protagonistId: 'senora-torres',
      protagonistGreeting:
        'Tengo varias decisiones urgentes encima del escritorio. Ayúdenme a ver qué costos sí cuentan y cuáles ya están hundidos antes de responder.',
      storyHeadline: 'La Sra. Torres revisa decisiones urgentes en su oficina',
      cast: ['senora-torres', 'profesor-salazar'],
      externalGameUrl:
        'https://es.educaplay.com/juego/29166738-costos_relevantes_toma_de_decisiones.html',
      questions: [
        {
          exercise: 'Ejercicio 1',
          prompt:
            'Pedido especial de 200 polos a S/ 28. Costos relevantes por polo: tela S/ 11, mano de obra S/ 7 y comisión S/ 2. ¿Qué utilidad total genera el pedido?',
          options: ['S/ 1,600', 'S/ 800', 'S/ 4,000'],
          answerIndex: 0,
          explanation:
            'Costo relevante unitario = 11 + 7 + 2 = 20. Ganancia por polo = 28 − 20 = 8. Total = 8×200 = S/ 1,600.',
        },
        {
          exercise: 'Ejercicio 2',
          prompt:
            'Fabricar una pieza cuesta S/ 14 de material y S/ 6 de mano de obra; los S/ 5 fijos continuarán. Un proveedor la vende a S/ 22. ¿Qué conviene?',
          options: ['Fabricar', 'Comprar', 'Es indiferente'],
          answerIndex: 0,
          explanation:
            'El costo relevante de fabricar es S/ 20. Como comprar cuesta S/ 22, fabricar ahorra S/ 2 por unidad.',
        },
        {
          exercise: 'Ejercicio 3',
          prompt:
            'Producto A: ventas S/ 18,000, costos variables S/ 10,000, costos fijos evitables S/ 3,000 y no evitables S/ 2,000. ¿Conviene eliminarlo?',
          options: ['No, aporta utilidad', 'Sí, porque tiene costos fijos', 'Sí, porque vende poco'],
          answerIndex: 0,
          explanation:
            'Su margen es 8,000 y su utilidad actual 3,000. Además, al eliminarlo solo se ahorrarían 3,000 evitables, perdiendo un margen mayor.',
        },
        {
          exercise: 'Ejercicio 4',
          prompt:
            'Alternativa A cuesta S/ 35,000 y la B cuesta S/ 29,000. ¿Cuál es el costo diferencial y qué alternativa conviene?',
          options: [
            'S/ 6,000 y conviene B',
            'S/ 4,000 y conviene A',
            'S/ 64,000 y conviene B',
          ],
          answerIndex: 0,
          explanation:
            '35,000 − 29,000 = S/ 6,000. La alternativa B es la menos costosa.',
        },
        {
          exercise: 'Ejercicio 5',
          prompt:
            'Pedido de 300 mochilas a S/ 45. Costos por unidad: 18 + 10 + 4; además se alquila una máquina por S/ 900. ¿Cuál es la utilidad adicional?',
          options: ['S/ 3,000', 'S/ 3,900', 'S/ 900'],
          answerIndex: 0,
          explanation:
            'Ingreso = 13,500. Costo relevante = 300×32 + 900 = 10,500. Utilidad adicional = 3,000.',
        },
      ],
    },
  },
  {
    id: 'u2-s4',
    unitId: unitTwo.id,
    unitLabel: unitTwo.label,
    unitTitle: unitTwo.title,
    weekNumber: 4,
    label: 'Semana 4',
    title: 'Variables del modelo costo-volumen-utilidad',
    summary:
      'Efecto de cambiar costos variables, precios, costos fijos y volumen de operaciones sobre el margen y la utilidad.',
    theoryPdf: asset('/materials/unidad2/semana4/teoria.pdf'),
    exercisesPdf: asset('/materials/unidad2/semana4/ejercicios.pdf'),
    solutionsPdf: asset('/materials/unidad2/semana4/soluciones.pdf'),
    theory: {
      headline: 'Mover una variable cambia toda la lectura del negocio',
      intro:
        'La semana final revisa cómo reaccionan el margen de contribución, el punto de equilibrio y la utilidad cuando cambian precio, costo variable, costo fijo o volumen.',
      points: [
        'Si aumenta el costo variable, el margen baja y se necesita vender más.',
        'Si sube el precio, el margen mejora; si baja, se requieren más unidades para ganar lo mismo.',
        'Si aumentan los costos fijos, sube el punto de equilibrio.',
        'Si crece el volumen vendido, la utilidad aumenta siempre que el margen unitario sea positivo.',
      ],
      formulas: [
        'MCu = Precio − Costo variable',
        'PE = Costos fijos ÷ MCu',
        'Utilidad = (MCu × Unidades vendidas) − Costos fijos',
      ],
    },
    practice: {
      title: 'Repasa con el Profesor Salazar los cambios del modelo CVU',
      intro:
        'El profesor Salazar quiere asegurarse de que el grupo entendió cómo reacciona el negocio cuando cambian las variables. Es la última prueba de la unidad.',
      goal: 'Resuelve los 5 casos de sensibilidad del modelo CVU.',
      backgroundSrc: asset('/novel/backgrounds/classroom.webp'),
      protagonistId: 'profesor-salazar',
      protagonistGreeting:
        'Hola, hoy los pondré a prueba para ver si todo quedó claro. Resolvamos estos casos y vean cómo se mueve la utilidad cuando cambia cada variable.',
      storyHeadline: 'El profesor Salazar cierra la unidad con un repaso',
      cast: ['profesor-salazar', 'maria'],
      externalGameUrl:
        'https://es.educaplay.com/juego/29168066-si_o_no_desafio_cvu.html',
      questions: [
        {
          exercise: 'Ejercicio 1',
          prompt:
            'SportFit vende polos a S/ 80, con CVU S/ 50 y CF S/ 12,000. Si el CVU sube a S/ 60, ¿qué pasa?',
          options: [
            'El MC baja de S/ 30 a S/ 20 y el PE sube de 400 a 600 unidades',
            'El MC sube de S/ 30 a S/ 40 y el PE baja',
            'No cambia ni el MC ni el PE',
          ],
          answerIndex: 0,
          explanation:
            'Antes: MC 30 y PE 12,000÷30 = 400. Después: MC 20 y PE 12,000÷20 = 600.',
        },
        {
          exercise: 'Ejercicio 2',
          prompt:
            'MochiTrend baja su precio de S/ 120 a S/ 100; el CVU sigue en S/ 70 y CF = S/ 20,000. ¿Cuál es el nuevo margen y el nuevo PE?',
          options: [
            'MC S/ 30 y PE ≈ 667 unidades',
            'MC S/ 50 y PE 400 unidades',
            'MC S/ 20 y PE 1,000 unidades',
          ],
          answerIndex: 0,
          explanation:
            'Con el nuevo precio, MC = 100 − 70 = 30. El punto de equilibrio pasa a 20,000 ÷ 30 ≈ 667.',
        },
        {
          exercise: 'Ejercicio 3',
          prompt:
            'Urban Steps mantiene MC de S/ 60, pero sus costos fijos suben de S/ 18,000 a S/ 24,000. ¿Cómo cambia el punto de equilibrio?',
          options: ['De 300 a 400 unidades', 'De 400 a 300 unidades', 'Se mantiene en 300'],
          answerIndex: 0,
          explanation:
            'PE inicial = 18,000÷60 = 300. Nuevo PE = 24,000÷60 = 400 unidades.',
        },
        {
          exercise: 'Ejercicio 4',
          prompt:
            'TimeStyle vende relojes con MC S/ 80 y CF S/ 16,000. ¿Qué utilidades obtiene con 300 y 500 unidades?',
          options: [
            'S/ 8,000 y S/ 24,000',
            'S/ 24,000 y S/ 40,000',
            'S/ 16,000 y S/ 24,000',
          ],
          answerIndex: 0,
          explanation:
            '300×80 − 16,000 = 8,000. Luego, 500×80 − 16,000 = 24,000.',
        },
        {
          exercise: 'Ejercicio 5',
          prompt:
            'ThermoSport tiene precio S/ 90, CVU S/ 55, CF S/ 14,000 y vende 600 unidades. Si el precio baja a S/ 85, ¿qué ocurre con la utilidad?',
          options: [
            'Baja de S/ 7,000 a S/ 4,000',
            'Sube de S/ 7,000 a S/ 9,000',
            'Se mantiene en S/ 7,000',
          ],
          answerIndex: 0,
          explanation:
            'Antes: MC 35 y utilidad 35×600 − 14,000 = 7,000. Después: MC 30 y utilidad = 4,000.',
        },
      ],
    },
  },
]

export const presentationUnits: PresentationUnit[] = [
  {
    ...unitOne,
    weeks: presentationWeeks.filter((week) => week.unitId === unitOne.id),
  },
  {
    ...unitTwo,
    weeks: presentationWeeks.filter((week) => week.unitId === unitTwo.id),
  },
]

export const presentationSynthesis = [
  'La contabilidad gerencial transforma datos en decisiones internas.',
  'Los costos estándar permiten comparar lo planeado con lo real.',
  'El costeo variable separa lo fijo de lo variable para leer mejor la rentabilidad.',
  'El modelo CVU conecta precios, costos, volumen y utilidad.',
  'Los costos relevantes ayudan a elegir mejor entre alternativas de corto plazo.',
]

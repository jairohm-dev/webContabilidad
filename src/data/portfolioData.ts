export type LearningBlock = {
  title: string
  description: string
  points: string[]
}

export type PortfolioTopic = {
  code: string
  title: string
  summary: string
  subtopics: string[]
  theory: LearningBlock
  practice: LearningBlock
  playful: LearningBlock
}

export type PortfolioSection = {
  id: string
  title: string
  kicker: string
  summary: string
  accent: string
  visual: {
    title: string
    description: string
    items: string[]
    footer: string
  }
  topics: PortfolioTopic[]
}

export const portfolioData = {
  title: 'Contabilidad Gerencial',
  subtitle: 'Unidades I y II',
  summary:
    'Resumen de los temas trabajados en clase: información financiera, costos estándar, costeo variable y sistemas de costos aplicados a la toma de decisiones.',
  objective:
    'Reunir los contenidos de ambas unidades y mostrar cómo se relacionan con la planeación, el control y la toma de decisiones.',
  focusAreas: [
    'Información financiera',
    'Costos estándar',
    'Costeo variable',
    'Planeación de utilidades',
    'Costos relevantes',
  ],
  sections: [
    {
      id: 'unit-1',
      title: 'El papel de la información financiera en la toma de decisiones',
      kicker: 'Unidad I',
      summary:
        'La primera unidad aborda el papel de la contabilidad gerencial, los costos estándar, las desviaciones y el costeo variable.',
      accent: 'from-fuchsia-500 to-pink-400',
      visual: {
        title: 'Información → planeación → control → decisión',
        description:
          'Los temas de la unidad se conectan a partir de una misma secuencia de trabajo.',
        items: ['Información financiera', 'Planeación', 'Control', 'Decisión'],
        footer:
          'La información adquiere valor cuando ayuda a actuar con criterio.',
      },
      topics: [
        {
          code: '1.1',
          title: 'Fundamentos de contabilidad gerencial',
          summary:
            'Introduce el concepto, el objetivo y la relación entre contabilidad financiera, de costos y gerencial.',
          subtopics: [
            'Concepto de contabilidad administrativa o gerencial',
            'Objetivo de la contabilidad administrativa o gerencial',
            'Contabilidad financiera, contabilidad de costos y contabilidad gerencial',
            'Planeación',
            'Contraloría',
          ],
          theory: {
            title: 'Qué función cumple la contabilidad gerencial',
            description:
              'La contabilidad gerencial organiza información para apoyar decisiones internas, planear operaciones y controlar resultados.',
            points: [
              'La contabilidad financiera informa a usuarios externos.',
              'La contabilidad de costos determina y analiza costos.',
              'La contabilidad gerencial usa esa información para decidir.',
            ],
          },
          practice: {
            title: 'Clasificación de reportes',
            description:
              'A partir de tres casos, se distingue qué reporte corresponde a contabilidad financiera, de costos o gerencial.',
            points: [
              'Estado financiero para accionistas.',
              'Cálculo del costo de producción de un lote.',
              'Reporte interno para decidir si aumentar la producción.',
            ],
          },
          playful: {
            title: 'Relaciona concepto y función',
            description:
              'Actividad de emparejar cada tipo de contabilidad con el uso que le corresponde.',
            points: [
              'Usuarios externos',
              'Determinación de costos',
              'Planeación y control',
            ],
          },
        },
        {
          code: '1.2',
          title: 'Costos estándar',
          summary:
            'Revisa el gasto indirecto en la predeterminación de costos y la hoja de costos estándar.',
          subtopics: [
            'Gasto indirecto en este tipo de predeterminación',
            'Hoja de costos estándar',
          ],
          theory: {
            title: 'Costo previsto antes de producir',
            description:
              'El costo estándar fija una referencia previa para comparar después con el costo real.',
            points: [
              'Se predeterminan materiales, mano de obra y gastos indirectos.',
              'La hoja de costos estándar concentra la información base.',
              'Sirve para control y análisis posterior.',
            ],
          },
          practice: {
            title: 'Completar una hoja de costos estándar',
            description:
              'Se arma una hoja con cantidades, precios y gasto indirecto para obtener el costo estándar por unidad.',
            points: [
              'Cantidad estándar de insumos',
              'Precio estándar',
              'Gasto indirecto aplicado',
            ],
          },
          playful: {
            title: 'Construye la hoja',
            description:
              'Actividad para ubicar cada dato en la sección correcta de la hoja de costos.',
            points: [
              'Materiales directos',
              'Mano de obra directa',
              'Gastos indirectos',
            ],
          },
        },
        {
          code: '1.3',
          title: 'Mecánica contable del costo estándar',
          summary:
            'Explica el procedimiento parcial y las desviaciones entre costo real y costo estándar.',
          subtopics: [
            'Procedimiento parcial',
            'Desviaciones entre el costo real y el costo estándar',
            'Particularidad de los procesos en costo estándar',
          ],
          theory: {
            title: 'Cómo se registran las diferencias',
            description:
              'La mecánica contable permite reconocer cuándo el costo real se aparta del estándar y cómo interpretar esa diferencia.',
            points: [
              'El procedimiento parcial concentra ciertos registros.',
              'Las desviaciones pueden ser favorables o desfavorables.',
              'El análisis ayuda a explicar qué ocurrió en la operación.',
            ],
          },
          practice: {
            title: 'Cálculo de desviaciones',
            description:
              'Se comparan costo estándar y costo real para determinar la diferencia y clasificarla.',
            points: [
              'Costo estándar presupuestado',
              'Costo real incurrido',
              'Desviación favorable o desfavorable',
            ],
          },
          playful: {
            title: 'Detective de desviaciones',
            description:
              'A partir de pistas numéricas, se identifica dónde apareció la desviación.',
            points: [
              'Precio',
              'Cantidad',
              'Gasto indirecto',
            ],
          },
        },
        {
          code: '1.4',
          title: 'Costeo variable o directo',
          summary:
            'Diferencia costos variables y costos fijos según su comportamiento frente al nivel de actividad.',
          subtopics: [
            'Costos variables',
            'Costos fijos',
            'Costos variables vs. costos fijos',
          ],
          theory: {
            title: 'Cómo se comportan los costos',
            description:
              'El costeo variable separa los costos que cambian con la producción de aquellos que permanecen dentro de un rango relevante.',
            points: [
              'Los costos variables cambian con el volumen.',
              'Los costos fijos se mantienen dentro de cierto rango.',
              'La clasificación mejora el análisis del margen de contribución.',
            ],
          },
          practice: {
            title: 'Clasificación de costos',
            description:
              'Se revisa una lista de gastos y se calcula el costo total para distintos niveles de producción.',
            points: [
              'Materia prima',
              'Alquiler',
              'Comisión por venta',
            ],
          },
          playful: {
            title: 'Arrastra y clasifica',
            description:
              'Juego rápido para ubicar cada costo como fijo o variable.',
            points: [
              'Fijo',
              'Variable',
              'Revisión inmediata',
            ],
          },
        },
        {
          code: '1.5',
          title: 'Costeo variable en el estado de resultados',
          summary:
            'Relaciona el costeo variable con el estado de resultados y la segmentación de costos semivariables.',
          subtopics: [
            'Costeo variable y normas de información financiera',
            'Métodos de segmentación de costos semivariables',
          ],
          theory: {
            title: 'Presentación del resultado con enfoque variable',
            description:
              'El costeo variable permite observar la contribución y separar mejor los costos según su comportamiento.',
            points: [
              'Ventas menos costos variables da el margen de contribución.',
              'Los costos fijos se presentan por separado.',
              'Los costos semivariables pueden segmentarse para analizarlos.',
            ],
          },
          practice: {
            title: 'Armar un estado de resultados',
            description:
              'Se ordenan ventas, costos variables y costos fijos para obtener el margen de contribución y el resultado final.',
            points: [
              'Ventas',
              'Margen de contribución',
              'Segmentación de costo semivariable',
            ],
          },
          playful: {
            title: 'Ordena el estado',
            description:
              'Actividad para ubicar cada cuenta en el lugar correcto del estado de resultados.',
            points: [
              'Ventas',
              'Costos variables',
              'Costos fijos',
            ],
          },
        },
      ],
    },
    {
      id: 'unit-2',
      title: 'Sistemas de costos',
      kicker: 'Unidad II',
      summary:
        'La segunda unidad se centra en el modelo costo-volumen-utilidad, la planeación de utilidades, los costos relevantes y las variables que afectan la utilidad.',
      accent: 'from-violet-500 to-fuchsia-400',
      visual: {
        title: 'Variables que afectan la utilidad',
        description:
          'El resultado cambia cuando se modifica el precio, el volumen o la estructura de costos.',
        items: ['Precio de venta', 'Volumen', 'Costos variables', 'Costos fijos'],
        footer:
          'Utilidad = ventas − costos variables − costos fijos.',
      },
      topics: [
        {
          code: '2.1',
          title: 'Modelo costo-volumen-utilidad',
          summary:
            'Estudia la relación entre costos, volumen y utilidad por ecuación, contribución y representación gráfica.',
          subtopics: ['Por ecuación', 'Por contribución', 'Gráficamente'],
          theory: {
            title: 'Relación entre costos, ventas y utilidad',
            description:
              'El modelo CVU permite estudiar cómo cambia la utilidad cuando cambian el volumen de ventas o los costos.',
            points: [
              'Puede resolverse por ecuación.',
              'Puede expresarse mediante margen de contribución.',
              'También puede representarse gráficamente.',
            ],
          },
          practice: {
            title: 'Resolver por tres métodos',
            description:
              'Un mismo caso se desarrolla por ecuación, contribución y gráfico para comparar resultados.',
            points: [
              'Ingresos totales',
              'Costos totales',
              'Punto de equilibrio',
            ],
          },
          playful: {
            title: 'Encuentra el cruce',
            description:
              'Actividad visual para ubicar dónde se cruzan ingresos y costos totales.',
            points: [
              'Línea de ingresos',
              'Línea de costos',
              'Punto de equilibrio',
            ],
          },
        },
        {
          code: '2.2',
          title: 'Planeación de utilidades',
          summary:
            'Calcula el punto de equilibrio para empresas que manejan más de un artículo.',
          subtopics: [
            'Cálculo del punto de equilibrio para empresas con más de un artículo',
          ],
          theory: {
            title: 'Planear con mezcla de ventas',
            description:
              'Cuando una empresa vende varios productos, el punto de equilibrio depende de la participación de cada uno en la mezcla total.',
            points: [
              'Se considera el margen de contribución ponderado.',
              'La mezcla de ventas afecta el resultado.',
              'El equilibrio se calcula para el conjunto de productos.',
            ],
          },
          practice: {
            title: 'Punto de equilibrio multiproducto',
            description:
              'Se calcula el equilibrio de una empresa con dos artículos y una mezcla de ventas definida.',
            points: [
              'Margen por producto',
              'Mezcla de ventas',
              'Margen de contribución ponderado',
            ],
          },
          playful: {
            title: 'Cambia la mezcla',
            description:
              'Actividad donde se modifica el peso de cada producto y se observa cómo cambia el punto de equilibrio.',
            points: [
              'Producto A',
              'Producto B',
              'Nuevo equilibrio',
            ],
          },
        },
        {
          code: '2.3',
          title: 'Costos relevantes en decisiones de corto plazo',
          summary:
            'Distingue la información que cambia entre alternativas y que debe considerarse al decidir.',
          subtopics: [
            'Uso de los costos relevantes en la toma de decisiones a corto plazo',
          ],
          theory: {
            title: 'Qué costos deben considerarse',
            description:
              'Los costos relevantes son aquellos que cambian entre alternativas y afectan una decisión.',
            points: [
              'Deben ocurrir en el futuro.',
              'Deben diferir entre opciones.',
              'Los costos hundidos no cambian la decisión.',
            ],
          },
          practice: {
            title: 'Fabricar o comprar',
            description:
              'Se comparan dos alternativas usando únicamente los costos que cambian entre ellas.',
            points: [
              'Costo de fabricar',
              'Costo de comprar',
              'Ahorro o sobrecosto relevante',
            ],
          },
          playful: {
            title: 'Elige la alternativa',
            description:
              'Mini caso donde se selecciona la mejor decisión y se justifica con los costos relevantes.',
            points: [
              'Alternativa A',
              'Alternativa B',
              'Justificación',
            ],
          },
        },
        {
          code: '2.4',
          title: 'Variables del modelo costo-volumen-utilidad',
          summary:
            'Analiza el efecto de cambios en costos variables, precios, costos fijos y volumen de operaciones.',
          subtopics: [
            'Variación en los costos variables',
            'Variación en los precios de venta',
            'Variación en los costos fijos',
            'Variación en el volumen de las operaciones',
          ],
          theory: {
            title: 'Sensibilidad del resultado',
            description:
              'Cada variable del modelo CVU puede modificar el punto de equilibrio y la utilidad esperada.',
            points: [
              'Subir el precio mejora el margen si el volumen se mantiene.',
              'Aumentar costos variables reduce la contribución.',
              'Cambiar costos fijos altera el punto de equilibrio.',
            ],
          },
          practice: {
            title: 'Análisis de escenarios',
            description:
              'Se comparan cuatro escenarios cambiando una variable a la vez.',
            points: [
              'Precio de venta',
              'Costo variable',
              'Costo fijo',
              'Volumen de operaciones',
            ],
          },
          playful: {
            title: 'Laboratorio de variables',
            description:
              'Actividad con controles para mover precios, volumen y costos y observar el resultado.',
            points: [
              'Simulación',
              'Comparación',
              'Retroalimentación inmediata',
            ],
          },
        },
      ],
    },
  ] satisfies PortfolioSection[],
  comparisons: [
    {
      left: 'Contabilidad financiera',
      right: 'Contabilidad gerencial',
      leftPoints: [
        'Se dirige a usuarios externos',
        'Presenta resultados históricos',
        'Se rige por normas contables',
      ],
      rightPoints: [
        'Se usa dentro de la organización',
        'Apoya planeación y control',
        'Se adapta a las necesidades de gestión',
      ],
    },
    {
      left: 'Costos variables',
      right: 'Costos fijos',
      leftPoints: [
        'Cambian con el volumen de actividad',
        'Aumentan o disminuyen según la producción',
        'Ejemplo: materia prima',
      ],
      rightPoints: [
        'Se mantienen dentro de un rango relevante',
        'Existen aunque no haya producción',
        'Ejemplo: alquiler',
      ],
    },
  ],
  synthesis: [
    'La contabilidad gerencial apoya decisiones internas.',
    'Los costos estándar comparan lo previsto con lo real.',
    'El costeo variable separa costos fijos y variables.',
    'La planeación de utilidades incorpora el punto de equilibrio.',
    'Los costos relevantes ayudan a elegir entre alternativas de corto plazo.',
  ],
}

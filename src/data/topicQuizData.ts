export type TopicQuizQuestion = {
  prompt: string
  options: string[]
  answerIndex: number
  explanation: string
  difficulty?: 1 | 2 | 3
}

export type BossDescriptor = {
  name: string
  taunt: string
  victory: string
}

export const bossByTopic: Record<string, BossDescriptor> = {
  '1.1': {
    name: 'EL GLITCH FISCAL',
    taunt: 'Tus reportes no me detendrán...',
    victory: 'El primer firewall ha caído.',
  },
  '1.2': {
    name: 'LA SOMBRA ESTÁNDAR',
    taunt: 'Sin referencia, estás perdido.',
    victory: 'Has dominado el patrón estándar.',
  },
  '1.3': {
    name: 'EL DEVORADOR DE DESVIACIONES',
    taunt: 'Tus desviaciones serán mi alimento.',
    victory: 'Desviaciones bajo control.',
  },
  '1.4': {
    name: 'EL CAMALEÓN DE COSTOS',
    taunt: 'Fijo, variable, fijo... ¡quién sabe!',
    victory: 'Sus disfraces ya no te engañan.',
  },
  '1.5': {
    name: 'EL MAGO DEL MARGEN',
    taunt: 'Tu margen desaparecerá entre mis dedos.',
    victory: 'El margen está restaurado.',
  },
  '2.1': {
    name: 'EL TIRANO DEL EQUILIBRIO',
    taunt: 'Nunca encontrarás el punto exacto.',
    victory: 'Equilibrio alcanzado, tirano vencido.',
  },
  '2.2': {
    name: 'LA HIDRA MULTIPRODUCTO',
    taunt: 'Por cada producto, otra cabeza.',
    victory: 'Todas las cabezas, ponderadas.',
  },
  '2.3': {
    name: 'EL SEÑOR DEL COSTO HUNDIDO',
    taunt: 'El pasado siempre vuelve...',
    victory: 'El pasado ya no decide tu futuro.',
  },
  '2.4': {
    name: 'EL ARQUITECTO DEL CAOS',
    taunt: 'Cambiaré una variable y todo colapsará.',
    victory: 'Sensibilidad calibrada. Mainframe restaurado.',
  },
}

export const topicQuizByCode: Record<string, TopicQuizQuestion[]> = {
  '1.1': [
    {
      prompt: '¿Qué tipo de contabilidad se usa para planear y controlar decisiones internas?',
      options: ['Contabilidad financiera', 'Contabilidad gerencial', 'Auditoría externa'],
      answerIndex: 1,
      explanation: 'La contabilidad gerencial orienta planeación, control y decisiones internas.',
      difficulty: 1,
    },
    {
      prompt: '¿A quién se dirige principalmente la contabilidad financiera?',
      options: ['Usuarios externos', 'Solo gerentes', 'Personal de producción'],
      answerIndex: 0,
      explanation: 'La contabilidad financiera comunica a usuarios externos.',
      difficulty: 1,
    },
    {
      prompt: '¿Qué actividad se relaciona directamente con anticipar acciones?',
      options: ['Planeación', 'Contraloría', 'Registro histórico'],
      answerIndex: 0,
      explanation: 'La planeación define acciones antes de ejecutarlas.',
      difficulty: 1,
    },
    {
      prompt: '¿Cuál es la función de la contraloría dentro de la gerencia?',
      options: [
        'Vigilar el cumplimiento de planes y resultados',
        'Vender productos finales',
        'Calcular nóminas de operación',
      ],
      answerIndex: 0,
      explanation: 'La contraloría asegura que las cifras se alineen con los planes.',
      difficulty: 2,
    },
    {
      prompt: 'Comparada con la contabilidad de costos, la gerencial se enfoca más en…',
      options: [
        'La toma de decisiones futuras',
        'El cálculo unitario de producción',
        'El cumplimiento tributario externo',
      ],
      answerIndex: 0,
      explanation: 'Costos provee el dato; la gerencial lo usa para decidir.',
      difficulty: 2,
    },
  ],
  '1.2': [
    {
      prompt: '¿Para qué sirve principalmente una hoja de costos estándar?',
      options: [
        'Para registrar ventas futuras',
        'Para comparar lo previsto con lo real',
        'Para calcular impuestos',
      ],
      answerIndex: 1,
      explanation: 'La hoja estándar es la base de comparación frente al costo real.',
      difficulty: 1,
    },
    {
      prompt: '¿Qué se predetermina dentro de un costo estándar?',
      options: [
        'Materiales, mano de obra y gastos indirectos',
        'Solo ingresos',
        'Solo utilidades',
      ],
      answerIndex: 0,
      explanation: 'El estándar contempla los tres elementos del costo.',
      difficulty: 1,
    },
    {
      prompt: '¿Qué aporta el costo estándar al control?',
      options: ['Una referencia previa', 'Una factura de venta', 'Una utilidad ya realizada'],
      answerIndex: 0,
      explanation: 'Sirve como parámetro previo para evaluar la ejecución real.',
      difficulty: 1,
    },
    {
      prompt: 'En un sistema estándar, una variación FAVORABLE en materiales ocurre cuando…',
      options: [
        'El precio real es menor al estándar',
        'El consumo real es mayor al estándar',
        'Las ventas aumentan',
      ],
      answerIndex: 0,
      explanation: 'Variación favorable: real es mejor (menor costo) que el estándar.',
      difficulty: 2,
    },
    {
      prompt: '¿Cuál es la unidad típica para el costo estándar de mano de obra?',
      options: [
        'Tarifa por hora y horas estándar por unidad',
        'Total anual sin desglose',
        'Costo de la materia prima',
      ],
      answerIndex: 0,
      explanation: 'Se predetermina por tarifa y por horas requeridas por unidad.',
      difficulty: 2,
    },
  ],
  '1.3': [
    {
      prompt: 'Si el costo real fue menor al estándar, la desviación suele considerarse…',
      options: ['Favorable', 'Fija', 'Irrelevante'],
      answerIndex: 0,
      explanation: 'Real menor al previsto = diferencia favorable.',
      difficulty: 1,
    },
    {
      prompt: '¿Qué se compara para obtener una desviación?',
      options: ['Costo real y costo estándar', 'Ventas y caja', 'Activos y pasivos'],
      answerIndex: 0,
      explanation: 'La desviación compara real contra estándar.',
      difficulty: 1,
    },
    {
      prompt: '¿Para qué sirve analizar una desviación?',
      options: ['Para explicar qué ocurrió', 'Para eliminar todo costo fijo', 'Para cambiar impuestos'],
      answerIndex: 0,
      explanation: 'Ayuda a interpretar por qué el resultado difirió de lo esperado.',
      difficulty: 1,
    },
    {
      prompt: 'La desviación en cantidad de materiales se calcula como…',
      options: [
        '(Cantidad real − Cantidad estándar) × Precio estándar',
        'Cantidad real × Precio real',
        'Precio real − Precio estándar',
      ],
      answerIndex: 0,
      explanation: 'Mide diferencia de consumo valorada al precio estándar.',
      difficulty: 3,
    },
    {
      prompt: '¿Quién típicamente es responsable de una desviación en precio?',
      options: [
        'El área de compras',
        'El operario de la máquina',
        'El cliente final',
      ],
      answerIndex: 0,
      explanation: 'Compras negocia precios; producción controla cantidades.',
      difficulty: 2,
    },
  ],
  '1.4': [
    {
      prompt: '¿Cuál de estos ejemplos corresponde a un costo variable?',
      options: ['Alquiler', 'Materia prima', 'Seguro anual'],
      answerIndex: 1,
      explanation: 'La materia prima cambia con el volumen producido.',
      difficulty: 1,
    },
    {
      prompt: '¿Qué suele pasar con un costo fijo dentro del rango relevante?',
      options: ['Se mantiene constante', 'Cambia con cada unidad', 'Desaparece'],
      answerIndex: 0,
      explanation: 'Los fijos permanecen constantes dentro de un rango de actividad.',
      difficulty: 1,
    },
    {
      prompt: '¿Qué ayuda a analizar el costeo variable?',
      options: ['El comportamiento de los costos', 'Solo los activos', 'La nómina pasada'],
      answerIndex: 0,
      explanation: 'Separar fijos y variables permite analizar su comportamiento.',
      difficulty: 1,
    },
    {
      prompt: 'En el costeo variable, los costos fijos de fábrica se tratan como…',
      options: ['Gasto del periodo', 'Parte del inventario', 'Costo del producto'],
      answerIndex: 0,
      explanation: 'No se inventariar en variable; van al periodo en que ocurren.',
      difficulty: 3,
    },
    {
      prompt: 'Un costo semivariable contiene…',
      options: [
        'Una parte fija y una variable',
        'Solo elementos fijos',
        'Solo elementos variables',
      ],
      answerIndex: 0,
      explanation: 'Combina ambos comportamientos.',
      difficulty: 2,
    },
  ],
  '1.5': [
    {
      prompt: 'En el costeo variable, ventas menos costos variables permite obtener…',
      options: ['Margen de contribución', 'Costo fijo', 'Activo corriente'],
      answerIndex: 0,
      explanation: 'Eso da el margen disponible para cubrir CF y aportar utilidad.',
      difficulty: 1,
    },
    {
      prompt: '¿Cómo se presentan los costos fijos en este enfoque?',
      options: ['Por separado', 'Dentro de ventas', 'Como efectivo'],
      answerIndex: 0,
      explanation: 'El costeo variable los exhibe separados para mayor claridad.',
      difficulty: 1,
    },
    {
      prompt: '¿Qué tipo de costo puede requerir segmentación?',
      options: ['Semivariable', 'Totalmente fijo', 'Inexistente'],
      answerIndex: 0,
      explanation: 'Los semivariables se segmentan en su parte fija y variable.',
      difficulty: 1,
    },
    {
      prompt: 'En un EERR de costeo variable, primero se presentan…',
      options: ['Ventas y costos variables', 'Solo gastos fijos', 'Solo impuestos'],
      answerIndex: 0,
      explanation: 'Se obtiene primero el margen y luego se restan los fijos.',
      difficulty: 2,
    },
    {
      prompt: 'Si el margen unitario es 30 y se venden 1000 unidades, el margen total es…',
      options: ['30000', '3000', '30'],
      answerIndex: 0,
      explanation: '30 × 1000 = 30000.',
      difficulty: 2,
    },
  ],
  '2.1': [
    {
      prompt: '¿Qué relaciona el modelo costo-volumen-utilidad?',
      options: [
        'Costos, volumen y utilidad',
        'Activos, pasivos y patrimonio',
        'Ventas históricas y auditoría',
      ],
      answerIndex: 0,
      explanation: 'CVU estudia cómo se conectan costos, volumen y utilidad.',
      difficulty: 1,
    },
    {
      prompt: '¿Cuál es una forma válida de resolver el modelo CVU?',
      options: ['Por ecuación', 'Por inventario físico', 'Por depreciación'],
      answerIndex: 0,
      explanation: 'Se resuelve por ecuación, por contribución o gráficamente.',
      difficulty: 1,
    },
    {
      prompt: '¿Qué punto muestra dónde ingresos y costos se igualan?',
      options: ['Punto de equilibrio', 'Margen bruto', 'Costo hundido'],
      answerIndex: 0,
      explanation: 'En el punto de equilibrio no hay utilidad ni pérdida.',
      difficulty: 1,
    },
    {
      prompt: 'PE en unidades = CF / …',
      options: [
        '(Precio − CVU)',
        '(Ventas + CV)',
        'CF / utilidad',
      ],
      answerIndex: 0,
      explanation: 'Costos fijos divididos entre el margen unitario.',
      difficulty: 2,
    },
    {
      prompt: 'Si CF = 10000, Precio = 50 y CVU = 30, el PE en unidades es…',
      options: ['500', '200', '333'],
      answerIndex: 0,
      explanation: '10000 / (50−30) = 500 unidades.',
      difficulty: 3,
    },
  ],
  '2.2': [
    {
      prompt:
        'Cuando una empresa vende varios productos, ¿qué elemento resulta clave para calcular el punto de equilibrio?',
      options: [
        'La mezcla de ventas',
        'El saldo de caja',
        'La depreciación acumulada',
      ],
      answerIndex: 0,
      explanation: 'La mezcla afecta el margen ponderado y el PE multiproducto.',
      difficulty: 2,
    },
    {
      prompt: '¿Qué margen se usa en empresas con más de un artículo?',
      options: [
        'Margen de contribución ponderado',
        'Margen bruto histórico',
        'Margen tributario',
      ],
      answerIndex: 0,
      explanation: 'Se pondera por la participación de cada producto.',
      difficulty: 2,
    },
    {
      prompt: 'Si cambia la mezcla de ventas, el punto de equilibrio…',
      options: ['Puede cambiar', 'Nunca cambia', 'Desaparece'],
      answerIndex: 0,
      explanation: 'La mezcla modifica el aporte promedio y altera el PE.',
      difficulty: 2,
    },
    {
      prompt: 'Para planear una utilidad meta, en CVU se suma…',
      options: [
        'La utilidad meta a los costos fijos',
        'La utilidad meta a las ventas',
        'La utilidad meta al CVU',
      ],
      answerIndex: 0,
      explanation: 'PE meta = (CF + utilidad) / margen unitario.',
      difficulty: 3,
    },
    {
      prompt: 'Si producto A tiene MC=20 con peso 0.6 y B MC=10 con peso 0.4, MC ponderado es…',
      options: ['16', '15', '12'],
      answerIndex: 0,
      explanation: '20×0.6 + 10×0.4 = 12 + 4 = 16.',
      difficulty: 3,
    },
  ],
  '2.3': [
    {
      prompt: '¿Qué caracteriza a un costo relevante?',
      options: ['Es histórico', 'Cambia entre alternativas', 'Nunca se modifica'],
      answerIndex: 1,
      explanation: 'Un relevante debe cambiar entre opciones futuras.',
      difficulty: 1,
    },
    {
      prompt: '¿Qué costo NO debería influir en una decisión futura?',
      options: ['Costo hundido', 'Costo diferencial', 'Costo relevante'],
      answerIndex: 0,
      explanation: 'El hundido ya ocurrió; no cambia entre alternativas.',
      difficulty: 1,
    },
    {
      prompt: '¿Qué ejemplo pertenece a una decisión de corto plazo?',
      options: ['Fabricar o comprar', 'Emitir acciones', 'Cambiar de país'],
      answerIndex: 0,
      explanation: 'Fabricar/comprar es clásico análisis con costos relevantes.',
      difficulty: 2,
    },
    {
      prompt: 'En una decisión de aceptar un pedido especial, ¿qué cuenta?',
      options: [
        'Solo los costos incrementales',
        'Todos los costos totales',
        'Solo costos fijos',
      ],
      answerIndex: 0,
      explanation: 'Pesan únicamente los costos que ese pedido provoca.',
      difficulty: 2,
    },
    {
      prompt: 'Un costo de oportunidad representa…',
      options: [
        'El beneficio renunciado de la alternativa no elegida',
        'Un costo histórico irrecuperable',
        'Un activo intangible',
      ],
      answerIndex: 0,
      explanation: 'Es lo que pierdes por no tomar la otra opción.',
      difficulty: 3,
    },
  ],
  '2.4': [
    {
      prompt:
        'Si aumentan los costos variables y todo lo demás permanece igual, ¿qué ocurre con el margen de contribución?',
      options: ['Aumenta', 'Disminuye', 'No cambia'],
      answerIndex: 1,
      explanation: 'Al subir los costos variables, queda menos contribución por unidad.',
      difficulty: 2,
    },
    {
      prompt: '¿Qué variable puede modificar directamente el punto de equilibrio?',
      options: ['Costos fijos', 'Color del producto', 'Nombre del gerente'],
      answerIndex: 0,
      explanation: 'CF, CV, precio o volumen afectan el análisis CVU.',
      difficulty: 1,
    },
    {
      prompt: 'Si sube el precio y el volumen se mantiene, el margen por unidad…',
      options: ['Aumenta', 'Disminuye', 'No existe'],
      answerIndex: 0,
      explanation: 'Mayor precio = mayor margen si CV no cambia.',
      difficulty: 2,
    },
    {
      prompt: 'Margen de seguridad mide…',
      options: [
        'Qué tanto pueden bajar las ventas antes de pérdida',
        'El IVA cobrado',
        'La depreciación acumulada',
      ],
      answerIndex: 0,
      explanation: 'Distancia entre ventas reales y el PE.',
      difficulty: 3,
    },
    {
      prompt: 'Apalancamiento operativo alto significa…',
      options: [
        'Pequeños cambios en ventas generan grandes cambios en utilidad',
        'No hay costos fijos',
        'Las ventas son nulas',
      ],
      answerIndex: 0,
      explanation: 'Una estructura con altos CF amplifica el efecto del volumen.',
      difficulty: 3,
    },
  ],
}

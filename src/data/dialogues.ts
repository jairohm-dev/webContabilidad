export type DialogueLine = {
  speaker: string
  text: string
}

export const classroomDialogue: DialogueLine[] = [
  {
    speaker: 'Profesor',
    text: 'Buenos días, hoy veremos cómo la información financiera ayuda a tomar mejores decisiones dentro de una empresa.',
  },
  {
    speaker: 'Profesor',
    text: 'Primero entendamos los conceptos; luego saldrás a aplicarlos en negocios reales.',
  },
]

export const marketDialogue: DialogueLine[] = [
  {
    speaker: 'Dueño de la bodega',
    text: 'Hola, necesito tomar mejores decisiones para mi negocio. ¿Puedes ayudarme usando lo que aprendiste en clase?',
  },
]

export const companyDialogue: DialogueLine[] = [
  {
    speaker: 'Gerente',
    text: 'Tenemos costos fijos, costos variables y queremos saber cuántas unidades vender para obtener utilidad. Ayúdanos a decidir.',
  },
]

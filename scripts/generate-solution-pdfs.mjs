import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(scriptDir, '..')
const dataFile = path.join(rootDir, 'src/data/presentationWeeksData.ts')
const source = fs.readFileSync(dataFile, 'utf8')
const transpiled = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText
const dataUrl = `data:text/javascript;base64,${Buffer.from(transpiled).toString('base64')}`
const { presentationWeeks } = await import(dataUrl)

for (const week of presentationWeeks) {
  const lines = buildSolutionLines(week)
  const pages = paginate(lines)
  const pdf = buildPdf(pages)
  const outputPath = path.join(rootDir, 'public', week.solutionsPdf.replace(/^\//, ''))

  fs.mkdirSync(path.dirname(outputPath), { recursive: true })
  fs.writeFileSync(outputPath, pdf)
  console.log(`generated ${path.relative(rootDir, outputPath)}`)
}

function buildSolutionLines(week) {
  const lines = [
    {
      text: 'Soluciones de ejercicios',
      font: 'bold',
      size: 18,
      gapAfter: 8,
    },
    {
      text: `${week.unitLabel} - ${week.label}`,
      font: 'bold',
      size: 13,
      gapAfter: 4,
    },
    {
      text: week.title,
      font: 'regular',
      size: 11,
      gapAfter: 12,
    },
  ]

  for (const question of week.practice.questions) {
    lines.push({
      text: question.exercise,
      font: 'bold',
      size: 12,
      gapBefore: 4,
      gapAfter: 4,
    })

    lines.push(
      ...wrapText(question.prompt, 92).map((text) => ({
        text,
        font: 'regular',
        size: 10.5,
      })),
    )

    lines.push({
      text: `Respuesta correcta: ${question.options[question.answerIndex]}`,
      font: 'bold',
      size: 10.5,
      gapBefore: 4,
    })

    lines.push(
      ...wrapText(`Explicacion: ${question.explanation}`, 92).map((text) => ({
        text,
        font: 'regular',
        size: 10.5,
      })),
    )

    lines.push({
      text: '',
      font: 'regular',
      size: 10.5,
      gapAfter: 6,
    })
  }

  return lines
}

function paginate(lines) {
  const pages = []
  let page = []
  let used = 0
  const pageHeight = 684

  for (const line of lines) {
    const lineHeight = line.size * 1.35
    const gapBefore = line.gapBefore ?? 0
    const gapAfter = line.gapAfter ?? 0
    const height = gapBefore + lineHeight + gapAfter

    if (used + height > pageHeight && page.length > 0) {
      pages.push(page)
      page = []
      used = 0
    }

    page.push(line)
    used += height
  }

  if (page.length > 0) pages.push(page)
  return pages
}

function buildPdf(pages) {
  const objects = []
  const addObject = (content) => {
    objects.push(content)
    return objects.length
  }

  const catalogId = addObject('<< /Type /Catalog /Pages 2 0 R >>')
  const pagesId = addObject('')
  const regularFontId = addObject(
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  )
  const boldFontId = addObject(
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
  )

  const pageIds = []

  pages.forEach((page, pageIndex) => {
    const content = buildPageContent(page, pageIndex + 1, pages.length)
    const contentId = addObject(
      `<< /Length ${Buffer.byteLength(content, 'latin1')} >>\nstream\n${content}\nendstream`,
    )
    const pageId = addObject(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${regularFontId} 0 R /F2 ${boldFontId} 0 R >> >> /Contents ${contentId} 0 R >>`,
    )
    pageIds.push(pageId)
  })

  objects[pagesId - 1] =
    `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`

  let pdf = '%PDF-1.4\n'
  const offsets = [0]

  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(pdf, 'latin1'))
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`
  })

  const xrefOffset = Buffer.byteLength(pdf, 'latin1')
  pdf += `xref\n0 ${objects.length + 1}\n`
  pdf += '0000000000 65535 f \n'
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`
  })
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\n`
  pdf += `startxref\n${xrefOffset}\n%%EOF`

  return Buffer.from(pdf, 'latin1')
}

function buildPageContent(lines, pageNumber, pageCount) {
  const commands = []
  let y = 744

  for (const line of lines) {
    y -= line.gapBefore ?? 0
    commands.push(
      'BT',
      `/${line.font === 'bold' ? 'F2' : 'F1'} ${line.size} Tf`,
      `1 0 0 1 48 ${y.toFixed(2)} Tm`,
      `(${escapePdfText(normalizeText(line.text))}) Tj`,
      'ET',
    )
    y -= line.size * 1.35 + (line.gapAfter ?? 0)
  }

  commands.push(
    'BT',
    '/F1 9 Tf',
    '1 0 0 1 48 30 Tm',
    `(${escapePdfText(`Pagina ${pageNumber} de ${pageCount}`)}) Tj`,
    'ET',
  )

  return commands.join('\n')
}

function wrapText(text, maxChars) {
  const words = normalizeText(text).split(/\s+/)
  const lines = []
  let current = ''

  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (next.length <= maxChars) {
      current = next
      continue
    }

    if (current) lines.push(current)
    current = word
  }

  if (current) lines.push(current)
  return lines
}

function normalizeText(text) {
  return text
    .replaceAll('−', '-')
    .replaceAll('–', '-')
    .replaceAll('—', '-')
    .replaceAll('≈', 'aprox.')
    .replaceAll('“', '"')
    .replaceAll('”', '"')
    .replaceAll('’', "'")
}

function escapePdfText(text) {
  return text.replaceAll('\\', '\\\\').replaceAll('(', '\\(').replaceAll(')', '\\)')
}

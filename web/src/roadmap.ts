// Parses the markdown files in ../roadmap into phases and days.
// The markdown stays the single source of truth: edit a .md file and the site updates.

const files = import.meta.glob('../../roadmap/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export type DayType = 'learn' | 'build' | 'capstone' | 'job'

export interface Day {
  /** First day number covered by this entry. */
  start: number
  /** Last day number (same as start unless the entry spans days, e.g. 151–154). */
  end: number
  type: DayType
  title: string
  body: string
  phase: number
}

export interface Capstone {
  number: number
  title: string
  range: string
  pitch: string
  footer: string
}

export interface Phase {
  number: number
  file: string
  title: string
  range: string
  intro: string
  days: Day[]
  capstone?: Capstone
  extras: string
}

export interface Roadmap {
  overview: string
  phases: Phase[]
  days: Day[]
}

const stripEmoji = (s: string) => s.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]\uFE0F?/gu, '').trim()

function parseDayHeading(line: string, inCapstone: boolean, phase: number): Omit<Day, 'body'> | null {
  const m = line.match(/^###\s+Days?\s+(\d+)(?:\s*[–-]\s*(\d+))?\s*(?:·|:)\s*(.*)$/)
  if (!m) return null
  const start = Number(m[1])
  const end = m[2] ? Number(m[2]) : start
  let rest = m[3].trim()
  let type: DayType = inCapstone ? 'capstone' : 'job'
  const typed = rest.match(/^(LEARN|BUILD)\s*·\s*(.*)$/)
  if (typed) {
    type = typed[1] === 'LEARN' ? 'learn' : 'build'
    rest = typed[2]
  }
  return { start, end, type, title: stripEmoji(rest), phase }
}

function parsePhase(file: string, text: string): Phase {
  const lines = text.split('\n')
  const head = lines[0].match(/^#\s+Phase\s+(\d+):\s*(.*?)\s*\((Days\s+[^)]+)\)\s*$/)
  if (!head) throw new Error(`Unexpected phase heading in ${file}: ${lines[0]}`)
  const number = Number(head[1])

  const intro: string[] = []
  const extras: string[] = []
  const days: Day[] = []
  let capstone: Capstone | undefined
  let capstonePitch: string[] = []
  let capstoneFooter: string[] = []

  type Mode = 'intro' | 'day' | 'capstonePitch' | 'capstoneFooter' | 'extras'
  let mode: Mode = 'intro'
  let inCapstone = false
  let current: { meta: Omit<Day, 'body'>; body: string[] } | null = null

  const flushDay = () => {
    if (current) days.push({ ...current.meta, body: current.body.join('\n').trim() })
    current = null
  }

  for (const line of lines.slice(1)) {
    const cap = line.match(/^##\s+.*Capstone\s+(\d+)[^(]*\((Days\s+[^)]+)\):\s*(.*)$/)
    if (cap) {
      flushDay()
      inCapstone = true
      mode = 'capstonePitch'
      capstone = { number: Number(cap[1]), range: cap[2], title: stripEmoji(cap[3]), pitch: '', footer: '' }
      continue
    }
    if (/^##\s/.test(line)) {
      // Any other second-level heading (e.g. "Salary negotiation basics") is extra phase material.
      flushDay()
      inCapstone = false
      mode = 'extras'
      extras.push(line)
      continue
    }
    const dayMeta = line.startsWith('###') ? parseDayHeading(line, inCapstone, number) : null
    if (dayMeta && mode !== 'extras') {
      flushDay()
      current = { meta: dayMeta, body: [] }
      mode = 'day'
      continue
    }
    // Capstone days are bullet lists; a bold paragraph after them is the capstone summary.
    if (mode === 'day' && inCapstone && /^\*\*/.test(line)) {
      flushDay()
      mode = 'capstoneFooter'
    }
    if (line.trim() === '---' && mode !== 'extras') continue

    switch (mode) {
      case 'intro': intro.push(line); break
      case 'day': current!.body.push(line); break
      case 'capstonePitch': capstonePitch.push(line); break
      case 'capstoneFooter': capstoneFooter.push(line); break
      case 'extras': extras.push(line); break
    }
  }
  flushDay()

  if (capstone) {
    capstone.pitch = capstonePitch.join('\n').trim()
    capstone.footer = capstoneFooter.join('\n').trim()
  }

  return {
    number,
    file,
    title: head[2],
    range: head[3],
    intro: intro.join('\n').trim(),
    days,
    capstone,
    extras: extras.join('\n').replace(/^---$/gm, '').trim(),
  }
}

function load(): Roadmap {
  let overview = ''
  const phases: Phase[] = []
  for (const [path, text] of Object.entries(files)) {
    const file = path.split('/').pop()!
    if (file.startsWith('00')) overview = text
    else phases.push(parsePhase(file, text))
  }
  phases.sort((a, b) => a.number - b.number)
  return { overview, phases, days: phases.flatMap((p) => p.days) }
}

export const roadmap = load()

/** Every individual day number (1..totalDays), expanding ranges like 151–154. */
export const allDayNumbers: number[] = roadmap.days.flatMap((d) =>
  Array.from({ length: d.end - d.start + 1 }, (_, i) => d.start + i),
)

export const totalDays = allDayNumbers.length

export function findDay(n: number): Day | undefined {
  return roadmap.days.find((d) => n >= d.start && n <= d.end)
}

export const phaseFileToNumber = Object.fromEntries(roadmap.phases.map((p) => [p.file, p.number]))

export const typeLabel: Record<DayType, string> = {
  learn: 'Learn',
  build: 'Build',
  capstone: 'Capstone',
  job: 'Job hunt',
}

export const dayLabel = (d: Day) => (d.end > d.start ? `Days ${d.start}–${d.end}` : `Day ${d.start}`)

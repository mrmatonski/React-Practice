import { readFileSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))

const TYPES = [
  'Miraculous Behavior',
  'Scientific',
  'Incorruption',
  'Apparition',
  'Desecration',
  'Protection',
  'Levitation',
  'Healing',
  'Flesh',
  'Fire',
  'Blood',
]

const STATUSES = [
  'Vatican Approved',
  'Diocese Approved',
  'Officially Recognized',
  'Locally Recognized',
  'Diocese Verified',
  'Historically Recognized',
  'Documented',
  'Investigated',
  'Derecognized',
]

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function extractCountry(location) {
  const parts = location.split(',').map((p) => p.trim())
  if (parts.length <= 1) return parts[0] || 'Unknown'
  return parts[parts.length - 1].replace(/\([^)]*\)/g, '').trim()
}

function parseTypes(text) {
  const types = []
  let remaining = text
  const sorted = [...TYPES].sort((a, b) => b.length - a.length)
  while (remaining.length > 0) {
    let matched = false
    for (const type of sorted) {
      if (remaining.startsWith(type)) {
        types.push(type)
        remaining = remaining.slice(type.length)
        matched = true
        break
      }
    }
    if (!matched) break
  }
  return { types, location: remaining.trim() }
}

function parseYear(yearLabel) {
  if (yearLabel.includes('-')) {
    return parseInt(yearLabel.split('-')[0], 10)
  }
  const match = yearLabel.match(/\d{3,4}/)
  return match ? parseInt(match[0], 10) : 0
}

function parseBlock(name, body) {
  const yearPattern =
    /(\d{3,4}(?:-\d{4})?|circa \d{3,4}|Unknown(?: \(died \d{4}\))?|\d+(?:st|nd|rd|th) century)\s*·\s*(\d+(?:st|nd|rd|th) Century)/i
  const yearMatch = body.match(yearPattern)
  if (!yearMatch) {
    console.warn('Could not parse year:', name)
    return null
  }

  const beforeYear = body.slice(0, yearMatch.index)
  const afterYear = body.slice(yearMatch.index + yearMatch[0].length)
  const yearLabel = yearMatch[1]
  const century = yearMatch[2]

  const { types, location } = parseTypes(beforeYear)

  let summary = afterYear.trim().replace(/View →$/, '')
  let status = 'Documented'
  for (const s of STATUSES) {
    if (summary.endsWith(s)) {
      status = s
      summary = summary.slice(0, -s.length).trim()
      break
    }
  }
  for (const s of STATUSES) {
    if (summary.includes(s) && summary.endsWith(s.slice(-10))) {
      const idx = summary.lastIndexOf(s)
      if (idx > summary.length - s.length - 5) {
        status = s
        summary = summary.slice(0, idx).trim()
        break
      }
    }
  }

  return {
    id: slugify(name),
    name,
    location,
    country: extractCountry(location),
    year: parseYear(yearLabel),
    yearLabel,
    century,
    types,
    status,
    summary,
    sourceUrl: `https://eucharisticmiracles.faith/miracles/${slugify(name)}`,
  }
}

const raw = readFileSync(join(__dirname, '../data/source.txt'), 'utf8')
const blocks = raw.split(/\n### /).slice(1)
const miracles = blocks
  .map((block) => {
    const newlineIdx = block.indexOf('\n\n')
    if (newlineIdx === -1) return null
    const name = block.slice(0, newlineIdx).trim()
    const body = block.slice(newlineIdx + 2).replace(/\nView →$/, '').trim()
    return parseBlock(name, body)
  })
  .filter(Boolean)
  .sort((a, b) => b.year - a.year)

writeFileSync(
  join(__dirname, '../public/api/miracles.json'),
  JSON.stringify(
    {
      meta: {
        total: miracles.length,
        source: 'https://eucharisticmiracles.faith',
        catalog: 'Saint Carlo Acutis — The Eucharistic Miracles of the World',
        updated: new Date().toISOString().slice(0, 10),
      },
      miracles,
    },
    null,
    2,
  ),
)

console.log(`Generated ${miracles.length} miracles`)

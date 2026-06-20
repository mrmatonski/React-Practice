const API_BASE = '/api/miracles'
const STATIC_DATA = '/api/miracles.json'

let staticCache = null

async function loadStatic() {
  if (!staticCache) {
    const res = await fetch(STATIC_DATA)
    if (!res.ok) throw new Error('Failed to load miracle data')
    staticCache = await res.json()
  }
  return staticCache
}

function filterMiracles(miracles, params) {
  let results = [...miracles]
  const search = params.search?.toLowerCase()

  if (search) {
    results = results.filter(
      (m) =>
        m.name.toLowerCase().includes(search) ||
        m.location.toLowerCase().includes(search) ||
        m.summary.toLowerCase().includes(search) ||
        m.country.toLowerCase().includes(search),
    )
  }
  if (params.country) results = results.filter((m) => m.country === params.country)
  if (params.type) results = results.filter((m) => m.types.includes(params.type))
  if (params.century) results = results.filter((m) => m.century === params.century)
  if (params.status) results = results.filter((m) => m.status === params.status)

  const sort = params.sort || 'recent'
  if (sort === 'oldest') results.sort((a, b) => a.year - b.year)
  else if (sort === 'name') results.sort((a, b) => a.name.localeCompare(b.name))
  else if (sort === 'country') results.sort((a, b) => a.country.localeCompare(b.country))
  else results.sort((a, b) => b.year - a.year)

  return results
}

export async function fetchMiracles(params = {}) {
  const query = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value) query.set(key, value)
  })
  const url = query.toString() ? `${API_BASE}?${query}` : API_BASE

  try {
    const res = await fetch(url)
    if (res.ok) {
      const data = await res.json()
      if (data.miracles) return data
    }
  } catch {
    /* fall through to static */
  }

  const data = await loadStatic()
  const results = filterMiracles(data.miracles, params)
  return { meta: data.meta, total: results.length, miracles: results }
}

export async function fetchMiracle(id) {
  try {
    const res = await fetch(`${API_BASE}/${id}`)
    if (res.ok) return res.json()
  } catch {
    /* fall through */
  }

  const data = await loadStatic()
  const miracle = data.miracles.find((m) => m.id === id)
  if (!miracle) throw new Error('Miracle not found')
  return miracle
}

export async function fetchMeta() {
  const data = await loadStatic()
  return { meta: data.meta, total: data.miracles.length }
}

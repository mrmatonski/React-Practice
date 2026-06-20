import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'fs'
import { join } from 'path'

function miraclesApi() {
  let cache = null

  function loadData() {
    if (!cache) {
      const raw = readFileSync(join(process.cwd(), 'public/api/miracles.json'), 'utf8')
      cache = JSON.parse(raw)
    }
    return cache
  }

  return {
    name: 'miracles-api',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url?.startsWith('/api/miracles')) return next()

        const data = loadData()
        const url = new URL(req.url, 'http://localhost')
        const parts = url.pathname.split('/').filter(Boolean)

        res.setHeader('Content-Type', 'application/json')
        res.setHeader('Access-Control-Allow-Origin', '*')

        if (parts.length === 2) {
          let results = [...data.miracles]
          const search = url.searchParams.get('search')?.toLowerCase()
          const country = url.searchParams.get('country')
          const type = url.searchParams.get('type')
          const century = url.searchParams.get('century')
          const status = url.searchParams.get('status')
          const sort = url.searchParams.get('sort') || 'recent'

          if (search) {
            results = results.filter(
              (m) =>
                m.name.toLowerCase().includes(search) ||
                m.location.toLowerCase().includes(search) ||
                m.summary.toLowerCase().includes(search) ||
                m.country.toLowerCase().includes(search),
            )
          }
          if (country) results = results.filter((m) => m.country === country)
          if (type) results = results.filter((m) => m.types.includes(type))
          if (century) results = results.filter((m) => m.century === century)
          if (status) results = results.filter((m) => m.status === status)

          if (sort === 'oldest') results.sort((a, b) => a.year - b.year)
          else if (sort === 'name') results.sort((a, b) => a.name.localeCompare(b.name))
          else if (sort === 'country') results.sort((a, b) => a.country.localeCompare(b.country))
          else results.sort((a, b) => b.year - a.year)

          res.end(
            JSON.stringify({
              meta: data.meta,
              total: results.length,
              miracles: results,
            }),
          )
          return
        }

        if (parts.length === 3) {
          const miracle = data.miracles.find((m) => m.id === parts[2])
          if (!miracle) {
            res.statusCode = 404
            res.end(JSON.stringify({ error: 'Miracle not found' }))
            return
          }
          res.end(JSON.stringify(miracle))
          return
        }

        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), miraclesApi()],
})

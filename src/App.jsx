import { useMemo, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Filters from './components/Filters'
import MiracleCard from './components/MiracleCard'
import MiracleDetail from './components/MiracleDetail'
import { useMiracles } from './hooks/useMiracles'
import './App.css'

const ALL_MIRACLES = { search: '', country: '', type: '', century: '', status: '', sort: 'recent' }

function App() {
  const [filters, setFilters] = useState(ALL_MIRACLES)
  const [selected, setSelected] = useState(null)
  const { miracles, total, meta, loading, error } = useMiracles(filters)

  const allData = useMiracles(ALL_MIRACLES)
  const filterOptions = useMemo(() => {
    const list = allData.miracles
    return {
      countries: [...new Set(list.map((m) => m.country))].sort(),
      types: [...new Set(list.flatMap((m) => m.types))].sort(),
      centuries: [...new Set(list.map((m) => m.century))].sort(
        (a, b) => parseInt(b) - parseInt(a),
      ),
    }
  }, [allData.miracles])

  const countryCount = filterOptions.countries.length

  const updateFilters = (patch) => setFilters((f) => ({ ...f, ...patch }))

  const surprise = () => {
    if (!miracles.length) return
    const pick = miracles[Math.floor(Math.random() * miracles.length)]
    setSelected(pick)
  }

  return (
    <div className="app">
      <Header />
      <main>
        <Hero total={meta?.total ?? allData.meta?.total ?? 140} countries={countryCount} />
        <Filters filters={filters} onChange={updateFilters} options={filterOptions} />

        <div className="results-bar">
          <p className="results-count">
            {loading ? 'Loading…' : `${total} miracle${total !== 1 ? 's' : ''}`}
          </p>
          <button type="button" className="surprise-btn" onClick={surprise}>
            Surprise me
          </button>
        </div>

        {error && <p className="error-msg">{error}</p>}

        {loading ? (
          <div className="loading-grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton-card" />
            ))}
          </div>
        ) : (
          <section className="miracle-grid">
            {miracles.map((m) => (
              <MiracleCard key={m.id} miracle={m} onSelect={setSelected} />
            ))}
            {!miracles.length && (
              <p className="empty-state">No miracles match your filters.</p>
            )}
          </section>
        )}
      </main>

      <footer className="footer">
        <p>
          Data catalogued by{' '}
          <a href="https://www.carloacutis.com" target="_blank" rel="noopener noreferrer">
            Saint Carlo Acutis
          </a>
          . API: <code>GET /api/miracles</code>
        </p>
      </footer>

      {selected && (
        <MiracleDetail miracle={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}

export default App

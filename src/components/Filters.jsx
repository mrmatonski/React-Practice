export default function Filters({ filters, onChange, options }) {
  return (
    <section className="filters">
      <div className="search-wrap">
        <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3-3" />
        </svg>
        <input
          type="search"
          className="search-input"
          placeholder="Search miracles, locations, descriptions…"
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
        />
      </div>
      <div className="filter-row">
        <select
          className="filter-select"
          value={filters.country}
          onChange={(e) => onChange({ country: e.target.value })}
        >
          <option value="">All countries</option>
          {options.countries.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          className="filter-select"
          value={filters.type}
          onChange={(e) => onChange({ type: e.target.value })}
        >
          <option value="">All types</option>
          {options.types.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <select
          className="filter-select"
          value={filters.century}
          onChange={(e) => onChange({ century: e.target.value })}
        >
          <option value="">All centuries</option>
          {options.centuries.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          className="filter-select"
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value })}
        >
          <option value="recent">Most recent</option>
          <option value="oldest">Oldest first</option>
          <option value="name">Name (A–Z)</option>
          <option value="country">Country (A–Z)</option>
        </select>
      </div>
    </section>
  )
}

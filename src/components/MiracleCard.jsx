const STATUS_CLASS = {
  'Vatican Approved': 'status-vatican',
  'Diocese Approved': 'status-diocese',
  'Officially Recognized': 'status-official',
  'Locally Recognized': 'status-local',
  'Diocese Verified': 'status-verified',
  'Historically Recognized': 'status-historic',
  Documented: 'status-documented',
  Investigated: 'status-investigated',
  Derecognized: 'status-derecognized',
}

export default function MiracleCard({ miracle, onSelect }) {
  const statusClass = STATUS_CLASS[miracle.status] || 'status-documented'

  return (
    <article className="miracle-card" onClick={() => onSelect(miracle)}>
      <div className="card-top">
        <div className="card-types">
          {miracle.types.slice(0, 3).map((t) => (
            <span key={t} className="type-tag">{t}</span>
          ))}
        </div>
        <span className={`status-badge ${statusClass}`}>{miracle.status}</span>
      </div>
      <h3 className="card-title">{miracle.name}</h3>
      <p className="card-location">{miracle.location}</p>
      <p className="card-year">
        {miracle.yearLabel} · {miracle.century}
      </p>
      <p className="card-summary">{miracle.summary}</p>
      <span className="card-cta">View details →</span>
    </article>
  )
}

export default function MiracleDetail({ miracle, onClose }) {
  if (!miracle) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="miracle-title"
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="modal-types">
          {miracle.types.map((t) => (
            <span key={t} className="type-tag">{t}</span>
          ))}
        </div>
        <h2 id="miracle-title" className="modal-title">{miracle.name}</h2>
        <div className="modal-meta">
          <span>{miracle.location}</span>
          <span className="meta-dot">·</span>
          <span>{miracle.yearLabel}</span>
          <span className="meta-dot">·</span>
          <span>{miracle.century}</span>
        </div>
        <span className="status-badge modal-status">{miracle.status}</span>
        <p className="modal-summary">{miracle.summary}</p>
        <div className="modal-footer">
          <a
            href={miracle.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="external-link"
          >
            Read on eucharisticmiracles.faith →
          </a>
        </div>
      </div>
    </div>
  )
}

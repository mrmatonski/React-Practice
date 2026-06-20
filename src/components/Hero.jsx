export default function Hero({ total, countries }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-eyebrow">Inspired by Saint Carlo Acutis</p>
        <h2 className="hero-heading">
          Documented Eucharistic Miracles
          <span className="hero-accent"> across 2,000 years</span>
        </h2>
        <p className="hero-text">
          Explore miracles catalogued by Blessed Carlo Acutis — from Lanciano to the
          present day. Data is served from the{' '}
          <code>/api/miracles</code> REST endpoint, sourced from the Carlo Acutis
          international exhibition.
        </p>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-value">{total}</span>
            <span className="stat-label">Miracles</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-value">{countries}</span>
            <span className="stat-label">Countries</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-value">2,000+</span>
            <span className="stat-label">Years of History</span>
          </div>
        </div>
      </div>
    </section>
  )
}

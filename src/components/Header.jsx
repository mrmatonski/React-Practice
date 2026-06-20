import { useTheme } from '../hooks/useTheme'

export default function Header() {
  const { toggle, isDark } = useTheme()

  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">✦</span>
          <div>
            <h1 className="brand-title">Miracles</h1>
            <p className="brand-sub">Eucharistic Miracles of the World</p>
          </div>
        </div>
        <nav className="header-actions">
          <a
            href="https://eucharisticmiracles.faith"
            target="_blank"
            rel="noopener noreferrer"
            className="source-link"
          >
            Carlo Acutis Catalog
          </a>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggle}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>
        </nav>
      </div>
    </header>
  )
}

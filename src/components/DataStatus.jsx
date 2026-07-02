import './DataStatus.css'

// Shown while data is being fetched, or when fetching failed.
export default function DataStatus({ loading, error }) {
  if (loading) {
    return (
      <div className="data-status" role="status" aria-live="polite">
        <span className="data-status-spinner" />
        <p>Loading…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="data-status" role="alert">
        <span className="data-status-icon">⚠️</span>
        <p>Could not load data. Please check your connection and reload the page.</p>
      </div>
    )
  }

  return null
}

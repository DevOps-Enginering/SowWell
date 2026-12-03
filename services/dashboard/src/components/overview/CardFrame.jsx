// Shared card shell for the Overview dashboard. Handles the title row and
// swaps in a skeleton or empty message while data is unavailable.

export function CardSkeleton({ lines = 3 }) {
  return (
    <div className="ov-skeleton" aria-hidden="true">
      {Array.from({ length: lines }).map((_, index) => (
        <span
          key={index}
          className="ov-skeleton-line"
          style={{ width: `${92 - index * 14}%` }}
        />
      ))}
    </div>
  )
}

export function CardFrame({
  title,
  action,
  children,
  loading = false,
  empty = false,
  emptyMessage = 'Nothing to show yet.',
  className = '',
}) {
  return (
    <section className={`ov-card ${className}`.trim()} aria-busy={loading}>
      {(title || action) && (
        <header className="ov-card-head">
          {title ? <h2 className="ov-card-title">{title}</h2> : <span />}
          {action ? <div className="ov-card-action">{action}</div> : null}
        </header>
      )}

      {loading ? (
        <CardSkeleton />
      ) : empty ? (
        <p className="ov-empty">{emptyMessage}</p>
      ) : (
        children
      )}
    </section>
  )
}

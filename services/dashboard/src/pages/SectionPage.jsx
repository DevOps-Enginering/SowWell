// Wrapper for dashboard sections. Pages that are built pass their widgets as
// children; unfinished areas fall back to the "Coming soon" panel.
export function SectionPage({ title, description, children }) {
  return (
    <main className="home-page section-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Your farm dashboard</p>
          <h1>{title}</h1>
          <p className="muted">{description}</p>
        </div>
      </div>

      {children ?? (
        <section className="card panel">
          <h2>Coming soon</h2>
          <p className="muted">
            This section is part of the SowWell dashboard and will be available
            soon.
          </p>
        </section>
      )}
    </main>
  )
}

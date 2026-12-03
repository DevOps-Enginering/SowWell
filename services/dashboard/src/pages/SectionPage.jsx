// Placeholder for dashboard sections that are not built yet. Keeps the
// navigation complete while each area is implemented one at a time.
export function SectionPage({ title, description }) {
  return (
    <main className="home-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Your farm dashboard</p>
          <h1>{title}</h1>
          <p className="muted">{description}</p>
        </div>
      </div>

      <section className="card panel">
        <h2>Coming soon</h2>
        <p className="muted">
          This section is part of the SowWell dashboard and will be available
          soon.
        </p>
      </section>
    </main>
  )
}

import { Link } from 'react-router'
import { CardFrame } from './CardFrame'

// Animal counts by type plus recent health events.
export function LivestockCard({ livestock, loading, empty }) {
  const total = livestock?.total ?? 0
  const types = livestock?.types ?? []
  const events = livestock?.healthEvents ?? []

  return (
    <CardFrame
      title="Livestock"
      action={<span className="ov-count">{total} head</span>}
      loading={loading}
      empty={empty || !livestock}
      emptyMessage="No livestock records yet."
      className="livestock-card"
    >
      <div className="livestock-types">
        {types.map((type) => (
          <div key={type.type} className="livestock-type">
            <strong>{type.count}</strong>
            <span>{type.type}</span>
          </div>
        ))}
      </div>

      <ul className="health-list">
        {events.map((event) => (
          <li key={event.id} className={`health-event health-${event.tone}`}>
            <span className="health-dot" aria-hidden="true" />
            <div className="health-body">
              <span className="health-title">{event.title}</span>
              <span className="health-detail">{event.detail}</span>
            </div>
          </li>
        ))}
      </ul>

      <Link to="/livestock" className="ov-link">
        Manage livestock →
      </Link>
    </CardFrame>
  )
}

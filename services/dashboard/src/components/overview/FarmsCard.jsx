import { Link } from 'react-router'
import { CardFrame } from './CardFrame'

// Farm count and a compact list of farms with area and status.
export function FarmsCard({ farms, loading, empty }) {
  const totalArea = farms.reduce((sum, farm) => sum + farm.area, 0)

  return (
    <CardFrame
      title="Farms"
      action={
        <span className="ov-count">
          {farms.length} · {totalArea} ha
        </span>
      }
      loading={loading}
      empty={empty || farms.length === 0}
      emptyMessage="No farms added yet."
      className="farms-card"
    >
      <ul className="farm-list">
        {farms.map((farm) => (
          <li key={farm.id} className="farm-row">
            <div className="farm-info">
              <span className="farm-name">{farm.name}</span>
              <span className="farm-area">{farm.area} ha</span>
            </div>
            <span className={`status-badge status-${farm.statusTone}`}>
              {farm.status}
            </span>
          </li>
        ))}
      </ul>

      <Link to="/farms" className="ov-link">
        Manage farms →
      </Link>
    </CardFrame>
  )
}

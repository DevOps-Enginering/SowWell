import { Link } from 'react-router'
import { CardFrame } from './CardFrame'

// Active crops with growth stage and upcoming harvest.
export function CropsCard({ crops, loading, empty }) {
  return (
    <CardFrame
      title="Active crops"
      action={
        <Link to="/crops" className="ov-link">
          View all
        </Link>
      }
      loading={loading}
      empty={empty || crops.length === 0}
      emptyMessage="No active crops yet."
      className="crops-card"
    >
      <ul className="crop-list">
        {crops.map((crop) => (
          <li key={crop.id} className="crop-row">
            <div className="crop-top">
              <span className="crop-name">{crop.name}</span>
              <span className="crop-harvest">Harvest {crop.harvest}</span>
            </div>
            <span className="crop-meta">
              {crop.field} · {crop.stage}
            </span>
            <div className="progress">
              <div
                className="progress-fill"
                style={{ width: `${crop.progress}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </CardFrame>
  )
}

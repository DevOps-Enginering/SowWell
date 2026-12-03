import { CardFrame } from './CardFrame'
import { DashboardIcon } from './icons'

// Feed of the most recent actions across the farm.
export function ActivityCard({ activity, loading, empty }) {
  return (
    <CardFrame
      title="Recent activity"
      loading={loading}
      empty={empty || activity.length === 0}
      emptyMessage="No recent activity yet."
      className="activity-card"
    >
      <ul className="activity-list">
        {activity.map((item) => (
          <li key={item.id} className="activity-item">
            <span className="activity-icon">
              <DashboardIcon name={item.icon} />
            </span>
            <div className="activity-body">
              <span className="activity-text">{item.text}</span>
              <time className="activity-time">{item.time}</time>
            </div>
          </li>
        ))}
      </ul>
    </CardFrame>
  )
}

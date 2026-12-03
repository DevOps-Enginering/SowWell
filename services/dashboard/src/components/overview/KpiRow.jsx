import { CardSkeleton } from './CardFrame'
import { DashboardIcon } from './icons'
import { TrendBadge } from './TrendBadge'

// Four headline numbers: farms, crops, livestock and net profit.
export function KpiRow({ kpis, loading, empty }) {
  if (loading) {
    return (
      <div className="kpi-row">
        {Array.from({ length: 4 }).map((_, index) => (
          <article key={index} className="ov-card kpi-card">
            <CardSkeleton lines={3} />
          </article>
        ))}
      </div>
    )
  }

  if (empty || kpis.length === 0) {
    return (
      <div className="ov-card ov-card-empty">
        <p className="ov-empty">No farm metrics yet. Add a farm to get started.</p>
      </div>
    )
  }

  return (
    <div className="kpi-row">
      {kpis.map((kpi) => (
        <article key={kpi.id} className="ov-card kpi-card">
          <div className="kpi-head">
            <span className="kpi-icon">
              <DashboardIcon name={kpi.icon} />
            </span>
            <span className="kpi-label">{kpi.label}</span>
          </div>

          <div className="kpi-value">{kpi.value}</div>

          <div className="kpi-foot">
            <span className="kpi-sub">{kpi.sub}</span>
            <TrendBadge value={kpi.trend} label={kpi.trendLabel} />
          </div>
        </article>
      ))}
    </div>
  )
}

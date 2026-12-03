// Small up/down/flat trend indicator used in the KPI cards.

export function TrendBadge({ value = 0, label }) {
  const direction = value > 0 ? 'up' : value < 0 ? 'down' : 'flat'
  const sign = value > 0 ? '+' : ''
  const display = value === 0 ? '0%' : `${sign}${value}%`

  return (
    <span className={`trend trend-${direction}`}>
      <span className="trend-value">
        {direction === 'up' ? '↑' : direction === 'down' ? '↓' : '→'} {display}
      </span>
      {label ? <span className="trend-label">{label}</span> : null}
    </span>
  )
}

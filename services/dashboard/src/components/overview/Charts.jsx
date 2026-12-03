// Lightweight SVG charts for the finance card. No chart library needed.

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function RevenueExpenseChart({ series }) {
  const max = Math.max(
    ...series.map((point) => Math.max(point.revenue, point.expenses)),
    1,
  )

  return (
    <div
      className="bar-chart"
      role="img"
      aria-label="Revenue versus expenses by period"
    >
      <div className="bar-grid" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="bar-groups">
        {series.map((point) => (
          <div key={point.label} className="bar-group">
            <div className="bar-pair">
              <span
                className="bar bar-revenue"
                style={{ height: `${Math.max(4, (point.revenue / max) * 100)}%` }}
                title={`Revenue ${currency.format(point.revenue)}`}
              />
              <span
                className="bar bar-expenses"
                style={{ height: `${Math.max(4, (point.expenses / max) * 100)}%` }}
                title={`Expenses ${currency.format(point.expenses)}`}
              />
            </div>
            <span className="bar-label">{point.label}</span>
          </div>
        ))}
      </div>

      <div className="chart-legend">
        <span>
          <i className="legend-dot legend-revenue" />
          Revenue
        </span>
        <span>
          <i className="legend-dot legend-expenses" />
          Expenses
        </span>
      </div>
    </div>
  )
}

export function ExpensesDonut({ categories, total }) {
  const size = 132
  const stroke = 16
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius

  // Each segment starts where the previous categories ended. Computing the
  // prefix sum keeps this pure (no mutation during render).
  const segments = categories.map((category, index) => {
    const previousAmount = categories
      .slice(0, index)
      .reduce((sum, item) => sum + item.amount, 0)
    const length = (category.amount / total) * circumference
    const offset = (previousAmount / total) * circumference

    return (
      <circle
        key={category.name}
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={category.color}
        strokeWidth={stroke}
        strokeDasharray={`${length} ${circumference - length}`}
        strokeDashoffset={-offset}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    )
  })

  return (
    <div className="donut-wrap">
      <div className="donut-graphic">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label="Expenses by category"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#eef0ea"
            strokeWidth={stroke}
          />

          {segments}
        </svg>

        <div className="donut-center">
          <strong>{currency.format(total)}</strong>
          <span>Total</span>
        </div>
      </div>

      <ul className="donut-legend">
        {categories.map((category) => (
          <li key={category.name}>
            <i className="legend-dot" style={{ background: category.color }} />
            <span className="donut-legend-name">{category.name}</span>
            <span className="donut-legend-value">
              {Math.round((category.amount / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

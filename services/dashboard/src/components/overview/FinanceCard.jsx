import { PERIODS } from '../../data/mockDashboard'
import { CardFrame } from './CardFrame'
import { ExpensesDonut, RevenueExpenseChart } from './Charts'

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

function PeriodSelector({ value, onChange }) {
  return (
    <div className="period-selector" role="group" aria-label="Finance period">
      {PERIODS.map((period) => (
        <button
          key={period.id}
          type="button"
          className={period.id === value ? 'is-active' : ''}
          aria-pressed={period.id === value}
          onClick={() => onChange(period.id)}
        >
          {period.label}
        </button>
      ))}
    </div>
  )
}

// Finance summary plus a revenue/expense bar chart and expenses donut.
export function FinanceCard({ finance, period, onPeriodChange, loading, empty }) {
  return (
    <CardFrame
      title="Reports & Finance"
      action={<PeriodSelector value={period} onChange={onPeriodChange} />}
      loading={loading}
      empty={empty || !finance}
      emptyMessage="No finance records for this period."
      className="finance-card"
    >
      {finance ? (
        <>
          <div className="finance-summary">
            <div className="finance-stat">
              <span>Revenue</span>
              <strong>{currency.format(finance.summary.revenue)}</strong>
            </div>
            <div className="finance-stat">
              <span>Expenses</span>
              <strong>{currency.format(finance.summary.expenses)}</strong>
            </div>
            <div className="finance-stat">
              <span>Net profit</span>
              <strong className="is-positive">
                {currency.format(finance.summary.profit)}
              </strong>
            </div>
          </div>

          <div className="finance-charts">
            <div className="chart-block">
              <div className="chart-head">
                <h3>Revenue vs expenses</h3>
                <span className="chart-caption">{finance.label}</span>
              </div>
              <RevenueExpenseChart series={finance.series} />
            </div>

            <div className="chart-block">
              <div className="chart-head">
                <h3>Expenses by category</h3>
                <span className="chart-caption">
                  {currency.format(finance.summary.expenses)}
                </span>
              </div>
              <ExpensesDonut
                categories={finance.categories}
                total={finance.summary.expenses}
              />
            </div>
          </div>
        </>
      ) : null}
    </CardFrame>
  )
}

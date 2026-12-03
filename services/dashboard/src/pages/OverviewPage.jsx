import { Link } from 'react-router'
import { useMockOverview } from '../hooks/useMockOverview'
import { FinanceCard } from '../components/overview/FinanceCard'
import { KpiRow } from '../components/overview/KpiRow'
import { WeatherCard } from '../components/overview/WeatherCard'
import './OverviewPage.css'

export function OverviewPage() {
  const { data, isLoading, isEmpty, period, setPeriod } = useMockOverview()

  return (
    <main className="overview">
      <header className="overview-header">
        <div className="overview-heading">
          <p className="overview-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {data.headline ?? 'Farm overview'}
          </p>
          <h1>Here's today's overview.</h1>
        </div>

        <Link to="/reports" className="btn btn-secondary">
          View reports
        </Link>
      </header>

      <div className="overview-dashboard">
        {/* Headline numbers */ }
        <KpiRow kpis={data.kpis} loading={isLoading} empty={isEmpty} />

        {/* Weather spans the full width of the dashboard */ }
        <WeatherCard
          weather={data.weather}
          loading={isLoading}
          empty={isEmpty}
        />

        {/* Finance summary and charts */ }
        <FinanceCard
          finance={data.finance}
          period={period}
          onPeriodChange={setPeriod}
          loading={isLoading}
          empty={isEmpty}
        />
      </div>
    </main>
  )
}

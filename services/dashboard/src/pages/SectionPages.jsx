// Dedicated section pages. Each page reuses the same card components shown on
// the Overview, but only loads the data it needs.
import { ActivityCard } from '../components/overview/ActivityCard'
import { CropsCard } from '../components/overview/CropsCard'
import { FarmsCard } from '../components/overview/FarmsCard'
import { FinanceCard } from '../components/overview/FinanceCard'
import { InventoryCard } from '../components/overview/InventoryCard'
import { LivestockCard } from '../components/overview/LivestockCard'
import { useMockOverview } from '../hooks/useMockOverview'
import { SectionPage } from './SectionPage'

export function FarmsPage() {
  const { data, isLoading, isEmpty } = useMockOverview()

  return (
    <SectionPage
      title="Farms & Fields"
      description="Keep track of your farm and its fields."
    >
      <div className="section-grid">
        <FarmsCard farms={data.farms} loading={isLoading} empty={isEmpty} />
      </div>
    </SectionPage>
  )
}

export function CropsPage() {
  const { data, isLoading, isEmpty } = useMockOverview()

  return (
    <SectionPage
      title="Crop Management"
      description="Plan and follow your crops through the season."
    >
      <div className="section-grid">
        <CropsCard crops={data.crops} loading={isLoading} empty={isEmpty} />
      </div>
    </SectionPage>
  )
}

export function LivestockPage() {
  const { data, isLoading, isEmpty } = useMockOverview()

  return (
    <SectionPage
      title="Livestock Management"
      description="Keep simple records for your animals."
    >
      <div className="section-grid">
        <LivestockCard
          livestock={data.livestock}
          loading={isLoading}
          empty={isEmpty}
        />
      </div>
    </SectionPage>
  )
}

export function InventoryPage() {
  const { data, isLoading, isEmpty } = useMockOverview()

  return (
    <SectionPage
      title="Inventory"
      description="Track the supplies and tools you rely on."
    >
      <div className="section-grid">
        <InventoryCard
          inventory={data.inventory}
          loading={isLoading}
          empty={isEmpty}
        />
      </div>
    </SectionPage>
  )
}

export function FinancePage() {
  const { data, isLoading, isEmpty, period, setPeriod } = useMockOverview()

  return (
    <SectionPage
      title="Finance & Expenses"
      description="See where money comes in and goes out."
    >
      <div className="section-grid">
        <FinanceCard
          finance={data.finance}
          period={period}
          onPeriodChange={setPeriod}
          loading={isLoading}
          empty={isEmpty}
        />
      </div>
    </SectionPage>
  )
}

export function ReportsPage() {
  const { data, isLoading, isEmpty } = useMockOverview()

  return (
    <SectionPage
      title="Reports & Analytics"
      description="Turn your records into useful insights."
    >
      <div className="section-grid">
        <ActivityCard
          activity={data.activity}
          loading={isLoading}
          empty={isEmpty}
        />
      </div>
    </SectionPage>
  )
}

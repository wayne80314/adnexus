import { AppLayout } from '@/components/layout/AppLayout'
import { KpiCard } from '@/components/dashboard/KpiCard'
import { AiInsights } from '@/components/dashboard/AiInsights'
import { TrendChart } from '@/components/charts/TrendChart'
import { PlacementRoasChart } from '@/components/charts/PlacementRoasChart'
import { CampaignTable } from '@/components/dashboard/CampaignTable'
import { DEMO_KPI } from '@/lib/mock-data'
import { formatCurrency, formatNumber } from '@/lib/utils'

const kpiCards = (kpi: typeof DEMO_KPI) => [
  { label: 'Spend', value: formatCurrency(kpi.spend), change: kpi.spendChange, icon: '💰', barWidth: 74 },
  { label: 'ROAS', value: `${kpi.roas.toFixed(2)}×`, change: kpi.roasChange, icon: '📈', barWidth: 62, barColor: '#0CA678', inverse: true },
  { label: 'Purchases', value: kpi.purchases.toLocaleString(), change: kpi.purchasesChange, icon: '🛍️', barWidth: 58, barColor: '#7048E8' },
  { label: 'Purchase Value', value: `NT$${formatNumber(kpi.purchaseValue)}`, change: kpi.purchaseValueChange, icon: '💎', barWidth: 45, barColor: '#F59F00', inverse: true },
  { label: 'Impressions', value: formatNumber(kpi.impressions), change: kpi.impressionsChange, icon: '👁️', barWidth: 88 },
  { label: 'CTR', value: `${kpi.ctr.toFixed(2)}%`, change: kpi.ctrChange, icon: '🖱️', barWidth: 52, barColor: '#0CA678' },
  { label: 'CPC', value: `NT$${kpi.cpc.toFixed(1)}`, change: kpi.cpcChange, icon: '💵', barWidth: 38, barColor: '#0CA678', inverse: true },
  { label: 'Cost / Conv.', value: `NT$${kpi.costPerConversion.toFixed(1)}`, change: kpi.costPerConversionChange, icon: '🎯', barWidth: 66, barColor: '#E03131', inverse: true },
]

export default function DashboardPage() {
  return (
    <AppLayout title="Performance Dashboard" breadcrumb="Dashboard">
      {/* Page header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-black text-text tracking-tight">Performance Dashboard</h1>
          <p className="text-text-3 text-sm mt-1">ECOM Brand Taiwan · Last 30 days · Feb 22 — Mar 23, 2025</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary text-sm py-2">↓ Export</button>
          <button className="btn-primary text-sm py-2">+ New Report</button>
        </div>
      </div>

      {/* AI Insights */}
      <AiInsights />

      {/* KPI Grid */}
      <div className="grid grid-cols-4 gap-3.5 mb-6">
        {kpiCards(DEMO_KPI).map(card => (
          <KpiCard key={card.label} {...card} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-3 gap-3.5 mb-6">
        <div className="col-span-2">
          <TrendChart />
        </div>
        <PlacementRoasChart />
      </div>

      {/* Campaign Table */}
      <CampaignTable />
    </AppLayout>
  )
}

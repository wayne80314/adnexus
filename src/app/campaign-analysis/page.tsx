'use client'
import { useState } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { DEMO_CAMPAIGNS } from '@/lib/mock-data'
import { roasClass, formatRoas, statusBadgeClass } from '@/lib/utils'

const FILTERS = ['All Campaigns', 'Active', 'Paused']

const TOP_ROAS = [...DEMO_CAMPAIGNS].sort((a, b) => b.roas - a.roas).slice(0, 3)
const TOP_SPEND = [...DEMO_CAMPAIGNS].sort((a, b) => b.spend - a.spend).slice(0, 3)
const WORST_CPA = [...DEMO_CAMPAIGNS].sort((a, b) => b.cpa - a.cpa).slice(0, 3)

export default function CampaignAnalysisPage() {
  const [filter, setFilter] = useState('All Campaigns')
  const [search, setSearch] = useState('')

  const filtered = DEMO_CAMPAIGNS.filter(c => {
    const matchFilter = filter === 'All Campaigns' || c.status === filter.toUpperCase()
    const matchSearch = c.campaignName.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  return (
    <AppLayout title="Campaign Analysis" breadcrumb="Campaigns">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-black text-text tracking-tight">Campaign Analysis</h1>
          <p className="text-text-3 text-sm mt-1">深度分析各 Campaign 效益與趨勢</p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-2.5 mb-5 flex-wrap">
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`filter-chip ${filter === f ? 'active' : ''}`}>
            {f}
          </button>
        ))}
        <div className="ml-auto flex gap-2">
          <button className="filter-chip">📊 Breakdown ▾</button>
          <button className="filter-chip">⚙ Columns ▾</button>
          <button className="filter-chip">+ Add Filter</button>
        </div>
      </div>

      {/* Performance ranking cards */}
      <div className="grid grid-cols-3 gap-3.5 mb-6">
        {[
          { title: 'Top by ROAS', color: '#0CA678', items: TOP_ROAS, value: (c: typeof DEMO_CAMPAIGNS[0]) => <span className={roasClass(c.roas)}>{formatRoas(c.roas)}</span> },
          { title: 'Top by Spend', color: '#3B5BDB', items: TOP_SPEND, value: (c: typeof DEMO_CAMPAIGNS[0]) => <span className="font-mono text-sm font-bold">NT${(c.spend/1000).toFixed(0)}K</span> },
          { title: 'Worst CPA', color: '#E03131', items: WORST_CPA, value: (c: typeof DEMO_CAMPAIGNS[0]) => <span className="font-mono text-sm font-bold" style={{ color: c.cpa > 300 ? '#E03131' : c.cpa > 150 ? '#F59F00' : undefined }}>NT${c.cpa.toFixed(0)}</span> },
        ].map(card => (
          <div key={card.title} className="card p-5">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-text-3 uppercase tracking-wide mb-3">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: card.color }} />
              {card.title}
            </div>
            {card.items.map((c, i) => (
              <div key={c.id} className="flex items-center gap-2.5 py-2 border-b border-border last:border-0">
                <span className="text-xs font-bold text-text-3 w-4">#{i + 1}</span>
                <span className="flex-1 text-sm font-medium text-text truncate">{c.campaignName}</span>
                {card.value(c)}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Full table */}
      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <div className="text-sm font-bold text-text">All Campaigns <span className="text-text-3 font-normal text-xs ml-2">{filtered.length} 筆</span></div>
          <div className="flex gap-2 items-center">
            <div className="flex items-center gap-2 px-3 py-1.5 border border-border rounded-lg bg-surface-2 text-xs text-text-3">
              🔍
              <input className="outline-none bg-transparent text-text placeholder-text-3 w-36"
                placeholder="搜尋 Campaign..."
                value={search}
                onChange={e => setSearch(e.target.value)} />
            </div>
            <button className="btn-xs">↓ CSV</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {['Campaign', 'Status', 'Spend', 'Impressions', 'CTR', 'CPC', 'Purchases', 'Purchase Value', 'ROAS'].map(h => (
                  <th key={h} className="table-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id} className="hover:bg-surface-2 transition-colors cursor-pointer">
                  <td className="table-td">
                    <div className="font-semibold text-text">{c.campaignName}</div>
                    <div className="text-[11px] text-text-3 font-mono mt-0.5">{c.campaignId}</div>
                  </td>
                  <td className="table-td">
                    <span className={statusBadgeClass(c.status)}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {c.status === 'ACTIVE' ? 'Active' : 'Paused'}
                    </span>
                  </td>
                  <td className="table-td font-medium">NT${c.spend.toLocaleString()}</td>
                  <td className="table-td">{(c.impressions / 1000).toFixed(0)}K</td>
                  <td className="table-td">{c.ctr.toFixed(2)}%</td>
                  <td className="table-td">NT${c.cpc.toFixed(1)}</td>
                  <td className="table-td font-medium">{c.purchases.toLocaleString()}</td>
                  <td className="table-td">NT${c.purchaseValue.toLocaleString()}</td>
                  <td className="table-td"><span className={roasClass(c.roas)}>{formatRoas(c.roas)}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  )
}

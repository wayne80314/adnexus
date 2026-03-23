'use client'
import { useState } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { DEMO_ADS } from '@/lib/mock-data'
import { roasClass, formatRoas, statusBadgeClass } from '@/lib/utils'

const LEVELS = ['Ad Level', 'Ad Set Level', 'Campaign Level']
const PAGE_SIZE = 8

export default function AdsExplorerPage() {
  const [level, setLevel] = useState('Ad Level')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [activeFilters, setActiveFilters] = useState<string[]>(['ROAS > 2'])

  const toggleFilter = (f: string) =>
    setActiveFilters(prev => prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f])

  const filtered = DEMO_ADS.filter(a => {
    const matchSearch = a.adName.toLowerCase().includes(search.toLowerCase()) || a.campaignName.toLowerCase().includes(search.toLowerCase())
    const matchRoas = !activeFilters.includes('ROAS > 2') || a.roas >= 2
    return matchSearch && matchRoas
  })

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE)
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <AppLayout title="Ads Explorer" breadcrumb="Ads Explorer">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-black text-text tracking-tight">Ads Explorer</h1>
          <p className="text-text-3 text-sm mt-1">原始廣告數據瀏覽與篩選，支援多維度分析</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary text-sm py-2">+ Advanced Filter</button>
          <button className="btn-secondary text-sm py-2">↓ Export CSV</button>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-2.5 mb-5 flex-wrap">
        {LEVELS.map(l => (
          <button key={l} onClick={() => setLevel(l)}
            className={`filter-chip ${level === l ? 'active' : ''}`}>
            {l}
          </button>
        ))}
        <div className="w-px h-5 bg-border mx-1" />
        {['Platform ▾', 'Placement ▾', 'Device ▾', 'ROAS > 2'].map(f => (
          <button key={f} onClick={() => toggleFilter(f)}
            className={`filter-chip ${activeFilters.includes(f) ? 'active' : ''}`}>
            {f} {activeFilters.includes(f) && f !== 'Platform ▾' && f !== 'Placement ▾' && f !== 'Device ▾' && '✕'}
          </button>
        ))}
        <div className="ml-auto">
          <div className="flex items-center gap-2 px-3 py-1.5 border border-border rounded-lg bg-surface-2 text-xs text-text-3">
            🔍
            <input className="outline-none bg-transparent text-text placeholder-text-3 w-40"
              placeholder="搜尋 Ad 或 Campaign..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1) }} />
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <div className="text-sm font-bold text-text">
            All Ads
            <span className="text-text-3 font-normal text-xs ml-2">{filtered.length} 筆資料</span>
          </div>
          <button className="btn-xs">⚙ Columns</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {['Ad Name', 'Campaign', 'Ad Set', 'Date', 'Spend', 'CTR', 'Add to Cart', 'Purchases', 'ROAS', 'Status'].map(h => (
                  <th key={h} className="table-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map(a => (
                <tr key={a.id} className="hover:bg-surface-2 transition-colors cursor-pointer">
                  <td className="table-td">
                    <div className="font-semibold text-text max-w-[160px] truncate">{a.adName}</div>
                  </td>
                  <td className="table-td text-xs text-text-3">{a.campaignName}</td>
                  <td className="table-td text-xs text-text-2 max-w-[120px] truncate">{a.adSetName}</td>
                  <td className="table-td font-mono text-xs text-text-3">{a.date}</td>
                  <td className="table-td font-medium">NT${a.spend.toLocaleString()}</td>
                  <td className="table-td">{a.ctr.toFixed(2)}%</td>
                  <td className="table-td font-medium">{a.addToCart.toLocaleString()}</td>
                  <td className="table-td font-medium">{a.purchases.toLocaleString()}</td>
                  <td className="table-td"><span className={roasClass(a.roas)}>{formatRoas(a.roas)}</span></td>
                  <td className="table-td">
                    <span className={statusBadgeClass(a.status)}>
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      {a.status === 'ACTIVE' ? 'Active' : 'Paused'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="px-5 py-3.5 border-t border-border flex items-center justify-between">
          <span className="text-xs text-text-3">
            顯示第 {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} 筆，共 {filtered.length} 筆
          </span>
          <div className="flex gap-1">
            <button className="btn-xs" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>← Prev</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button key={p} className={`btn-xs ${page === p ? '!bg-accent !text-white !border-accent' : ''}`}
                onClick={() => setPage(p)}>{p}</button>
            ))}
            <button className="btn-xs" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next →</button>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

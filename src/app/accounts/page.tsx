'use client'
import { AppLayout } from '@/components/layout/AppLayout'
import { DEMO_ACCOUNTS } from '@/lib/mock-data'
import { timeAgo } from '@/lib/utils'

const GRADIENTS = [
  'linear-gradient(135deg,#3B5BDB,#7048E8)',
  'linear-gradient(135deg,#7048E8,#4263EB)',
  'linear-gradient(135deg,#0CA678,#20C997)',
]

export default function AccountsPage() {
  return (
    <AppLayout title="Ad Accounts" breadcrumb="Ad Accounts">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-black text-text tracking-tight">Ad Accounts</h1>
          <p className="text-text-3 text-sm mt-1">管理已連接的 Meta 廣告帳戶</p>
        </div>
        <button className="btn-primary text-sm py-2">+ Connect Account</button>
      </div>

      {/* Token warning */}
      <div className="flex items-center gap-3 p-4 mb-6 rounded-card border border-danger/20 bg-danger-soft">
        <span className="text-base">⚠️</span>
        <div className="flex-1">
          <div className="text-sm font-semibold text-danger">Token Expired — ECOM Brand Taiwan</div>
          <div className="text-xs text-danger/70 mt-0.5">Last 7-day sync failed. Re-authorization required to continue syncing.</div>
        </div>
        <button className="px-3 py-1.5 text-xs font-bold bg-danger text-white rounded-lg">Re-authorize</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {DEMO_ACCOUNTS.map((acc, i) => (
          <div key={acc.id} className="card p-5 hover:shadow-card-lg hover:-translate-y-px transition-all duration-200">
            {/* Header */}
            <div className="flex items-start gap-3 mb-4">
              <div className="w-11 h-11 rounded-[10px] flex items-center justify-center text-white text-lg font-black flex-shrink-0"
                style={{ background: GRADIENTS[i] }}>
                {acc.accountName[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-text truncate">{acc.accountName}</div>
                <div className="text-[11px] text-text-3 font-mono mt-0.5">{acc.accountId}</div>
              </div>
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${acc.status === 'active' ? 'bg-success-soft text-success' : 'bg-border text-text-3'}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {acc.status === 'active' ? 'Active' : 'Inactive'}
              </span>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-2.5 mb-4">
              {[
                { label: 'Currency', value: acc.currency },
                { label: 'Timezone', value: acc.timezone.split('/')[1], small: true },
                { label: 'Campaigns', value: acc.campaignCount.toString() },
                { label: 'Monthly Spend', value: `${acc.currency === 'TWD' ? 'NT$' : acc.currency + ' '}${(acc.monthlySpend / 1000).toFixed(0)}K`, small: true },
              ].map(s => (
                <div key={s.label} className="bg-surface-2 rounded-lg p-3">
                  <div className="text-[10px] text-text-3 font-semibold uppercase tracking-wide mb-1">{s.label}</div>
                  <div className={`font-bold text-text ${s.small ? 'text-sm' : 'text-base'}`}>{s.value}</div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-3.5 border-t border-border">
              <div className="text-[11px] text-text-3">
                {acc.lastSyncAt
                  ? `${acc.status === 'active' ? '🟢' : '🟡'} Synced ${timeAgo(acc.lastSyncAt)}`
                  : '⚪ Never synced'}
              </div>
              <div className="flex gap-1.5">
                <button className="btn-xs">⚙</button>
                <button className="btn-xs">↻ Sync</button>
                <button className="btn-xs hover:!bg-danger-soft hover:!border-danger hover:!text-danger">✕</button>
              </div>
            </div>
          </div>
        ))}

        {/* Add card */}
        <div className="border-2 border-dashed border-border-2 rounded-card flex items-center justify-center min-h-[200px] cursor-pointer transition-all hover:border-accent hover:bg-accent-soft group">
          <div className="text-center text-text-3 group-hover:text-accent transition-colors">
            <div className="text-3xl mb-2.5">+</div>
            <div className="text-sm font-semibold text-text-2 group-hover:text-accent">Connect New Account</div>
            <div className="text-xs mt-1">透過 Meta OAuth 授權</div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

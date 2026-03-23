'use client'
import { useState } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'

const NAV = [
  { key: 'profile', icon: '👤', label: 'Profile' },
  { key: 'org', icon: '🏢', label: 'Organization' },
  { key: 'auth', icon: '🔐', label: 'Authorization' },
  { key: 'accounts', icon: '🔌', label: 'Connected Accounts' },
  { key: 'retention', icon: '🗄', label: 'Data Retention' },
  { key: 'notifications', icon: '🔔', label: 'Notifications' },
  { key: 'api', icon: '🔗', label: 'API Access' },
  { key: 'webhooks', icon: '⚡', label: 'Webhooks' },
]

function Section({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="card p-6">
      <h3 className="text-[15px] font-bold text-text mb-1">{title}</h3>
      <p className="text-sm text-text-3 mb-5 pb-4 border-b border-border">{desc}</p>
      {children}
    </div>
  )
}

function FormInput({ label, value, type = 'text', readOnly = false }: { label: string; value: string; type?: string; readOnly?: boolean }) {
  return (
    <div>
      <label className="block text-[12px] font-semibold text-text-2 mb-1.5 uppercase tracking-wide">{label}</label>
      <input
        type={type}
        defaultValue={value}
        readOnly={readOnly}
        className={`w-full px-3 py-2.5 border border-border rounded-lg text-sm text-text outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent-soft ${readOnly ? 'bg-surface-2 text-text-3 cursor-not-allowed' : 'bg-surface'}`}
      />
    </div>
  )
}

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('profile')

  return (
    <AppLayout title="Settings" breadcrumb="Settings">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-black text-text tracking-tight">Settings</h1>
          <p className="text-text-3 text-sm mt-1">管理帳戶、授權與系統偏好設定</p>
        </div>
      </div>

      <div className="flex gap-5 items-start">
        {/* Settings nav */}
        <div className="w-48 flex-shrink-0 card p-2 sticky top-[80px]">
          {NAV.map(item => (
            <button key={item.key}
              onClick={() => setActiveSection(item.key)}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-left transition-all ${
                activeSection === item.key ? 'bg-accent-soft text-accent font-semibold' : 'text-text-2 hover:bg-surface-2'
              }`}>
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col gap-4">
          {/* Profile */}
          {activeSection === 'profile' && (
            <Section title="User Profile" desc="管理您的個人資料與偏好設定">
              <div className="grid grid-cols-2 gap-4 mb-5">
                <FormInput label="Full Name" value="Jason Chen" />
                <FormInput label="Email" value="jason@ecombrand.tw" type="email" />
                <FormInput label="Role" value="Owner" readOnly />
                <FormInput label="Organization" value="ECOM Brand Taiwan" />
              </div>
              <div className="flex justify-end">
                <button className="btn-primary text-sm py-2">Save Changes</button>
              </div>
            </Section>
          )}

          {/* Authorization */}
          {activeSection === 'auth' && (
            <Section title="Meta Authorization Status" desc="管理 Meta OAuth 授權狀態與 Access Token">
              <div className="flex items-center gap-3 p-3.5 bg-surface-2 border border-border rounded-lg mb-4">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-success flex-shrink-0">🟢 Valid</div>
                <div className="text-xs text-text-3 font-mono flex-1 truncate">EAABwzLixnjYBAO3ZBVBv...k4lB1ZA</div>
                <div className="text-xs text-text-3 flex-shrink-0">Expires: 60 days</div>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-text-2 mb-5">
                {['ads_read', 'ads_management', 'business_management', 'read_insights'].map(p => (
                  <span key={p} className="flex items-center gap-1.5">
                    <span className="text-success">✓</span> {p}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <button className="btn-secondary text-sm py-2">🔄 Re-authorize</button>
                <button className="btn-secondary text-sm py-2 text-danger hover:!bg-danger-soft hover:!border-danger">✕ Revoke Access</button>
              </div>
            </Section>
          )}

          {/* API Access */}
          {activeSection === 'api' && (
            <div className="card p-6 border-accent/20 bg-accent-soft">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-[15px] font-bold text-text">🔗 API Access</h3>
                <span className="text-[11px] text-text-3 font-medium">Coming Soon</span>
              </div>
              <p className="text-sm text-text-3 mb-5 pb-4 border-b border-accent/15">透過 REST API 直接存取您的廣告數據</p>
              <div className="text-center py-8">
                <div className="text-5xl mb-4">🔐</div>
                <div className="text-base font-bold text-text-2 mb-2">API Access — Pro 方案限定功能</div>
                <div className="text-sm text-text-3 mb-5">升級至 Pro 解鎖完整 REST API、Webhook 整合</div>
                <button className="btn-primary text-sm py-2">Upgrade to Pro</button>
              </div>
            </div>
          )}

          {/* Webhooks */}
          {activeSection === 'webhooks' && (
            <div className="card p-6 border-purple/20 bg-purple-soft">
              <h3 className="text-[15px] font-bold text-text mb-1">⚡ Webhooks</h3>
              <p className="text-sm text-text-3 mb-5 pb-4 border-b border-purple/15">當同步完成、異常發生時自動推送通知</p>
              <div className="text-center py-8">
                <div className="text-5xl mb-4">⚡</div>
                <div className="text-base font-bold text-text-2 mb-2">Webhooks — Pro 方案限定功能</div>
                <div className="text-sm text-text-3">升級後可設定 Slack / Discord / 自訂 URL 通知</div>
              </div>
            </div>
          )}

          {/* Default for other sections */}
          {!['profile', 'auth', 'api', 'webhooks'].includes(activeSection) && (
            <div className="card p-6">
              <div className="text-center py-12 text-text-3">
                <div className="text-5xl mb-4">🛠️</div>
                <div className="text-base font-bold text-text-2 mb-2">{NAV.find(n => n.key === activeSection)?.label}</div>
                <div className="text-sm">此設定區塊正在開發中</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  )
}

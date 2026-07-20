import { useState } from 'react'
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts'
import { useLang } from '@/context/LangContext'
import { cn } from '@/utils/helpers'
import { MOCK_MRR_CHART, MOCK_CLIENTS_GROWTH, MOCK_COUNTRY_BREAKDOWN } from '@/api/mock'

type ChartTab = 'mrr' | 'clients' | 'countries'

// ─── Custom Tooltip ───────────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label, currency }: any) {
  if (!active || !payload?.length) return null
  const fmt = (v: number) =>
    currency ? `XOF ${new Intl.NumberFormat('fr-FR').format(v)}` : String(v)

  return (
    <div className="bg-dark border border-white/10 px-4 py-3 shadow-modal">
      <div className="font-mono text-[11px] text-white/50 mb-2">{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2 font-mono text-[12px]" style={{ color: p.color }}>
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: p.color }} />
          {p.name}: <strong>{fmt(p.value)}</strong>
        </div>
      ))}
    </div>
  )
}

export function GrowthCharts() {
  const { t } = useLang()
  const [tab, setTab] = useState<ChartTab>('mrr')

  const tabs: { id: ChartTab; fr: string; en: string }[] = [
    { id: 'mrr',       fr: 'MRR (Commissions)',    en: 'MRR (Commissions)' },
    { id: 'clients',   fr: 'Croissance clients',   en: 'Client growth' },
    { id: 'countries', fr: 'Répartition pays',     en: 'Country breakdown' },
  ]

  return (
    <div className="bg-white border border-black/10 mb-8">
      {/* Header + tabs */}
      <div className="flex items-center justify-between px-6 pt-5 pb-0 flex-wrap gap-3 border-b border-black/10">
        <div>
          <div className="font-display text-[12px] tracking-[2px] uppercase text-ink mb-0.5">
            {t('Analytics & Croissance', 'Analytics & Growth')}
          </div>
          <div className="font-body text-[11px] text-muted">
            {t('7 derniers mois', 'Last 7 months')}
          </div>
        </div>
        <div className="flex gap-0 border border-black/10 overflow-hidden">
          {tabs.map((tb) => (
            <button
              key={tb.id}
              onClick={() => setTab(tb.id)}
              className={cn(
                'font-display text-[9px] tracking-[1.5px] uppercase px-4 py-2 border-r border-black/10 last:border-0 transition-all cursor-pointer',
                tab === tb.id
                  ? 'bg-ink text-white'
                  : 'bg-white text-muted hover:bg-[#f5f5f2]',
              )}
            >
              {t(tb.fr, tb.en)}
            </button>
          ))}
        </div>
      </div>

      <div className="px-2 py-6">
        {/* ── MRR Area Chart ── */}
        {tab === 'mrr' && (
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={MOCK_MRR_CHART} margin={{ top: 8, right: 24, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gEdu" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#5c2000" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#5c2000" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gSta" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#5DCAA5" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#5DCAA5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
              <XAxis dataKey="month" tick={{ fontFamily: 'DM Mono', fontSize: 10, fill: '#6B6E7A' }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={(v) => `${(v / 1_000_000).toFixed(1)}M`} tick={{ fontFamily: 'DM Mono', fontSize: 10, fill: '#6B6E7A' }} axisLine={false} tickLine={false} width={48} />
              <Tooltip content={<CustomTooltip currency />} />
              <Legend wrapperStyle={{ fontFamily: 'Jost', fontSize: 12, paddingTop: 12 }} />
              <Area type="monotone" dataKey="edukira"  name="EDUKIRA"  stroke="#5c2000" strokeWidth={2} fill="url(#gEdu)" dot={false} activeDot={{ r: 4, fill: '#5c2000' }} />
              <Area type="monotone" dataKey="staffone" name="STAFFONE" stroke="#5DCAA5" strokeWidth={2} fill="url(#gSta)" dot={false} activeDot={{ r: 4, fill: '#5DCAA5' }} />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {/* ── Clients Growth Bar Chart ── */}
        {tab === 'clients' && (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={MOCK_CLIENTS_GROWTH} margin={{ top: 8, right: 24, left: 0, bottom: 0 }} barCategoryGap="28%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontFamily: 'DM Mono', fontSize: 10, fill: '#6B6E7A' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontFamily: 'DM Mono', fontSize: 10, fill: '#6B6E7A' }} axisLine={false} tickLine={false} width={32} />
              <Tooltip content={<CustomTooltip currency={false} />} />
              <Legend wrapperStyle={{ fontFamily: 'Jost', fontSize: 12, paddingTop: 12 }} />
              <Bar dataKey="edukira"  name="EDUKIRA"  fill="#5c2000" radius={[2, 2, 0, 0]} />
              <Bar dataKey="staffone" name="STAFFONE" fill="#5DCAA5" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {/* ── Country Breakdown ── */}
        {tab === 'countries' && (
          <div className="px-4">
            <div className="font-body text-[12px] text-muted mb-5">
              {t('Répartition des 76 clients actifs par pays', 'Breakdown of 76 active clients by country')}
            </div>
            {MOCK_COUNTRY_BREAKDOWN.map((row, i) => (
              <div key={row.country} className="flex items-center gap-4 mb-4">
                <div className="w-28 font-body text-[13px] text-ink flex-shrink-0">{row.country}</div>
                <div className="flex-1 h-2 bg-black/6 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${row.pct}%`,
                      background: i === 0 ? '#5c2000' : i === 1 ? '#7a2a00' : i === 2 ? '#5DCAA5' : i === 3 ? '#378ADD' : '#EF9F27',
                      transitionDelay: `${i * 80}ms`,
                    }}
                  />
                </div>
                <div className="w-16 flex items-center justify-between flex-shrink-0">
                  <span className="font-mono text-[12px] text-ink">{row.clients}</span>
                  <span className="font-mono text-[11px] text-muted">{row.pct}%</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

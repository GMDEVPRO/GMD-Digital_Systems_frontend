import { useNavigate } from 'react-router-dom'
import { useLang } from '@/context/LangContext'
import { useAuthStore } from '@/store/authStore'
import { GrowthCharts } from '@/components/dashboard/GrowthCharts'
import { OnboardingChecklist } from '@/components/dashboard/OnboardingChecklist'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { useKpis } from '@/hooks/useKpis'
import { useClients } from '@/hooks/useClients'

interface Props { onTabSwitch: (tab: string) => void }

export function OverviewTab({ onTabSwitch }: Props) {
  const { t }    = useLang()
  const navigate = useNavigate()
  const { canFinance } = useAuthStore()

  // Dados reais — sem MOCK
  const { data: kpis,    isLoading: kpisLoading }    = useKpis()
  const { data: clients = [], isLoading: clientsLoading } = useClients()

  // Alerts derivados dos dados reais
  const suspended  = clients.filter((c) => c.status === 'suspended')
  const withIssues = clients.filter(
    (c) => (c.techIssues?.length ?? 0) > 0 || (c.financeIssues?.length ?? 0) > 0,
  )

  if (kpisLoading || clientsLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="font-body text-[13px] text-muted animate-pulse">
          {t('Chargement du tableau de bord...', 'Loading dashboard...')}
        </div>
      </div>
    )
  }

  const edukiraClients  = kpis?.edukiraClients  ?? clients.filter((c) => c.product === 'EDUKIRA').length
  const staffoneClients = kpis?.staffoneClients ?? clients.filter((c) => c.product === 'STAFFONE').length
  const totalClients    = kpis?.totalClients    ?? clients.length
  const commissionsMonth = kpis?.commissionsMonth ?? 0
  const edukiraUptime    = kpis?.edukiraUptime   ?? 99.9
  const staffoneUptime   = kpis?.staffoneUptime  ?? 99.9

  const kpiCards = [
    {
      n: edukiraClients,
      label: { fr: 'Clients EDUKIRA actifs', en: 'Active EDUKIRA clients' },
      delta: kpis?.edukiraClientsDelta ?? '+0',
      deltaLabel: { fr: 'ce mois', en: 'this month' },
      trend: 'up',
      accent: false,
      onClick: () => onTabSwitch('edukira-clients'),
    },
    {
      n: staffoneClients,
      label: { fr: 'Clients STAFFONE actifs', en: 'Active STAFFONE clients' },
      delta: kpis?.staffoneClientsDelta ?? '+0',
      deltaLabel: { fr: 'ce mois', en: 'this month' },
      trend: 'up',
      accent: false,
      onClick: () => onTabSwitch('staffone-clients'),
    },
    {
      n: `XOF ${commissionsMonth > 0 ? (commissionsMonth / 1_000_000).toFixed(1) + 'M' : '—'}`,
      label: { fr: 'Commissions ce mois', en: 'Commissions this month' },
      delta: kpis?.commissionsDelta ?? '+0%',
      deltaLabel: { fr: 'vs mois dernier', en: 'vs last month' },
      trend: 'up',
      accent: true,
      onClick: () => onTabSwitch('commissions'),
    },
    {
      n: totalClients,
      label: { fr: 'Clients total (actifs)', en: 'Total clients (active)' },
      delta: kpis?.totalClientsDelta ?? '+0',
      deltaLabel: { fr: 'ce mois', en: 'this month' },
      trend: 'up',
      accent: false,
      onClick: () => onTabSwitch('edukira-clients'),
    },
  ]

  return (
    <>
      <OnboardingChecklist />

      {/* Alerts strip — baseado em dados reais */}
      {(suspended.length > 0 || withIssues.length > 0) && (
        <div className="flex gap-3 mb-6 flex-wrap">
          {suspended.length > 0 && (
            <div
              onClick={() => onTabSwitch('edukira-clients')}
              className="flex items-center gap-2.5 px-4 py-2.5 bg-danger-bg border border-danger/20 cursor-pointer hover:border-danger/40 transition-colors"
            >
              <span className="text-sm">🔴</span>
              <span className="font-body text-[12px] text-danger">
                {suspended.length} {t('client(s) suspendu(s)', 'suspended client(s)')}
              </span>
            </div>
          )}
          {withIssues.length > 0 && (
            <div
              onClick={() => onTabSwitch('support')}
              className="flex items-center gap-2.5 px-4 py-2.5 bg-warn-bg border border-warn/20 cursor-pointer hover:border-warn/40 transition-colors"
            >
              <span className="text-sm">⚠️</span>
              <span className="font-body text-[12px] text-amber-700">
                {withIssues.length} {t('client(s) avec problèmes', 'client(s) with issues')}
              </span>
            </div>
          )}
        </div>
      )}

      {/* KPI grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {kpiCards.map((k, i) => (
          <button
            key={i}
            onClick={k.onClick}
            className="kpi-card text-left group hover:shadow-card hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <div className={`font-display text-[clamp(28px,4vw,44px)] leading-none group-hover:text-ac transition-colors ${k.accent ? 'text-ac' : 'text-ink'}`}>
              {k.n}
            </div>
            <div className="font-body text-[11px] font-medium tracking-[1.5px] uppercase text-muted mt-1.5">
              {t(k.label.fr, k.label.en)}
            </div>
            <div className="flex items-center gap-1.5 mt-1.5">
              {k.trend === 'up'
                ? <TrendingUp size={12} className="text-emerald-600 flex-shrink-0" />
                : <TrendingDown size={12} className="text-danger flex-shrink-0" />
              }
              <span className={`font-mono text-[11px] ${k.trend === 'up' ? 'text-emerald-700' : 'text-danger'}`}>
                {k.delta}
              </span>
              <span className="font-body text-[11px] text-muted">
                {t(k.deltaLabel.fr, k.deltaLabel.en)}
              </span>
            </div>
          </button>
        ))}
      </div>

      <GrowthCharts />

      {/* Product cards */}
      <div className="font-display text-[11px] tracking-[2px] uppercase text-muted mb-4 flex items-center gap-3">
        <span>{t('Accès aux dashboards produits', 'Product dashboards access')}</span>
        <span className="flex-1 h-px bg-black/10 block" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
        {[
          {
            product: 'edukira',
            bg: '#0B1929',
            label: { fr: 'Gestion scolaire', en: 'School Management' },
            name: ['EDU', 'KIRA'],
            desc: { fr: 'SaaS autonome — écoles, lycées, universités.', en: 'Autonomous SaaS — schools, high schools, universities.' },
            clients: edukiraClients,
            commission: commissionsMonth > 0 ? `XOF ${((commissionsMonth * 0.6) / 1_000_000).toFixed(1)}M` : '—',
            sla: `${edukiraUptime}%`,
            tab: 'edukira-clients',
          },
          {
            product: 'staffone',
            bg: '#071521',
            label: { fr: 'RH & Paie', en: 'HR & Payroll' },
            name: ['STAFF', 'ONE'],
            desc: { fr: 'SaaS autonome — entreprises, ONG, institutions.', en: 'Autonomous SaaS — companies, NGOs, institutions.' },
            clients: staffoneClients,
            commission: commissionsMonth > 0 ? `XOF ${((commissionsMonth * 0.4) / 1_000_000).toFixed(1)}M` : '—',
            sla: `${staffoneUptime}%`,
            tab: 'staffone-clients',
          },
        ].map((p) => (
          <div key={p.product} className="relative p-8" style={{ background: p.bg }}>
            <div className="absolute top-5 right-5 bg-teal/20 text-teal px-2.5 py-0.5 font-body text-[10px] font-medium tracking-[1px] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal inline-block animate-pulse" />
              LIVE
            </div>
            <div className="font-body text-[10px] font-medium tracking-[2px] uppercase text-ac mb-3 flex items-center gap-2 before:content-[''] before:w-3.5 before:h-px before:bg-ac">
              {t(p.label.fr, p.label.en)}
            </div>
            <div className="font-display text-[28px] text-white mb-2">
              {p.name[0]}<em className="not-italic text-ac">{p.name[1]}</em>
            </div>
            <p className="font-body text-[12px] font-light text-white/40 leading-relaxed mb-6 max-w-[280px]">
              {t(p.desc.fr, p.desc.en)}
            </p>
            <div className="flex gap-6 mb-6">
              {[
                [p.clients, t('clients actifs', 'active clients')],
                [p.commission, t('commissions/mois', 'commissions/month')],
                [p.sla, 'SLA'],
              ].map(([n, l], i) => (
                <div key={i}>
                  <div className="font-mono text-xl text-white">{n}</div>
                  <div className="font-body text-[10px] text-white/35 uppercase tracking-[1px] mt-0.5">{l}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-2.5 flex-wrap">
              <button
                onClick={() => navigate(`/${p.product}`)}
                className="font-display text-[10px] tracking-[2px] uppercase px-4 py-2.5 bg-ac text-white border-0 cursor-pointer hover:bg-ac-2 transition-colors"
              >
                {t('ACCÉDER AU DASHBOARD', 'ACCESS DASHBOARD')}
              </button>
              <button
                onClick={() => onTabSwitch(p.tab)}
                className="font-display text-[10px] tracking-[2px] uppercase px-4 py-2.5 bg-white/8 text-white/70 border border-white/15 cursor-pointer hover:bg-white/15 transition-colors"
              >
                {t('VOIR LES CLIENTS', 'VIEW CLIENTS')}
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

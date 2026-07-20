import { useLang } from '@/context/LangContext'
import { ExportButton } from '@/components/ui/ExportButton'
import { exportCommissions } from '@/utils/export'
import { useAuthStore } from '@/store/authStore'
import { Badge } from '@/components/ui/Badge'
import { useCommissions, useCommissionSummary, useConfirmCommission } from '@/hooks/useCommissions'
import { useClients } from '@/hooks/useClients'

export function CommissionsTab() {
  const { t } = useLang()
  const { canFinance } = useAuthStore()

  // Dados reais do backend
  const { data: commissions = [], isLoading: commissionsLoading } = useCommissions()
  const { data: summary }    = useCommissionSummary()
  const confirmMut           = useConfirmCommission()
  const { data: clients = [] } = useClients()

  const fmt = (n: number) => 'XOF ' + new Intl.NumberFormat('fr-FR').format(n)

  // Clients com problemas financeiros — vindos do backend
  const clientsWithDebt = clients.filter(
    (c) =>
      (c.financeIssues?.length ?? 0) > 0 ||
      (c.pendingFees && c.pendingFees !== 'XOF 0') ||
      (c.pendingPayroll && c.pendingPayroll !== 'XOF 0' && c.pendingPayroll !== 'RWF 0'),
  )

  // Summary com fallback enquanto carrega
  const totalCommission = summary?.total    ?? 0
  const edukiraTotal    = summary?.edukira  ?? 0
  const staffoneTotal   = summary?.staffone ?? 0
  const rate            = summary?.rate     ?? 0
  const ytd             = summary?.ytd      ?? 0

  const summaryCards = [
    {
      label: { fr: 'Total commissions ce mois', en: 'Total commissions this month' },
      value: fmt(totalCommission),
      sub:   `EDUKIRA: ${fmt(edukiraTotal)} · STAFFONE: ${fmt(staffoneTotal)}`,
      accent: true,
    },
    {
      label: { fr: 'Taux moyen appliqué', en: 'Average rate applied' },
      value: `${rate}%`,
      sub:   t('Selon règles contractuelles', 'Per contractual rules'),
    },
    {
      label: { fr: 'Revenue YTD', en: 'Revenue YTD' },
      value: fmt(ytd),
      sub:   '',
    },
  ]

  return (
    <>
      <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
        <div>
          <h2 className="font-display text-xl text-ink">{t('Commissions & Finances', 'Commissions & Finance')}</h2>
          <p className="font-body text-[13px] text-muted mt-1">
            {t('Calcul automatique — reçues en temps réel via webhooks', 'Automatic calculation — received in real time via webhooks')}
          </p>
        </div>
        <ExportButton
          onExportCsv={() => exportCommissions(commissions, 'csv')}
          onExportXlsx={() => exportCommissions(commissions, 'xlsx')}
        />
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {summaryCards.map((c, i) => (
          <div key={i} className="bg-white border border-black/10 p-6">
            <div className="font-body text-[10px] font-medium tracking-[1.5px] uppercase text-muted mb-2">
              {t(c.label.fr, c.label.en)}
            </div>
            <div className={`font-display text-[clamp(24px,3vw,36px)] ${c.accent ? 'text-ac' : 'text-ink'}`}>
              {c.value}
            </div>
            {c.sub && <div className="font-body text-[11px] text-muted mt-1">{c.sub}</div>}
          </div>
        ))}
      </div>

      {/* Cobranças em aberto — Finance only */}
      {canFinance() && clientsWithDebt.length > 0 && (
        <div className="mb-10">
          <div className="font-display text-[13px] tracking-[2px] uppercase text-muted mb-3.5 flex items-center gap-3">
            <span>💰 {t('Cobranças & Problèmes financiers', 'Outstanding payments & Financial issues')}</span>
            <span className="flex-1 h-px bg-black/10 block" />
            <span className="bg-danger-bg text-danger font-body text-[10px] font-medium px-2.5 py-0.5 rounded-full">
              {clientsWithDebt.length} {t('clients', 'clients')}
            </span>
          </div>
          <div className="data-table overflow-x-auto">
            <div className="data-table-head hidden md:grid grid-cols-[2fr_1fr_1fr_1.5fr_1fr] font-display text-[10px] tracking-[1.5px] uppercase text-muted">
              <div>{t('Client', 'Client')}</div>
              <div>{t('Produit', 'Product')}</div>
              <div>Status</div>
              <div>{t('Problème', 'Issue')}</div>
              <div>{t('Montant dû', 'Amount due')}</div>
            </div>
            {clientsWithDebt.map((c) => (
              <div key={c.id} className="data-table-row grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1.5fr_1fr]">
                <div>
                  <div className="font-body text-[13px] font-medium text-ink">{c.name}</div>
                  <div className="font-body text-[11px] text-muted">{c.country}</div>
                </div>
                <div><span className="font-mono text-[11px] text-ac">{c.product}</span></div>
                <div>
                  <Badge
                    status={c.status}
                    label={c.status === 'ok' ? 'Actif' : c.status === 'trial' ? 'Trial' : 'Suspendu'}
                  />
                </div>
                <div className="font-body text-[12px] text-danger leading-snug">
                  {(c.financeIssues ?? []).length > 0
                    ? (c.financeIssues ?? []).join(' · ')
                    : '—'}
                </div>
                <div className="font-mono text-[13px] text-danger font-medium">
                  {c.pendingFees && c.pendingFees !== 'XOF 0'
                    ? c.pendingFees
                    : c.pendingPayroll && c.pendingPayroll !== 'XOF 0' && c.pendingPayroll !== 'RWF 0'
                    ? c.pendingPayroll
                    : '—'}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tabela de commissions */}
      <div className="font-display text-[13px] tracking-[2px] uppercase text-muted mb-3.5 flex items-center gap-3">
        <span>{t('Détail des commissions', 'Commission detail')}</span>
        <span className="flex-1 h-px bg-black/10 block" />
        {commissionsLoading && (
          <span className="font-body text-[10px] text-muted">{t('Chargement...', 'Loading...')}</span>
        )}
      </div>
      <div className="data-table overflow-x-auto">
        <div className="data-table-head hidden md:grid grid-cols-[2fr_1.5fr_1fr_1fr_1fr_auto] font-display text-[10px] tracking-[1.5px] uppercase text-muted">
          <div>{t('Client', 'Client')}</div>
          <div>{t('Produit', 'Product')}</div>
          <div>{t('Montant', 'Amount')}</div>
          <div>{t('Commission', 'Commission')}</div>
          <div>Status</div>
          <div>{t('Action', 'Action')}</div>
        </div>
        {commissions.map((c) => (
          <div key={c.id} className="data-table-row grid-cols-1 md:grid-cols-[2fr_1.5fr_1fr_1fr_1fr_auto]">
            <div>
              <div className="font-body text-[13px] font-medium text-ink">{c.clientName}</div>
              <div className="font-body text-[11px] text-muted">{c.period}</div>
            </div>
            <div><span className="font-mono text-[11px] text-ac">{c.type}</span></div>
            <div className="font-mono text-[13px] text-ink">
              {c.currency} {new Intl.NumberFormat('fr-FR').format(c.amount)}
            </div>
            <div className="font-mono text-[13px] text-ac font-medium">
              {/* commission calculada como % do amount */}
              {c.currency} {new Intl.NumberFormat('fr-FR').format(Math.round(c.amount * (rate / 100)))}
            </div>
            <div>
              <Badge status={c.status as 'ok' | 'trial' | 'suspended'} label={
                c.status === 'confirmed' ? 'CONFIRMÉ'
                : c.status === 'paid'    ? 'PAYÉ'
                : 'EN ATTENTE'
              } />
            </div>
            {/* Confirmar comissão — GMD_FINANCE only */}
            {canFinance() && c.status === 'pending' && (
              <button
                onClick={() => confirmMut.mutate(c.id)}
                disabled={confirmMut.isPending}
                className="font-display text-[9px] tracking-[1.5px] uppercase px-3 py-1.5 bg-ac text-white border-0 cursor-pointer hover:opacity-80 disabled:opacity-50 transition-opacity"
              >
                {t('CONFIRMER', 'CONFIRM')}
              </button>
            )}
            {(c.status === 'confirmed' || c.status === 'paid') && (
              <span className="font-display text-[9px] tracking-[1.5px] uppercase px-3 py-1.5 text-emerald-600">
                ✓
              </span>
            )}
          </div>
        ))}
        {!commissionsLoading && commissions.length === 0 && (
          <div className="py-8 text-center font-body text-[13px] text-muted">
            {t('Aucune commission trouvée.', 'No commissions found.')}
          </div>
        )}
      </div>
    </>
  )
}

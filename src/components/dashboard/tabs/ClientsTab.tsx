import { useState } from 'react'
import { useLang } from '@/context/LangContext'
import { useAuthStore } from '@/store/authStore'
import { useToastStore } from '@/store/toastStore'
import { Badge } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { Input, FieldGroup } from '@/components/ui/Form'
import { ExportButton } from '@/components/ui/ExportButton'
import { exportClients } from '@/utils/export'
import type { Client, ClientStatus, ProductType } from '@/types'
import { cn } from '@/utils/helpers'
import { useClients, useRequestClientAccess } from '@/hooks/useClients'

interface Props { product: ProductType }

export function ClientsTab({ product }: Props) {
  const { t }      = useLang()
  const { canFinance } = useAuthStore()
  const toast      = useToastStore((s) => s.push)

  const [filter,        setFilter]        = useState<'all' | ClientStatus>('all')
  const [search,        setSearch]        = useState('')
  const [countryFilter, setCountryFilter] = useState('all')
  const [accessModal,   setAccessModal]   = useState<{ open: boolean; client: Client | null }>({ open: false, client: null })
  const [reason,        setReason]        = useState('')

  // Dados reais — sem MOCK_CLIENTS
  const { data: allClients = [], isLoading } = useClients(product)
  const requestAccessMut = useRequestClientAccess()

  const countries = ['all', ...Array.from(new Set(allClients.map((c) => c.country)))]

  const filtered = allClients.filter((c) => {
    if (filter !== 'all' && c.status !== filter) return false
    if (countryFilter !== 'all' && c.country !== countryFilter) return false
    if (search) {
      const q = search.toLowerCase()
      return c.name.toLowerCase().includes(q) || c.slug.toLowerCase().includes(q)
    }
    return true
  })

  const openAccess = (client: Client) => {
    setReason('')
    setAccessModal({ open: true, client })
  }

  const confirmAccess = () => {
    if (!reason.trim()) {
      toast(t('La raison est obligatoire.', 'Reason is required.'), 'err')
      return
    }
    requestAccessMut.mutate(
      { id: accessModal.client!.id, reason },
      {
        onSuccess: () => {
          toast(t('✓ Accès autorisé et tracé dans le journal', '✓ Access authorized and logged'), 'ok')
          setAccessModal({ open: false, client: null })
        },
        onError: () => {
          toast(t('Erreur lors de la demande d\'accès.', 'Error requesting access.'), 'err')
        },
      },
    )
  }

  const statusLabel: Record<ClientStatus, { fr: string; en: string }> = {
    ok:        { fr: 'Actif',     en: 'Active' },
    trial:     { fr: 'Trial',     en: 'Trial' },
    suspended: { fr: 'Suspendu', en: 'Suspended' },
  }

  const isEdukira = product === 'EDUKIRA'

  return (
    <>
      {/* Header */}
      <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
        <div>
          <h2 className="font-display text-xl text-ink">
            {t(`Clients ${product}`, `${product} Clients`)}
          </h2>
          <p className="font-body text-[13px] text-muted mt-1">
            {isLoading
              ? t('Chargement...', 'Loading...')
              : `${allClients.length} ${t('organisations — données en temps réel', 'organisations — real-time data')}`}
          </p>
        </div>
        <ExportButton
          onExportCsv={() => exportClients(filtered, 'csv')}
          onExportXlsx={() => exportClients(filtered, 'xlsx')}
        />
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        {(['all', 'ok', 'trial', 'suspended'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              'font-body text-[12px] px-3.5 py-1.5 border transition-all duration-200',
              filter === f
                ? 'bg-ink text-white border-ink'
                : 'bg-white text-muted border-black/10 hover:border-ink',
            )}
          >
            {f === 'all' ? t('Tous', 'All') : t(statusLabel[f].fr, statusLabel[f].en)}
          </button>
        ))}
        <select
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value)}
          className="font-body text-[12px] px-3 py-1.5 border border-black/10 bg-white outline-none focus:border-ac cursor-pointer"
        >
          {countries.map((c) => (
            <option key={c} value={c}>{c === 'all' ? t('Tous les pays', 'All countries') : c}</option>
          ))}
        </select>
        <input
          className="ml-auto font-body text-[13px] px-3.5 py-2 border border-black/10 bg-white outline-none focus:border-ac min-w-[220px]"
          placeholder={t('Rechercher...', 'Search...')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="data-table overflow-x-auto">
        <div className={cn(
          'data-table-head font-display text-[10px] tracking-[1.5px] uppercase text-muted hidden md:grid',
          'grid-cols-[2fr_1.5fr_1fr_1fr_1fr_120px]',
        )}>
          <div>{t(isEdukira ? 'Établissement' : 'Organisation', isEdukira ? 'Institution' : 'Organisation')}</div>
          <div>{t(isEdukira ? 'Type' : 'Secteur', isEdukira ? 'Type' : 'Sector')}</div>
          <div>Plan</div>
          <div>{isEdukira ? 'MRR' : t('Employés', 'Employees')}</div>
          <div>Status</div>
          <div>{t('Accès', 'Access')}</div>
        </div>

        {isLoading && (
          <div className="py-10 text-center font-body text-[13px] text-muted animate-pulse">
            {t('Chargement des clients...', 'Loading clients...')}
          </div>
        )}

        {!isLoading && filtered.length === 0 && (
          <div className="py-10 text-center font-body text-[13px] text-muted">
            {t('Aucun client trouvé.', 'No clients found.')}
          </div>
        )}

        {filtered.map((c) => (
          <div key={c.id} className="data-table-row grid-cols-1 md:grid-cols-[2fr_1.5fr_1fr_1fr_1fr_120px]">
            <div>
              <div className="font-body text-[13px] font-medium text-ink">{c.name}</div>
              <div className="font-body text-[11px] text-muted mt-0.5">{c.slug} · {c.country}</div>
            </div>
            <div className="font-mono text-[12px] text-ink">{c.plan}</div>
            <div className="font-mono text-[12px] text-ink">{c.plan}</div>
            <div className="font-mono text-[12px] text-ink">{c.mrr}</div>
            <div>
              <Badge
                status={c.status}
                label={t(statusLabel[c.status].fr, statusLabel[c.status].en)}
              />
              {(c.techIssues?.length ?? 0) > 0 && (
                <span className="ml-1.5 text-warn text-[10px]">⚠</span>
              )}
              {canFinance() && (c.financeIssues?.length ?? 0) > 0 && (
                <span className="ml-1 text-danger text-[10px]">💰</span>
              )}
            </div>
            <div>
              <button
                onClick={() => openAccess(c)}
                className="font-display text-[9px] tracking-[1.5px] uppercase px-3 py-1.5 bg-ink text-white border-0 cursor-pointer hover:bg-ac transition-colors flex items-center gap-1.5"
              >
                🔐 {t('ACCÉDER', 'ACCESS')}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Access Modal */}
      <Modal
        open={accessModal.open}
        onClose={() => setAccessModal({ open: false, client: null })}
        title={t('Accès support tracé', 'Tracked support access')}
        subtitle={t(
          `Vous allez accéder au dashboard ${product} — ${accessModal.client?.name ?? ''}. Cet accès sera enregistré.`,
          `You are about to access the ${product} dashboard — ${accessModal.client?.name ?? ''}. This access will be logged.`,
        )}
      >
        <div className="bg-amber-50 border-l-4 border-amber-400 px-4 py-3 mb-6 font-body text-[12px] text-amber-800 leading-relaxed">
          <strong className="block font-semibold mb-1">
            ⚠️ {t('Accès confidentiel — données clients', 'Confidential access — client data')}
          </strong>
          {t('Cet accès est tracé, loggué et auditable.', 'This access is tracked, logged and auditable.')}
        </div>
        <FieldGroup>
          <Input
            label={t("Raison de l'accès (obligatoire)", 'Reason for access (required)')}
            required
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder={t(
              'Ex: Support technique — bug signalé par le client',
              'Ex: Technical support — client-reported bug',
            )}
          />
        </FieldGroup>
        <div className="flex gap-2.5 mt-6">
          <button
            onClick={() => setAccessModal({ open: false, client: null })}
            className="flex-1 bg-transparent text-ink border-2 border-ink font-display text-[10px] tracking-[2px] uppercase py-3 cursor-pointer hover:bg-ink hover:text-white transition-all"
          >
            {t('ANNULER', 'CANCEL')}
          </button>
          <button
            onClick={confirmAccess}
            disabled={requestAccessMut.isPending}
            className="flex-1 bg-ac text-white border-0 font-display text-[10px] tracking-[2px] uppercase py-3 cursor-pointer hover:bg-ac-2 transition-colors disabled:opacity-50"
          >
            {requestAccessMut.isPending
              ? t('AUTORISATION...', 'AUTHORIZING...')
              : t('CONFIRMER & ACCÉDER', 'CONFIRM & ACCESS')}
          </button>
        </div>
      </Modal>
    </>
  )
}

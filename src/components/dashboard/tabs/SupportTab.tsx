import { useState } from 'react'
import { useLang } from '@/context/LangContext'
import { useAuthStore } from '@/store/authStore'
import { useToastStore } from '@/store/toastStore'
import { Drawer } from '@/components/ui/Drawer'
import { Modal } from '@/components/ui/Modal'
import { Select, Textarea, FieldGroup } from '@/components/ui/Form'
import { Badge } from '@/components/ui/Badge'
import type { Ticket, TicketStatus, TicketType, TicketCategory, TicketPriority, AuditType } from '@/types'
import { cn, PRIORITY_ICONS, PRIORITY_LABELS, CAT_LABELS, ACTIONS_BY_CAT, FINANCE_ROLES } from '@/utils/helpers'
import { useTickets, useCreateTicket, useResolveTicket, useCloseTicket } from '@/hooks/useTickets'
import { useClients } from '@/hooks/useClients'
import { auditApi } from '@/api/dashboard'
import { useQuery } from '@tanstack/react-query'

// Audit types por role
const FINANCE_AUDIT_TYPES: AuditType[] = ['AUTO', 'WARN', 'RESOLVED']
const SUPPORT_AUDIT_TYPES: AuditType[]  = ['SUPPORT', 'TICKET', 'AUDIT']

const STATUS_LABEL = {
  OPEN:        { fr: '🔴 OUVERT',   en: '🔴 OPEN' },
  IN_PROGRESS: { fr: '🟡 EN COURS', en: '🟡 IN PROGRESS' },
  RESOLVED:    { fr: '🟢 RÉSOLU',   en: '🟢 RESOLVED' },
  CLOSED:      { fr: '⚪ FERMÉ',    en: '⚪ CLOSED' },
  CANCELLED:   { fr: '✖ ANNULÉ',   en: '✖ CANCELLED' },
}

const AUDIT_BADGE: Record<AuditType, string> = {
  SUPPORT:  'bg-ac/12 text-ac',
  AUTO:     'bg-info-bg text-info',
  AUDIT:    'bg-ac/12 text-ac',
  WARN:     'bg-warn-bg text-amber-700',
  TICKET:   'bg-ac/12 text-ac',
  RESOLVED: 'bg-teal-bg text-emerald-700',
}

export function SupportTab() {
  const { t } = useLang()
  const { canFinance, canSupport, user } = useAuthStore()
  const toast = useToastStore((s) => s.push)

  const role         = user?.role ?? ''
  const isFullAccess = role === 'GMD_GOUVER' || role === 'GMD_SUPER_ADMIN'
  const isFinanceOnly = !isFullAccess && FINANCE_ROLES.includes(role)
  const isSupportOnly = !isFullAccess && canSupport() && !canFinance()
  const canSeeFinOnly     = canFinance()
  const canSeeTechTickets = canSupport() || isFullAccess

  // ── Estado local UI ────────────────────────────────────────────────────────
  const [filterStatus, setFilterStatus] = useState<'all' | TicketStatus>('all')
  const [search, setSearch]             = useState('')
  const [drawerTicket, setDrawerTicket] = useState<Ticket | null>(null)
  const [newTicketOpen, setNewTicketOpen] = useState(false)
  const [resolveOpen, setResolveOpen]   = useState<string | null>(null)
  const [resolveNotes, setResolveNotes] = useState('')

  // New ticket form
  const [ntClient, setNtClient]     = useState('')
  const [ntPriority, setNtPriority] = useState<string>('MEDIUM')
  const [ntCat, setNtCat]           = useState<string>(isFinanceOnly ? 'PAYMENT_FAILED' : 'BUG')
  const [ntDesc, setNtDesc]         = useState('')
  const [ntNotes, setNtNotes]       = useState('')

  // ── Dados reais do backend ─────────────────────────────────────────────────
  const statusFilter = filterStatus !== 'all' ? filterStatus : undefined
  const { data: ticketsPage, isLoading: ticketsLoading } = useTickets({ status: statusFilter })
  const tickets = ticketsPage?.content ?? []

  const { data: clients = [] } = useClients()

  const { data: auditLog = [] } = useQuery({
    queryKey: ['audit', 'support'],
    queryFn: () => auditApi.list({ limit: 50 }),
    staleTime: 30_000,
    refetchInterval: 30_000,
  })

  // Mutations
  const createTicketMut  = useCreateTicket()
  const resolveTicketMut = useResolveTicket()
  const closeTicketMut   = useCloseTicket()

  // ── Filtragem local (busca textual) ────────────────────────────────────────
  // O backend já filtra por role (TECHNICAL/FINANCIAL).
  // Aqui só aplicamos a pesquisa textual local.
  const visibleTickets = tickets.filter((tk) => {
    const q = search.toLowerCase()
    if (!q) return true
    const clientName = clients.find((c) => c.id === tk.clientTenantId)?.name ?? tk.clientName ?? ''
    return (
      tk.id.toLowerCase().includes(q) ||
      tk.title.toLowerCase().includes(q) ||
      tk.description.toLowerCase().includes(q) ||
      clientName.toLowerCase().includes(q)
    )
  })

  // ── Audit filtrado por role ────────────────────────────────────────────────
  const visibleAudit = auditLog.filter((entry) => {
    if (isFullAccess) return true
    if (isFinanceOnly) return FINANCE_AUDIT_TYPES.includes(entry.type)
    return SUPPORT_AUDIT_TYPES.includes(entry.type)
  })

  // ── KPIs ──────────────────────────────────────────────────────────────────
  const kpis = [
    { icon: '🔴', n: tickets.filter((t) => t.status === 'OPEN').length,        label: t('Ouverts', 'Open'),         color: 'text-red-500' },
    { icon: '🟡', n: tickets.filter((t) => t.status === 'IN_PROGRESS').length, label: t('En cours', 'In progress'), color: 'text-amber-500' },
    { icon: '🟢', n: tickets.filter((t) => t.status === 'RESOLVED').length,    label: t('Résolus', 'Resolved'),     color: 'text-emerald-600' },
    { icon: '🚨', n: tickets.filter((t) => t.priority === 'HIGH' || t.priority === 'CRITICAL').length,
      label: t('Haute priorité', 'High priority'), color: 'text-ac' },
  ]

  // ── Actions ───────────────────────────────────────────────────────────────
  const handleResolve = () => {
    if (!resolveOpen || !resolveNotes.trim()) {
      toast(t('Notes de résolution obligatoires.', 'Resolution notes required.'), 'err')
      return
    }
    resolveTicketMut.mutate(
      { id: resolveOpen, data: { resolutionNotes: resolveNotes } },
      {
        onSuccess: () => {
          setResolveOpen(null)
          setResolveNotes('')
          setDrawerTicket(null)
        },
      }
    )
  }

  const handleCreate = () => {
    if (!ntClient || !ntDesc.trim()) {
      toast(t('Client et description obligatoires.', 'Client and description required.'), 'err')
      return
    }
    const isFinCat = ntCat === 'PAYMENT_FAILED' || ntCat === 'BILLING' || ntCat === 'INVOICE'
    createTicketMut.mutate(
      {
        type:           isFinCat ? 'FINANCIAL' : 'TECHNICAL',
        category:       ntCat as TicketCategory,
        priority:       ntPriority as TicketPriority,
        title:          `[${ntCat}] ${clients.find((c) => c.id === ntClient)?.name ?? ntClient}`,
        description:    ntDesc,
        clientTenantId: ntClient,
        clientName:     clients.find((c) => c.id === ntClient)?.name ?? ntClient,
      },
      {
        onSuccess: () => {
          setNewTicketOpen(false)
          setNtClient(''); setNtDesc(''); setNtNotes('')
        },
      }
    )
  }

  const availableCats = Object.entries(CAT_LABELS).filter(([k]) => {
    if (isFullAccess) return true
    if (isFinanceOnly) return k === 'PAYMENT_FAILED' || k === 'BILLING' || k === 'INVOICE'
    return k !== 'PAYMENT_FAILED' && k !== 'BILLING' && k !== 'INVOICE'
  })

  const tabTitle = isFinanceOnly
    ? t('Audit Financier & Tickets', 'Financial Audit & Tickets')
    : t('Support Technique & Audit', 'Technical Support & Audit')

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <>
      {/* Header */}
      <div className="flex items-start justify-between mb-7 flex-wrap gap-3">
        <div>
          <h2 className="font-display text-xl text-ink">{tabTitle}</h2>
          <p className="font-body text-[13px] text-muted mt-1">
            {isFinanceOnly
              ? t('Tickets financiers + journal d\'audit complet', 'Financial tickets + full audit log')
              : t('Tickets techniques — chaque intervention est tracée', 'Technical tickets — every action is logged')}
          </p>
        </div>
        {(canSeeTechTickets || canSeeFinOnly) && (
          <button
            onClick={() => setNewTicketOpen(true)}
            className="bg-ac text-white font-display text-[10px] tracking-[2px] uppercase px-5 py-3 border-0 cursor-pointer hover:bg-ac-2 transition-colors"
          >
            + {t('NOUVEAU TICKET', 'NEW TICKET')}
          </button>
        )}
      </div>

      {/* Role context banner */}
      {isFinanceOnly && (
        <div className="flex items-center gap-3 px-4 py-3 bg-teal-bg border border-teal/20 mb-6 font-body text-[12px] text-emerald-700">
          <span className="text-lg">💰</span>
          <span>{t('Vue Finance — tickets financiers + audit système complet', 'Finance view — financial tickets + full audit log')}</span>
        </div>
      )}
      {isSupportOnly && (
        <div className="flex items-center gap-3 px-4 py-3 bg-info-bg border border-info/20 mb-6 font-body text-[12px] text-info">
          <span className="text-lg">🔧</span>
          <span>{t('Vue Support technique — bugs, accès, synchronisation', 'Technical support view — bugs, access, sync')}</span>
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-7">
        {kpis.map((k, i) => (
          <div key={i} className="bg-white border border-black/10 px-4 py-4">
            <div className="text-lg mb-1.5">{k.icon}</div>
            <div className={`font-display text-[28px] leading-none ${k.color}`}>{k.n}</div>
            <div className="font-body text-[11px] uppercase tracking-[1px] text-muted mt-1">{k.label}</div>
          </div>
        ))}
      </div>

      {/* Tickets section header */}
      <div className="font-display text-[13px] tracking-[2px] uppercase text-muted mb-3.5 flex items-center gap-3">
        <span>
          {isFinanceOnly
            ? t('Tickets financiers', 'Financial tickets')
            : t('Tickets techniques', 'Technical tickets')}
        </span>
        <span className="flex-1 h-px bg-black/10 block" />
        <span className="bg-bg border border-black/10 font-body text-[10px] px-2.5 py-0.5 rounded-full text-muted">
          {visibleTickets.length} {t('tickets', 'tickets')}
        </span>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        {(['all', 'OPEN', 'IN_PROGRESS', 'RESOLVED'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilterStatus(f as typeof filterStatus)}
            className={cn(
              'font-body text-[12px] px-3.5 py-1.5 border transition-all',
              filterStatus === f
                ? 'bg-ink text-white border-ink'
                : 'bg-white text-muted border-black/10 hover:border-ink',
            )}
          >
            {f === 'all' ? t('Tous', 'All') : f === 'OPEN' ? t('Ouverts', 'Open') : f === 'IN_PROGRESS' ? t('En cours', 'In progress') : t('Résolus', 'Resolved')}
          </button>
        ))}
        <input
          className="ml-auto font-body text-[13px] px-3.5 py-2 border border-black/10 bg-white outline-none focus:border-ac min-w-[220px]"
          placeholder={t('Rechercher un ticket...', 'Search tickets...')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Ticket cards */}
      <div className="mb-10">
        {ticketsLoading && (
          <div className="py-10 text-center font-body text-[13px] text-muted">
            {t('Chargement...', 'Loading...')}
          </div>
        )}
        {!ticketsLoading && visibleTickets.length === 0 && (
          <div className="py-10 text-center font-body text-[13px] text-muted">
            {t('Aucun ticket trouvé.', 'No tickets found.')}
          </div>
        )}
        {visibleTickets.map((tk) => {
          const clientName = clients.find((c) => c.id === tk.clientTenantId)?.name ?? tk.clientName ?? tk.clientTenantId
          return (
            <div
              key={tk.id}
              onClick={() => setDrawerTicket(tk)}
              className={cn(
                'bg-white border border-l-4 px-6 py-5 mb-2.5 cursor-pointer hover:shadow-card transition-shadow',
                tk.status === 'OPEN'        && 'border-l-red-500',
                tk.status === 'IN_PROGRESS' && 'border-l-warn',
                tk.status === 'RESOLVED'    && 'border-l-success',
                tk.status === 'CLOSED'      && 'border-l-gray-300',
              )}
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-mono text-[11px] text-ac">{tk.id.toString().substring(0, 8)}…</span>
                    <span className="font-display text-[9px] tracking-[1.5px] uppercase bg-black/4 text-muted px-2 py-0.5 rounded-full">
                      {tk.category}
                    </span>
                    <span className="font-display text-[9px] tracking-[1.5px] uppercase bg-black/4 text-muted px-2 py-0.5 rounded-full">
                      {tk.source}
                    </span>
                    {tk.type === 'FINANCIAL' && (
                      <span className="font-display text-[9px] tracking-[1.5px] uppercase bg-teal-bg text-emerald-700 px-2 py-0.5 rounded-full">
                        💰 FINANCE
                      </span>
                    )}
                  </div>
                  <div className="font-body text-[13px] font-medium text-ink mb-1">{tk.title}</div>
                  <div className="font-body text-[12px] text-muted">
                    {clientName} · {new Date(tk.createdAt).toLocaleDateString('fr-FR')}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                  <span className="font-display text-[9px] tracking-[1.5px] uppercase bg-black/4 text-muted px-3 py-1">
                    {STATUS_LABEL[tk.status]
                      ? t(STATUS_LABEL[tk.status].fr, STATUS_LABEL[tk.status].en)
                      : tk.status}
                  </span>
                  <span className="font-body text-[11px] text-muted">{tk.priority}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Audit log */}
      <div>
        <div className="font-display text-[13px] tracking-[2px] uppercase text-muted mb-3.5 flex items-center gap-3">
          <span>
            {isFinanceOnly
              ? t('Journal d\'audit complet', 'Full audit log')
              : t('Journal d\'audit technique', 'Technical audit log')}
          </span>
          <span className="flex-1 h-px bg-black/10 block" />
        </div>
        <div className="data-table">
          <div className="data-table-head hidden md:grid grid-cols-[150px_1fr_160px_90px] font-display text-[10px] tracking-[1.5px] uppercase text-muted">
            <div>{t('Horodatage', 'Timestamp')}</div>
            <div>Action</div>
            <div>{t('Opérateur', 'Operator')}</div>
            <div>Type</div>
          </div>
          {visibleAudit.slice(0, 30).map((entry) => (
            <div key={entry.id} className="data-table-row grid-cols-1 md:grid-cols-[150px_1fr_160px_90px]">
              <div className="font-mono text-[11px] text-muted">
                {new Date(entry.timestamp).toLocaleString('fr-FR')}
              </div>
              <div className="font-body text-[13px] text-ink">{entry.action}</div>
              <div className="font-body text-[11px] text-muted">{entry.user}</div>
              <div>
                <span className={cn(
                  'inline-block px-2 py-0.5 rounded-full text-[10px] font-body font-medium',
                  AUDIT_BADGE[entry.type] ?? 'bg-black/5 text-muted',
                )}>
                  {entry.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal novo ticket */}
      <Modal
        open={newTicketOpen}
        onClose={() => setNewTicketOpen(false)}
        title={t('Nouveau ticket', 'New ticket')}
        subtitle={isFinanceOnly
          ? t('Ticket financier — paiement ou facturation.', 'Financial ticket — payment or billing.')
          : t('Créez un ticket pour documenter et résoudre un problème client.', 'Create a ticket to document and resolve a client issue.')}
        size="lg"
      >
        <div className="grid grid-cols-2 gap-3.5 mb-4 max-sm:grid-cols-1">
          <FieldGroup>
            <Select
              label={t('Client concerné', 'Client')}
              value={ntClient}
              onChange={(e) => setNtClient(e.target.value)}
            >
              <option value="">— {t('Sélectionner', 'Select')} —</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>{c.name} ({c.product})</option>
              ))}
            </Select>
          </FieldGroup>
          <FieldGroup>
            <Select label={t('Priorité', 'Priority')} value={ntPriority} onChange={(e) => setNtPriority(e.target.value)}>
              <option value="LOW">🟢 {t('Basse', 'Low')}</option>
              <option value="MEDIUM">🟡 {t('Moyenne', 'Medium')}</option>
              <option value="HIGH">🔴 {t('Haute', 'High')}</option>
              <option value="CRITICAL">🚨 {t('Critique', 'Critical')}</option>
            </Select>
          </FieldGroup>
        </div>
        <FieldGroup>
          <Select label={t('Catégorie', 'Category')} value={ntCat} onChange={(e) => setNtCat(e.target.value)}>
            {availableCats.map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </Select>
        </FieldGroup>
        <FieldGroup>
          <Textarea
            label={t('Description du problème', 'Problem description')}
            required
            value={ntDesc}
            onChange={(e) => setNtDesc(e.target.value)}
            placeholder={t('Décrivez précisément le problème...', 'Describe the problem precisely...')}
            className="min-h-[80px]"
          />
        </FieldGroup>
        <FieldGroup>
          <Textarea
            label={t('Notes internes', 'Internal notes')}
            value={ntNotes}
            onChange={(e) => setNtNotes(e.target.value)}
            placeholder={t('Notes privées...', 'Private notes...')}
            className="min-h-[60px]"
          />
        </FieldGroup>
        <div className="flex gap-2.5 mt-6">
          <button
            onClick={() => setNewTicketOpen(false)}
            className="flex-1 bg-transparent text-ink border-2 border-ink font-display text-[10px] tracking-[2px] uppercase py-3 cursor-pointer hover:bg-ink hover:text-white transition-all"
          >
            {t('ANNULER', 'CANCEL')}
          </button>
          <button
            onClick={handleCreate}
            disabled={createTicketMut.isPending}
            className="flex-1 bg-ac text-white border-0 font-display text-[10px] tracking-[2px] uppercase py-3 cursor-pointer hover:bg-ac-2 transition-colors disabled:opacity-50"
          >
            {createTicketMut.isPending ? t('CRÉATION...', 'CREATING...') : t('CRÉER & INTERVENIR', 'CREATE & INTERVENE')}
          </button>
        </div>
      </Modal>

      {/* Modal resolver ticket */}
      <Modal
        open={!!resolveOpen}
        onClose={() => { setResolveOpen(null); setResolveNotes('') }}
        title={t('Résoudre le ticket', 'Resolve ticket')}
        subtitle={t('Décrivez la résolution appliquée.', 'Describe the resolution applied.')}
        size="md"
      >
        <FieldGroup>
          <Textarea
            label={t('Notes de résolution', 'Resolution notes')}
            required
            value={resolveNotes}
            onChange={(e) => setResolveNotes(e.target.value)}
            placeholder={t('Décrire ce qui a été fait...', 'Describe what was done...')}
            className="min-h-[100px]"
          />
        </FieldGroup>
        <div className="flex gap-2.5 mt-6">
          <button
            onClick={() => { setResolveOpen(null); setResolveNotes('') }}
            className="flex-1 bg-transparent text-ink border-2 border-ink font-display text-[10px] tracking-[2px] uppercase py-3 cursor-pointer hover:bg-ink hover:text-white transition-all"
          >
            {t('ANNULER', 'CANCEL')}
          </button>
          <button
            onClick={handleResolve}
            disabled={resolveTicketMut.isPending}
            className="flex-1 bg-ac text-white border-0 font-display text-[10px] tracking-[2px] uppercase py-3 cursor-pointer hover:bg-ac-2 transition-colors disabled:opacity-50"
          >
            {resolveTicketMut.isPending ? t('RÉSOLUTION...', 'RESOLVING...') : '✅ ' + t('MARQUER RÉSOLU', 'MARK RESOLVED')}
          </button>
        </div>
      </Modal>

      {/* Drawer ticket */}
      <Drawer open={!!drawerTicket} onClose={() => setDrawerTicket(null)}>
        {drawerTicket && (
          <TicketDrawerContent
            ticket={drawerTicket}
            clients={clients}
            canFinance={canSeeFinOnly}
            onResolve={(id) => { setResolveOpen(id); setDrawerTicket(null) }}
            onClose={(id) => closeTicketMut.mutate(id, { onSuccess: () => setDrawerTicket(null) })}
          />
        )}
      </Drawer>
    </>
  )
}

// ── Drawer content ────────────────────────────────────────────────────────────
interface DrawerProps {
  ticket: Ticket
  clients: Array<{ id: string; name: string; product: string; [key: string]: unknown }>
  canFinance: boolean
  onResolve: (id: string) => void
  onClose: (id: string) => void
}

function TicketDrawerContent({ ticket: tk, clients, canFinance, onResolve, onClose }: DrawerProps) {
  const { t } = useLang()
  const client = clients.find((c) => c.id === tk.clientTenantId)

  const sColor: Partial<Record<TicketStatus, string>> = {
    OPEN:        'text-red-500 bg-red-500/10',
    IN_PROGRESS: 'text-amber-600 bg-amber-500/10',
    RESOLVED:    'text-emerald-600 bg-teal-bg',
    CLOSED:      'text-gray-500 bg-gray-100',
  }

  return (
    <>
      <div className="font-display text-[11px] tracking-[2px] text-ac mb-1.5 flex items-center gap-2">
        <span className="font-mono">{tk.id.toString().substring(0, 8)}…</span>
        {tk.type === 'FINANCIAL' && (
          <span className="font-display text-[9px] tracking-[1.5px] uppercase bg-teal-bg text-emerald-700 px-2 py-0.5 rounded-full">
            💰 FINANCE
          </span>
        )}
        {tk.source !== 'MANUAL' && (
          <span className="font-display text-[9px] tracking-[1.5px] uppercase bg-info-bg text-info px-2 py-0.5 rounded-full">
            {tk.source}
          </span>
        )}
      </div>
      <h2 className="font-display text-xl text-ink leading-snug mb-4">{tk.title}</h2>
      <p className="font-body text-[13px] text-muted mb-5">{tk.description}</p>

      {/* Badges */}
      <div className="flex gap-2 flex-wrap mb-6">
        <span className={cn('font-display text-[9px] tracking-[1.5px] uppercase px-3 py-1', sColor[tk.status] ?? 'bg-black/5 text-muted')}>
          {STATUS_LABEL[tk.status] ? t(STATUS_LABEL[tk.status].fr, STATUS_LABEL[tk.status].en) : tk.status}
        </span>
        <span className="font-body text-[11px] bg-bg border border-black/10 px-3 py-1 text-muted uppercase">
          {tk.category}
        </span>
        <span className="font-body text-[11px] bg-bg border border-black/10 px-3 py-1 text-muted uppercase">
          {tk.priority}
        </span>
      </div>

      {/* Client block */}
      {client && (
        <div className="bg-dark p-5 mb-6">
          <div className="font-display text-[10px] tracking-[2px] text-white/30 mb-2">CLIENT</div>
          <div className="font-display text-lg text-white mb-3">{client.name}</div>
          <div className="grid grid-cols-2 gap-1.5 text-[11px] text-white/50">
            <div>📦 {String(client.product)}</div>
            <div>📧 {String(client.adminEmail ?? '')}</div>
          </div>
        </div>
      )}
      {!client && tk.clientName && (
        <div className="bg-dark p-5 mb-6">
          <div className="font-display text-[10px] tracking-[2px] text-white/30 mb-2">CLIENT</div>
          <div className="font-display text-lg text-white">{tk.clientName}</div>
        </div>
      )}

      {/* Resolution notes se já resolvido */}
      {tk.status === 'RESOLVED' && tk.resolutionNotes && (
        <div className="bg-emerald-50 border-l-4 border-emerald-500 px-4 py-3 mb-6">
          <div className="font-display text-[10px] tracking-[1.5px] uppercase text-emerald-700 mb-1">
            {t('Résolution', 'Resolution')}
          </div>
          <div className="font-body text-[13px] text-emerald-800">{tk.resolutionNotes}</div>
          <div className="font-body text-[11px] text-emerald-600 mt-1">
            {t('Par', 'By')} {tk.resolvedByEmail} · {tk.resolvedAt ? new Date(tk.resolvedAt).toLocaleString('fr-FR') : ''}
          </div>
        </div>
      )}

      {/* Action buttons */}
      {tk.status !== 'RESOLVED' && tk.status !== 'CLOSED' && (
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => onResolve(tk.id.toString())}
            className="flex-1 py-2.5 bg-ac text-white border-0 font-display text-[10px] tracking-[1.5px] uppercase cursor-pointer hover:opacity-85 transition-opacity"
          >
            ✅ {t('RÉSOUDRE', 'RESOLVE')}
          </button>
          <button
            onClick={() => onClose(tk.id.toString())}
            className="py-2.5 px-4 border border-black/10 bg-white font-display text-[10px] tracking-[1.5px] uppercase cursor-pointer hover:bg-gray-50"
          >
            {t('FERMER', 'CLOSE')}
          </button>
        </div>
      )}

      {tk.status === 'RESOLVED' && (
        <div className="mb-6">
          <button
            onClick={() => onClose(tk.id.toString())}
            className="w-full py-2.5 border border-black/10 bg-white font-display text-[10px] tracking-[1.5px] uppercase cursor-pointer hover:bg-gray-50"
          >
            {t('FERMER LE TICKET', 'CLOSE TICKET')}
          </button>
        </div>
      )}

      {/* External ref */}
      {tk.externalRef && (
        <div className="font-body text-[11px] text-muted mt-4">
          Ref externe: <span className="font-mono">{tk.externalRef}</span>
        </div>
      )}
    </>
  )
}

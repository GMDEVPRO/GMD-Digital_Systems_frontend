import { useState } from 'react'
import { useLang } from '@/context/LangContext'
import { useAuthStore } from '@/store/authStore'
import { useToastStore } from '@/store/toastStore'
import { Modal } from '@/components/ui/Modal'
import { Input, Select, FieldGroup } from '@/components/ui/Form'
import { MOCK_TEAM } from '@/api/mock'
import type { TeamMember, UserRole } from '@/types'
import { initials, cn } from '@/utils/helpers'

const ROLE_COLORS: Record<UserRole, string> = {
  GMD_GOUVER:      'bg-purple-100 text-purple-700',
  GMD_SUPER_ADMIN: 'bg-ac/10 text-ac',
  GMD_SUPPORT:     'bg-info-bg text-info',
  GMD_FINANCE:     'bg-teal-bg text-emerald-700',
  GMD_DEV:         'bg-warn-bg text-amber-700',
}

export function TeamTab() {
  const { t } = useLang()
  const { canManageTeam } = useAuthStore()
  const toast = useToastStore((s) => s.push)

  const [team, setTeam] = useState<TeamMember[]>(MOCK_TEAM)
  const [modalOpen, setModalOpen] = useState(false)
  const [editIdx, setEditIdx] = useState<number | null>(null)

  // form fields
  const [fn, setFn]     = useState('')
  const [ln, setLn]     = useState('')
  const [pos, setPos]   = useState('')
  const [role, setRole] = useState<UserRole>('GMD_SUPPORT')
  const [loc, setLoc]   = useState('')
  const [date, setDate] = useState('')

  const openAdd = () => {
    setEditIdx(null)
    setFn(''); setLn(''); setPos(''); setRole('GMD_SUPPORT'); setLoc(''); setDate('')
    setModalOpen(true)
  }

  const openEdit = (idx: number) => {
    const m = team[idx]
    setEditIdx(idx)
    setFn(m.firstName); setLn(m.lastName); setPos(m.position)
    setRole(m.role); setLoc(m.location); setDate(m.joinDate)
    setModalOpen(true)
  }

  const save = () => {
    const member: TeamMember = {
      id: editIdx !== null ? team[editIdx].id : String(Date.now()),
      firstName: fn || 'Nouveau',
      lastName:  ln || 'Membre',
      position:  pos || '—',
      role,
      location:  loc || '—',
      joinDate:  date || new Date().toISOString().slice(0, 10),
    }
    if (editIdx !== null) {
      setTeam((prev) => prev.map((m, i) => i === editIdx ? member : m))
      toast(t('Membre modifié ✓', 'Member updated ✓'), 'ok')
    } else {
      setTeam((prev) => [...prev, member])
      toast(t('Membre ajouté ✓', 'Member added ✓'), 'ok')
    }
    setModalOpen(false)
  }

  const remove = (idx: number) => {
    if (!window.confirm(t('Supprimer ce membre ?', 'Delete this member?'))) return
    setTeam((prev) => prev.filter((_, i) => i !== idx))
    toast(t('Membre supprimé', 'Member removed'))
  }

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h2 className="font-display text-xl text-ink">{t('Équipe GMD', 'GMD Team')}</h2>
          <p className="font-body text-[13px] text-muted mt-1">
            {t('Cadastre interne —', 'Internal directory —')} {team.length} {t('membres', 'members')}
          </p>
        </div>
        {canManageTeam() && (
          <button
            onClick={openAdd}
            className="bg-ac text-white font-display text-[10px] tracking-[2px] uppercase px-5 py-3 border-0 cursor-pointer hover:bg-ac-2 transition-colors"
          >
            + {t('AJOUTER UN MEMBRE', 'ADD MEMBER')}
          </button>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {team.map((m, idx) => (
          <div key={m.id} className="bg-white border border-black/10 p-7 relative">
            {/* Edit / Delete — only for GOUVER and SUPER_ADMIN */}
            {canManageTeam() && (
              <div className="absolute top-3 right-3 flex gap-1.5">
                <button
                  onClick={() => openEdit(idx)}
                  className="font-body text-[10px] text-muted border border-black/10 px-2 py-1 hover:border-ac hover:text-ac transition-all"
                >
                  ✏︎
                </button>
                <button
                  onClick={() => remove(idx)}
                  className="font-body text-[10px] text-muted border border-black/10 px-2 py-1 hover:border-danger hover:text-danger transition-all"
                >
                  ✕
                </button>
              </div>
            )}

            {/* Avatar + name */}
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-12 h-12 bg-dark flex items-center justify-center font-display text-[14px] text-white flex-shrink-0">
                {initials(m.firstName, m.lastName)}
              </div>
              <div>
                <div className="font-body text-[14px] font-medium text-ink">
                  {m.firstName} {m.lastName}
                </div>
                <div className="font-body text-[11px] text-muted mt-0.5">{m.position}</div>
              </div>
            </div>

            {/* Details */}
            <div className="border-t border-black/10 pt-3.5 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className={cn('font-mono text-[10px] px-2 py-0.5 rounded-full', ROLE_COLORS[m.role])}>
                  {m.role}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-[11px] text-muted">📍 {m.location}</span>
                <span className="font-mono text-[10px] text-muted">{m.joinDate}</span>
              </div>
              {m.email && (
                <div className="font-body text-[11px] text-muted truncate">✉ {m.email}</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editIdx !== null ? t('Modifier le membre', 'Edit member') : t('Ajouter un membre', 'Add member')}
      >
        <div className="grid grid-cols-2 gap-3.5 mb-4 max-sm:grid-cols-1">
          <FieldGroup>
            <Input label={t('Prénom', 'First name')} value={fn} onChange={(e) => setFn(e.target.value)} placeholder="Aminata" />
          </FieldGroup>
          <FieldGroup>
            <Input label={t('Nom', 'Last name')} value={ln} onChange={(e) => setLn(e.target.value)} placeholder="Diallo" />
          </FieldGroup>
        </div>
        <FieldGroup>
          <Input label={t('Poste', 'Position')} value={pos} onChange={(e) => setPos(e.target.value)} placeholder="Lead Developer" />
        </FieldGroup>
        <FieldGroup>
          <Select label={t('Rôle système', 'System role')} value={role} onChange={(e) => setRole(e.target.value as UserRole)}>
            <option value="GMD_GOUVER">GMD_GOUVER — Gouvernance</option>
            <option value="GMD_SUPER_ADMIN">GMD_SUPER_ADMIN</option>
            <option value="GMD_SUPPORT">GMD_SUPPORT</option>
            <option value="GMD_FINANCE">GMD_FINANCE</option>
            <option value="GMD_DEV">GMD_DEV</option>
          </Select>
        </FieldGroup>
        <div className="grid grid-cols-2 gap-3.5 max-sm:grid-cols-1">
          <FieldGroup>
            <Input label={t('Localisation', 'Location')} value={loc} onChange={(e) => setLoc(e.target.value)} placeholder="Kigali, Rwanda" />
          </FieldGroup>
          <FieldGroup>
            <Input label={t("Date d'entrée", 'Start date')} type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </FieldGroup>
        </div>
        <div className="flex gap-2.5 mt-6">
          <button
            onClick={() => setModalOpen(false)}
            className="flex-1 bg-transparent text-ink border-2 border-ink font-display text-[10px] tracking-[2px] uppercase py-3 cursor-pointer hover:bg-ink hover:text-white transition-all"
          >
            {t('ANNULER', 'CANCEL')}
          </button>
          <button
            onClick={save}
            className="flex-1 bg-ac text-white border-0 font-display text-[10px] tracking-[2px] uppercase py-3 cursor-pointer hover:bg-ac-2 transition-colors"
          >
            {t('ENREGISTRER', 'SAVE')}
          </button>
        </div>
      </Modal>
    </>
  )
}

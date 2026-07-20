import { api } from './client'
import type {
  Commission, AuditEntry, DashboardKpis,
  TeamMember, CreateTeamMemberDto,
} from '@/types'

// ── Commissions ───────────────────────────────────────────────────────────────
export interface CommissionSummary {
  total: number; edukira: number; staffone: number
  rate: number; ytd: number; currency: string
  pendingCount: number; confirmedCount: number
}

export const commissionsApi = {
  list: (month?: string) =>
    api.get<Commission[]>('/v1/commissions', { params: { month } }).then((r) => r.data),

  summary: () =>
    api.get<CommissionSummary>('/v1/commissions/summary').then((r) => r.data),

  /** GMD_FINANCE confirma comissão calculada */
  confirm: (id: string) =>
    api.put<Commission>(`/v1/commissions/${id}/confirm`).then((r) => r.data),

  /** GMD_FINANCE marca como paga */
  markPaid: (id: string) =>
    api.put<Commission>(`/v1/commissions/${id}/paid`).then((r) => r.data),
}

// ── Audit Log ─────────────────────────────────────────────────────────────────
export const auditApi = {
  list: (params?: { limit?: number; type?: string; page?: number }) =>
    api.get<AuditEntry[]>('/v1/audit', { params: { limit: 50, ...params } }).then((r) => r.data),
}

// ── Team ──────────────────────────────────────────────────────────────────────
export const teamApi = {
  list: () =>
    api.get<TeamMember[]>('/v1/team').then((r) => r.data),

  create: (data: CreateTeamMemberDto) =>
    api.post<TeamMember>('/v1/team', data).then((r) => r.data),

  update: (id: string, data: Partial<CreateTeamMemberDto>) =>
    api.patch<TeamMember>(`/v1/team/${id}`, data).then((r) => r.data),

  remove: (id: string) =>
    api.delete(`/v1/team/${id}`).then((r) => r.data),
}

// ── Dashboard KPIs ────────────────────────────────────────────────────────────
export const dashboardApi = {
  kpis: () =>
    api.get<DashboardKpis>('/v1/dashboard/kpis').then((r) => r.data),
}

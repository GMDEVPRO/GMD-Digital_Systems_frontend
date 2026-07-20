// ─────────────────────────────────────────────
// AUTH
// ─────────────────────────────────────────────
export type UserRole =
  | 'GMD_GOUVER'       // Gouvernance — acesso total + gestão de equipa
  | 'GMD_SUPER_ADMIN'
  | 'GMD_SUPPORT'
  | 'GMD_FINANCE'      // Finanças completo — comissões + cobranças + tickets financeiros
  | 'GMD_DEV'

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  position?: string
  location?: string
  joinDate?: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
  user: User
}

// ─────────────────────────────────────────────
// CLIENTS
// ─────────────────────────────────────────────
export type ClientStatus = 'ok' | 'trial' | 'suspended'
export type ProductType = 'EDUKIRA' | 'STAFFONE'

export interface Client {
  id: string
  slug: string
  name: string
  product: ProductType
  plan: string
  status: ClientStatus
  country: string
  mrr: string
  adminEmail: string
  lastSync: string
  uptime: string
  version: string
  dbSize: string
  pendingFees?: string
  pendingPayroll?: string
  techIssues: string[]
  financeIssues: string[]
}

// ─────────────────────────────────────────────
// TICKETS
// ─────────────────────────────────────────────
export type TicketStatus   = 'open' | 'in_progress' | 'resolved'
export type TicketPriority = 'low' | 'medium' | 'high' | 'critical'
export type TicketCategory =
  | 'bug' | 'data' | 'access' | 'sync' | 'config' | 'other'
  | 'payment' | 'billing'

export interface Ticket {
  id: string
  clientId: string
  priority: TicketPriority
  category: TicketCategory
  status: TicketStatus
  description: string
  notes: string
  operator: string
  createdAt: string
  resolvedAt: string | null
  actions: string[]
  log: string[]
  finOnly: boolean
}

export interface CreateTicketDto {
  clientId: string
  priority: TicketPriority
  category: TicketCategory
  description: string
  notes?: string
}

// ─────────────────────────────────────────────
// COMMISSIONS
// ─────────────────────────────────────────────
export type CommissionStatus = 'confirmed' | 'pending'

export interface Commission {
  id: string
  clientId: string
  clientName: string
  product: ProductType
  amount: number
  commission: number
  currency: string
  status: CommissionStatus
  date: string
}

export interface CommissionSummary {
  total: number
  edukira: number
  staffone: number
  currency: string
  period: string
  averageRate: number
  ytd: number
}

// ─────────────────────────────────────────────
// AUDIT LOG
// ─────────────────────────────────────────────
export type AuditType = 'SUPPORT' | 'AUTO' | 'AUDIT' | 'WARN' | 'TICKET' | 'RESOLVED'

export interface AuditEntry {
  id: string
  timestamp: string
  action: string
  operator: string
  type: AuditType
}

// ─────────────────────────────────────────────
// TEAM
// ─────────────────────────────────────────────
export interface TeamMember {
  id: string
  firstName: string
  lastName: string
  position: string
  role: UserRole
  location: string
  joinDate: string
  email?: string
}

export interface CreateTeamMemberDto {
  firstName: string
  lastName: string
  position: string
  role: UserRole
  location: string
  joinDate: string
}

// ─────────────────────────────────────────────
// DASHBOARD KPIs
// ─────────────────────────────────────────────
export interface DashboardKpis {
  edukiraClients: number
  staffoneClients: number
  totalClients: number
  commissionsMonth: number
  commissionsCurrency: string
  newClientsMonth: number
  edukiraUptime: number
  staffoneUptime: number
}

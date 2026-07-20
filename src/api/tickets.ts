import { api } from './client'
import type { Ticket, CreateTicketDto, ResolveTicketDto, Page } from '@/types'

/**
 * Ticket API — conectado ao backend ticket-service real.
 * RBAC aplicado no backend — lista já vem filtrada pelo role.
 */
export const ticketsApi = {
  list: (params?: { status?: string; page?: number; size?: number }) =>
    api.get<Page<Ticket>>('/v1/tickets', { params: { size: 20, ...params } }).then((r) => r.data),

  get: (id: string) =>
    api.get<Ticket>(`/v1/tickets/${id}`).then((r) => r.data),

  create: (data: CreateTicketDto) =>
    api.post<Ticket>('/v1/tickets', data).then((r) => r.data),

  assign: (id: string, assignedToId: string, assignedToEmail: string) =>
    api.put<Ticket>(`/v1/tickets/${id}/assign`, { assignedToId, assignedToEmail }).then((r) => r.data),

  resolve: (id: string, data: ResolveTicketDto) =>
    api.put<Ticket>(`/v1/tickets/${id}/resolve`, data).then((r) => r.data),

  close: (id: string) =>
    api.put<Ticket>(`/v1/tickets/${id}/close`).then((r) => r.data),

  openCounts: () =>
    api.get<Record<string, number>>('/v1/tickets/counts/open').then((r) => r.data),
}

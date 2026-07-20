import { api } from './client'
import type { Client, ProductType } from '@/types'

/**
 * Clients API — conectado ao professional-service real.
 *
 * Nota: requestAccess faz POST /v1/clients/{id}/access que:
 *   1. Cria registo de auditoria no audit-service (action=CLIENT_ACCESS)
 *   2. Retorna URL de acesso temporário ao dashboard do cliente
 *   3. Envia notificação ao GMD_GOUVER se configurado
 */
export const clientsApi = {
  list: (product?: ProductType) =>
    api
      .get<Client[]>('/v1/clients', { params: product ? { product } : {} })
      .then((r) => r.data),

  get: (id: string) =>
    api.get<Client>(`/v1/clients/${id}`).then((r) => r.data),

  suspend: (id: string) =>
    api.post(`/v1/clients/${id}/suspend`).then((r) => r.data),

  reactivate: (id: string) =>
    api.post(`/v1/clients/${id}/reactivate`).then((r) => r.data),

  /**
   * Acesso auditado ao dashboard do cliente.
   * Regista: userId, role, clientId, reason, timestamp no audit-service.
   * Retorna: accessToken temporário (30min TTL) para login no dashboard.
   */
  requestAccess: (id: string, reason: string) =>
    api
      .post<{ accessUrl: string; expiresAt: string }>(`/v1/clients/${id}/access`, { reason })
      .then((r) => r.data),
}

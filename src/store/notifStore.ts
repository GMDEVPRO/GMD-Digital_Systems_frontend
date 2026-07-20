import { create } from 'zustand'
import type { Notification } from '@/types'

/**
 * Notification store — SEM dados mock.
 *
 * ANTES: notifications: MOCK_NOTIFICATIONS (hardcoded)
 * AGORA: notifications começa vazio; dados chegam via:
 *   1. WebSocket (useWebSocket hook) — notificações em tempo real
 *   2. useTicketBadge hook — polling dos counts ao iniciar
 *
 * O push() é chamado pelo useWebSocket quando chega um evento
 * de novo ticket ou comissão.
 */
interface NotifState {
  notifications: Notification[]
  unreadCount:   () => number
  markRead:      (id: string) => void
  markAllRead:   () => void
  push:          (notif: Omit<Notification, 'id' | 'read'>) => void
  clear:         () => void
}

export const useNotifStore = create<NotifState>((set, get) => ({
  // Começa vazio — dados reais chegam via WebSocket
  notifications: [],

  unreadCount: () => get().notifications.filter((n) => !n.read).length,

  markRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    })),

  markAllRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    })),

  push: (notif) =>
    set((s) => ({
      notifications: [
        { ...notif, id: `n${Date.now()}-${Math.random().toString(36).slice(2)}`, read: false },
        ...s.notifications.slice(0, 49), // máximo 50 notificações em memória
      ],
    })),

  clear: () => set({ notifications: [] }),
}))

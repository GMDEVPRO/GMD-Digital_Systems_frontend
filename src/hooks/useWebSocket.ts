import { useEffect, useRef } from 'react'
import { Client, type IMessage } from '@stomp/stompjs'
import SockJS from 'sockjs-client'
import { useNotifStore } from '@/store/notifStore'
import { useAuthStore } from '@/store/authStore'
import { useQueryClient } from '@tanstack/react-query'

const WS_URL = import.meta.env.VITE_WS_URL ?? '/ws'

/**
 * useWebSocket — Sprint 3 fix.
 *
 * ANTES: passava token do localStorage no connectHeaders.
 * AGORA: token não existe no frontend JS.
 *        O SockJS faz o handshake como request HTTP normal
 *        → o httpOnly cookie é enviado automaticamente pelo browser
 *        → JwtHandshakeInterceptor extrai o cookie e valida o JWT.
 *
 * connectHeaders: pode ficar vazio — o cookie faz o trabalho.
 * O interceptor no backend suporta também o query param ?token=
 * como fallback para SockJS polling, mas o cookie é suficiente.
 */
export function useWebSocket() {
  const clientRef = useRef<Client | null>(null)
  const push      = useNotifStore((s) => s.push)
  const user      = useAuthStore((s) => s.user)
  const isAuth    = useAuthStore((s) => s.isAuthenticated)
  const qc        = useQueryClient()

  useEffect(() => {
    if (!isAuth || !user) return

    const stomp = new Client({
      webSocketFactory: () => new SockJS(WS_URL),
      // Sprint 3: sem token aqui — o httpOnly cookie é enviado automaticamente
      connectHeaders: {},
      reconnectDelay: 5000,

      onConnect: () => {
        console.debug('[WS] Connected')

        stomp.subscribe('/topic/tickets.new', (msg: IMessage) => {
          const t = parse(msg.body)
          if (!t) return
          push({
            type: 'ticket',
            title: { fr: 'Nouveau ticket', en: 'New ticket' },
            body:  { fr: t.title ?? 'Ticket reçu', en: t.title ?? 'Ticket received' },
            time: 'now', urgent: t.priority === 'CRITICAL' || t.priority === 'HIGH',
          })
          qc.invalidateQueries({ queryKey: ['tickets'] })
        })

        stomp.subscribe('/topic/tickets.resolved', (msg: IMessage) => {
          const t = parse(msg.body)
          if (!t) return
          push({
            type: 'ticket',
            title: { fr: 'Ticket résolu', en: 'Ticket resolved' },
            body:  { fr: t.title ?? '', en: t.title ?? '' },
            time: 'now', urgent: false,
          })
          qc.invalidateQueries({ queryKey: ['tickets'] })
        })

        stomp.subscribe('/topic/tickets.updated', () => {
          qc.invalidateQueries({ queryKey: ['tickets'] })
        })

        stomp.subscribe('/topic/commissions.updated', (msg: IMessage) => {
          const d = parse(msg.body)
          if (!d) return
          push({
            type: 'commission',
            title: { fr: 'Commission calculée', en: 'Commission calculated' },
            body:  { fr: d.description ?? '', en: d.description ?? '' },
            time: 'now', urgent: false,
          })
          qc.invalidateQueries({ queryKey: ['commissions'] })
        })

        stomp.subscribe('/topic/kpis.updated', () => {
          qc.invalidateQueries({ queryKey: ['dashboard', 'kpis'] })
        })

        stomp.subscribe(`/topic/notifications.${user.id}`, (msg: IMessage) => {
          const n = parse(msg.body)
          if (n) push(n)
        })
      },

      onStompError: (f) => console.error('[WS] Error:', f.headers?.message),
    })

    stomp.activate()
    clientRef.current = stomp
    return () => { stomp.deactivate() }
  }, [isAuth, user?.id])
}

const parse = <T = Record<string, unknown>>(b: string): T | null => {
  try { return JSON.parse(b) } catch { return null }
}

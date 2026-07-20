import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ticketsApi } from '@/api/tickets'
import { useToastStore } from '@/store/toastStore'
import type { CreateTicketDto, ResolveTicketDto } from '@/types'

const KEY = 'tickets'

export function useTickets(params?: { status?: string; page?: number }) {
  return useQuery({
    queryKey: [KEY, 'list', params],
    queryFn: () => ticketsApi.list(params),
    staleTime: 30_000,
    refetchInterval: 30_000, // fallback polling (WebSocket é o principal)
  })
}

export function useTicket(id: string) {
  return useQuery({
    queryKey: [KEY, id],
    queryFn: () => ticketsApi.get(id),
    enabled: !!id,
  })
}

export function useOpenCounts() {
  return useQuery({
    queryKey: [KEY, 'counts'],
    queryFn: () => ticketsApi.openCounts(),
    staleTime: 15_000,
    refetchInterval: 15_000,
  })
}

export function useCreateTicket() {
  const qc    = useQueryClient()
  const toast = useToastStore((s) => s.push)
  return useMutation({
    mutationFn: (data: CreateTicketDto) => ticketsApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [KEY] })
      toast({ type: 'success', message: { fr: 'Ticket créé', en: 'Ticket created' } })
    },
    onError: (err: unknown) => {
      const msg = err instanceof Error ? err.message : 'Erreur'
      toast({ type: 'error', message: { fr: `Erreur: ${msg}`, en: `Error: ${msg}` } })
    },
  })
}

export function useResolveTicket() {
  const qc    = useQueryClient()
  const toast = useToastStore((s) => s.push)
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ResolveTicketDto }) =>
      ticketsApi.resolve(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [KEY] })
      toast({ type: 'success', message: { fr: 'Ticket résolu', en: 'Ticket resolved' } })
    },
    onError: (err: unknown) => {
      const msg = err instanceof Error ? err.message : 'Erreur'
      toast({ type: 'error', message: { fr: `Erreur: ${msg}`, en: `Error: ${msg}` } })
    },
  })
}

export function useCloseTicket() {
  const qc    = useQueryClient()
  const toast = useToastStore((s) => s.push)
  return useMutation({
    mutationFn: (id: string) => ticketsApi.close(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [KEY] })
      toast({ type: 'success', message: { fr: 'Ticket fermé', en: 'Ticket closed' } })
    },
  })
}

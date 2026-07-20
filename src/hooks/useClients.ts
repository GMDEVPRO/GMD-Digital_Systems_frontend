import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { clientsApi } from '@/api/clients'
import type { ProductType } from '@/types'

/**
 * Hook de clientes — substitui MOCK_CLIENTS em todas as tabs.
 *
 * useClients(product?) → lista filtrada por produto (EDUKIRA | STAFFONE)
 * useRequestClientAccess → acesso auditado ao dashboard do cliente
 */
export function useClients(product?: ProductType) {
  return useQuery({
    queryKey: ['clients', product ?? 'all'],
    queryFn:  () => clientsApi.list(product),
    staleTime: 60_000,
    refetchInterval: 60_000,
  })
}

export function useClient(id: string) {
  return useQuery({
    queryKey: ['clients', id],
    queryFn:  () => clientsApi.get(id),
    enabled:  !!id,
  })
}

export function useRequestClientAccess() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) =>
      clientsApi.requestAccess(id, reason),
    onSuccess: () => {
      // Invalida audit log para mostrar o novo acesso registado
      qc.invalidateQueries({ queryKey: ['audit'] })
    },
  })
}

export function useSuspendClient() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => clientsApi.suspend(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['clients'] }),
  })
}

export function useReactivateClient() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => clientsApi.reactivate(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['clients'] }),
  })
}

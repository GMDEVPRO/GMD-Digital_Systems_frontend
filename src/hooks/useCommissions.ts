import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { commissionsApi } from '@/api/dashboard'
import { useToastStore } from '@/store/toastStore'

export function useCommissions(month?: string) {
  return useQuery({
    queryKey: ['commissions', 'list', month],
    queryFn:  () => commissionsApi.list(month),
    staleTime: 30_000,
    refetchInterval: 30_000,
  })
}

export function useCommissionSummary() {
  return useQuery({
    queryKey: ['commissions', 'summary'],
    queryFn:  () => commissionsApi.summary(),
    staleTime: 60_000,
  })
}

export function useConfirmCommission() {
  const qc    = useQueryClient()
  const toast = useToastStore((s) => s.push)
  return useMutation({
    mutationFn: (id: string) => commissionsApi.confirm(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['commissions'] })
      toast({ type: 'success', message: { fr: 'Commission confirmée', en: 'Commission confirmed' } })
    },
    onError: () => {
      toast({ type: 'error', message: { fr: 'Erreur de confirmation', en: 'Confirmation error' } })
    },
  })
}

import { useQuery } from '@tanstack/react-query'
import { dashboardApi } from '@/api/dashboard'

/**
 * Hook para KPIs do OverviewTab — substitui MOCK_KPIS.
 *
 * Refetch a cada 60s + invalidação automática via WebSocket
 * quando chega evento /topic/kpis.updated.
 *
 * O useWebSocket já está montado no DashboardPage e faz
 * qc.invalidateQueries({ queryKey: ['dashboard', 'kpis'] })
 * em cada evento → este hook refetch automaticamente.
 */
export function useKpis() {
  return useQuery({
    queryKey: ['dashboard', 'kpis'],
    queryFn:  () => dashboardApi.kpis(),
    staleTime: 60_000,
    refetchInterval: 60_000,
  })
}

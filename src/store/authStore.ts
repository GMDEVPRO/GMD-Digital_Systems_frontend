import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types'
import { FINANCE_ROLES, TEAM_MANAGER_ROLES } from '@/utils/helpers'

interface AuthState {
  user:            User | null
  isAuthenticated: boolean
  setAuth:         (user: User) => void   // sem token — vive no cookie
  logout:          () => void
  canFinance:      () => boolean
  canSupport:      () => boolean
  canManageTeam:   () => boolean
  isAdmin:         () => boolean
}

/**
 * Auth store — Sprint 3 security fix.
 *
 * ANTES: guardava token em localStorage (vulnerável a XSS)
 *        setAuth(user, token) → localStorage.setItem('gmd_token', token)
 *
 * AGORA: token NÃO é guardado no frontend.
 *        Vive apenas no httpOnly cookie gerido pelo browser.
 *        O store guarda apenas os dados do utilizador (sem token).
 *
 * persist: guarda user no localStorage (apenas dados públicos — sem token).
 * isAuthenticated: verificado pela presença do user no store.
 *
 * Nota: se o utilizador fechar o browser e voltar, o cookie ainda existe
 * mas o store é restaurado do localStorage pelo persist middleware.
 * Se o cookie expirou, o próximo request retorna 401 e o auto-refresh
 * (no api/client.ts) tenta renovar. Se falhar → logout.
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user:            null,
      isAuthenticated: false,

      // Sprint 3: sem token no store — token vive no httpOnly cookie
      setAuth: (user: User) => {
        set({ user, isAuthenticated: true })
        // NÃO fazer: localStorage.setItem('gmd_token', token)
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
        // O cookie é invalidado pelo POST /auth/logout no backend
        // (MaxAge=0 via HttpServletResponse.addCookie)
      },

      canFinance: () => {
        const role = get().user?.role
        return !!role && FINANCE_ROLES.includes(role)
      },

      canSupport: () => {
        const role = get().user?.role
        return role === 'GMD_GOUVER' || role === 'GMD_SUPER_ADMIN' || role === 'GMD_SUPPORT'
      },

      canManageTeam: () => {
        const role = get().user?.role
        return !!role && TEAM_MANAGER_ROLES.includes(role)
      },

      isAdmin: () => {
        const role = get().user?.role
        return role === 'GMD_GOUVER' || role === 'GMD_SUPER_ADMIN'
      },
    }),
    {
      name: 'gmd_auth',
      // Persistir apenas dados do utilizador — NUNCA o token
      partialize: (state) => ({
        user:            state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
)

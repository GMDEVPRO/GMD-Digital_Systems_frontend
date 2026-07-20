import { api } from './client'
import type { User } from '@/types'

/**
 * Auth API — Sprint 3 fix.
 *
 * login: backend devolve user no body + token em httpOnly cookie.
 *        Frontend guarda apenas o user no authStore.
 *
 * logout: chama backend que anula o cookie (MaxAge=0).
 *         Limpar o store é feito pelo authStore.logout().
 *
 * me: verifica sessão activa (cookie válido) e retorna user.
 *     Útil para verificar autenticação ao carregar a app.
 */
export const authApi = {
  login: (data: { email: string; password: string }) =>
    api.post<{ accessToken: string; expiresIn: number }>('/v1/auth/login', data).then((r) => r.data),

  logout: () =>
    api.post('/v1/auth/logout').then((r) => r.data),

  me: () =>
    api.get<User>('/v1/auth/me').then((r) => r.data),

  refresh: () =>
    api.post<{ refreshed: boolean; expiresIn: number }>('/v1/auth/refresh').then((r) => r.data),
}

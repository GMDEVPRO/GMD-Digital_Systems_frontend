import axios from 'axios'
import { useAuthStore } from '@/store/authStore'

const BASE_URL = import.meta.env.VITE_API_URL ?? '/api'

/**
 * Axios client — Sprint 3 security fix.
 *
 * ANTES: lia token de localStorage (vulnerável a XSS)
 * AGORA: withCredentials: true → httpOnly cookie enviado automaticamente
 *
 * Sem Authorization header manual.
 * Sem localStorage.getItem('gmd_token').
 * O CookieToHeaderFilter no gateway extrai o cookie e injeta o header.
 *
 * Auto-refresh: em 401, tenta POST /auth/refresh antes de logout.
 */
export const api = axios.create({
  baseURL:         BASE_URL,
  timeout:         30_000,
  headers:         { 'Content-Type': 'application/json' },
  withCredentials: true, // envia httpOnly cookie automaticamente
})

// Correlation ID em cada request para tracing
api.interceptors.request.use((config) => {
  config.headers['X-Correlation-ID'] = crypto.randomUUID()
  return config
})

// Auto-refresh em 401
let isRefreshing = false
let queue: Array<() => void> = []

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config
    if (err.response?.status !== 401 || original._retry) {
      return Promise.reject(err)
    }

    if (isRefreshing) {
      return new Promise((resolve) => queue.push(() => resolve(api(original))))
    }

    original._retry = true
    isRefreshing    = true

    try {
      await api.post('/v1/auth/refresh')
      queue.forEach((cb) => cb())
      queue = []
      return api(original)
    } catch {
      queue = []
      useAuthStore.getState().logout()
      window.location.href = '/login'
      return Promise.reject(err)
    } finally {
      isRefreshing = false
    }
  },
)

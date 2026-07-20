import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { Input, FieldGroup } from '@/components/ui/Form'
import { useLang } from '@/context/LangContext'
import { useAuthStore } from '@/store/authStore'
import { useToastStore } from '@/store/toastStore'
import { authApi } from '@/api/auth'
import { jwtDecode } from 'jwt-decode'
import type { User } from '@/types'

export function LoginPage() {
  const { t } = useLang()
  const navigate = useNavigate()
  const setAuth = useAuthStore((s) => s.setAuth)
  const toast = useToastStore((s) => s.push)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [errMsg, setErrMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const { accessToken } = await authApi.login({ email, password })
      const payload = jwtDecode<{
        sub: string
        email: string
        roles: string[]
      }>(accessToken)

      // Prioriza GMD_SUPER_ADMIN > GMD_GOUVER > outros, se houver múltiplos roles
      const rolePriority = ['GMD_GOUVER', 'GMD_SUPER_ADMIN', 'GMD_SUPPORT', 'GMD_FINANCE', 'GMD_DEV']
      const role = rolePriority.find((r) => payload.roles.includes(r)) ?? payload.roles[0]

      const user = {
        id: payload.sub,
        email: payload.email,
        firstName: 'Admin',
        lastName: 'GMD',
        role: role as User['role'],
      }

      setAuth(user)
      console.log('USER SET:', user)
      console.log('STORE STATE:', useAuthStore.getState())
      setStatus('idle')
      toast(t('Connexion réussie ✓', 'Signed in ✓'), 'ok')
      navigate('/dashboard')
    } catch (err) {
      console.log('LOGIN ERROR:', err)
      setStatus('error')
      setErrMsg(t('Email ou mot de passe incorrect.', 'Invalid email or password.'))
    }
  }

  return (
    <div className="min-h-[calc(100vh-68px)] grid grid-cols-1 lg:grid-cols-2">
      {/* Left panel */}
      <div className="bg-dark hidden lg:flex flex-col justify-center px-16 py-16 relative overflow-hidden">
        <div className="absolute bottom-[-20px] left-[-10px] font-display text-[180px] text-white/3 leading-none pointer-events-none whitespace-nowrap uppercase">GMD</div>
        <div className="font-body text-[10px] font-medium tracking-[2.5px] uppercase text-ac mb-5 flex items-center gap-2.5 before:content-[''] before:w-5 before:h-px before:bg-ac">
          {t('Espace client & administration', 'Client & administration portal')}
        </div>
        <h2 className="font-display text-[clamp(28px,3vw,46px)] text-white leading-[1.05] mb-6">
          {t('Accédez à\nvotre espace\n', 'Access your\n').split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}
          <em className="not-italic text-ac">GMD</em>
        </h2>
        <p className="font-body text-sm font-light text-white/40 leading-[1.75] mb-10 max-w-[340px]">
          {t(
            'Connectez-vous pour accéder à vos produits EDUKIRA et STAFFONE, ou à l\'espace de gestion et de gouvernance GMD.',
            'Sign in to access your EDUKIRA and STAFFONE products, or the GMD governance and management space.',
          )}
        </p>
        <div className="flex flex-col gap-2.5">
          {[
            { name: 'GMD GOUVER', desc: { fr: 'Gouvernance totale · Équipe · Finances', en: 'Full governance · Team · Finance' } },
            { name: 'EDUKIRA', desc: { fr: 'Gestion scolaire — SaaS Dashboard', en: 'School Management — SaaS Dashboard' } },
            { name: 'STAFFONE', desc: { fr: 'RH & Paie — SaaS Dashboard', en: 'HR & Payroll — SaaS Dashboard' } },
            { name: 'GMD SUPER-ADMIN', desc: { fr: 'Gouvernance · Clients · Commissions', en: 'Governance · Clients · Commissions' } },
          ].map((p) => (
            <div key={p.name} className="flex items-center gap-3.5 px-4 py-3.5 border border-white/7 bg-white/3">
              <div className="w-1.5 h-1.5 rounded-full bg-ac flex-shrink-0" />
              <div>
                <div className="font-display text-[11px] tracking-[2px] uppercase text-white">{p.name}</div>
                <div className="font-body text-[11px] text-white/30">{t(p.desc.fr, p.desc.en)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="bg-bg flex flex-col justify-center px-16 py-16 max-sm:px-6">
        <div className="mb-9"><Logo /></div>
        <h1 className="font-display text-[clamp(22px,2.5vw,32px)] text-ink mb-2">{t('Connexion', 'Sign in')}</h1>
        <p className="font-body text-[13px] font-light text-muted mb-10">
          {t('Pas encore client ? ', 'Not a client yet? ')}
          <button onClick={() => navigate('/contact')} className="text-ac no-underline hover:underline">{t('Contactez-nous', 'Contact us')}</button>
        </p>

        {/* Demo hint */}
        <div className="bg-ac/6 border-l-4 border-l-ac px-4 py-3 mb-6 font-body text-[12px] text-ink leading-[1.7]">
          <strong className="block font-semibold text-ac mb-1">{t('Comptes de démonstration', 'Demo accounts')}</strong>
          <span className="text-purple-700 font-medium">gouver@gmd.com / gouver123</span> — Gouvernance (accès total)<br />
          admin@gmd.digital / 9WKwKseRsn4fAdm# — Super Admin<br />
          support@gmd.com / support123 — Support<br />
          finance@gmd.com / finance123 — Finance (commissions + cobranças)
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <FieldGroup>
            <Input
              label="Email"
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              autoComplete="email"
            />
          </FieldGroup>
          <FieldGroup>
            <label className="form-label">{t('Mot de passe', 'Password')} <em className="not-italic text-ac">*</em></label>
            <div className="relative">
              <input
                className="form-input pr-11"
                type={showPwd ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink transition-colors"
              >
                {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </FieldGroup>

          <p className="font-body text-[12px] text-muted text-right mb-2">
            <button type="button" onClick={() => navigate('/contact')} className="text-ac hover:underline">
              {t('Mot de passe oublié ?', 'Forgot password?')}
            </button>
          </p>

          {status === 'error' && (
            <div className="bg-red-50 border-l-4 border-l-red-500 px-4 py-3 font-body text-[12px] text-red-700 mb-4">
              {errMsg}
            </div>
          )}
          {status === 'loading' && (
            <div className="bg-ac-bg border-l-4 border-l-ac px-4 py-3 font-body text-[12px] text-ac mb-4">
              {t('Connexion en cours...', 'Signing in...')}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-ink text-white font-display text-[11px] tracking-[2px] uppercase px-7 py-3.5 mt-5 hover:bg-ac transition-colors duration-200 disabled:opacity-60 border-0 cursor-pointer"
          >
            {t('SE CONNECTER', 'SIGN IN')}
          </button>
        </form>

        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-black/10" />
          <span className="font-body text-[11px] text-muted whitespace-nowrap">{t('ou', 'or')}</span>
          <div className="flex-1 h-px bg-black/10" />
        </div>

        <div className="text-center font-body text-[12px] text-muted">
          {t('Pas encore client ? ', 'No account yet? ')}
          <button onClick={() => navigate('/contact')} className="text-ac hover:underline">{t('Demander une démo →', 'Request a demo →')}</button>
        </div>
      </div>
    </div>
  )
}
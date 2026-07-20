import { useState, useEffect } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { useLang } from '@/context/LangContext'
import { RefreshCw, X } from 'lucide-react'

export function PwaUpdatePrompt() {
  const { t } = useLang()
  const [show, setShow] = useState(false)

  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log('[PWA] Service worker registered:', r)
    },
    onRegisterError(error) {
      console.log('[PWA] Service worker registration error:', error)
    },
  })

  useEffect(() => {
    if (needRefresh) setShow(true)
  }, [needRefresh])

  if (!show) return null

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[700] bg-dark border border-white/15 px-5 py-4 flex items-center gap-4 shadow-modal max-w-[420px] w-[calc(100vw-32px)]">
      <RefreshCw size={18} className="text-ac flex-shrink-0" />
      <div className="flex-1">
        <div className="font-display text-[11px] tracking-[1.5px] uppercase text-white mb-0.5">
          {t('Mise à jour disponible', 'Update available')}
        </div>
        <div className="font-body text-[11px] text-white/40">
          {t('Une nouvelle version de GMD Digital est disponible.', 'A new version of GMD Digital is available.')}
        </div>
      </div>
      <div className="flex gap-2 flex-shrink-0">
        <button
          onClick={() => updateServiceWorker(true)}
          className="font-display text-[9px] tracking-[1.5px] uppercase px-3 py-2 bg-ac text-white border-0 cursor-pointer hover:bg-ac-2 transition-colors"
        >
          {t('METTRE À JOUR', 'UPDATE')}
        </button>
        <button
          onClick={() => setShow(false)}
          className="text-white/40 hover:text-white transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  )
}

// ─── Install prompt ───────────────────────────────────────────────────────────
// Shows "Add to home screen" prompt after 30s on mobile
export function PwaInstallPrompt() {
  const { t } = useLang()
  const [prompt, setPrompt] = useState<any>(null)
  const [show, setShow] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (dismissed) return
    const handler = (e: any) => {
      e.preventDefault()
      setPrompt(e)
      // Show after 30 seconds
      setTimeout(() => setShow(true), 30_000)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [dismissed])

  const install = async () => {
    if (!prompt) return
    prompt.prompt()
    const { outcome } = await prompt.userChoice
    if (outcome === 'accepted') setShow(false)
    setPrompt(null)
  }

  const dismiss = () => {
    setShow(false)
    setDismissed(true)
    // Don't show again for 7 days
    localStorage.setItem('gmd_pwa_dismissed', String(Date.now() + 7 * 24 * 60 * 60 * 1000))
  }

  // Check if already dismissed
  useEffect(() => {
    const exp = localStorage.getItem('gmd_pwa_dismissed')
    if (exp && Date.now() < Number(exp)) setDismissed(true)
  }, [])

  if (!show || dismissed || !prompt) return null

  return (
    <div className="fixed bottom-24 right-5 z-[700] bg-white border border-black/10 p-5 shadow-modal max-w-[300px]">
      <div className="flex items-start justify-between mb-3">
        <div className="font-display text-[12px] tracking-[1.5px] uppercase text-ink">
          {t('Installer l\'app', 'Install the app')}
        </div>
        <button onClick={dismiss} className="text-muted hover:text-ink transition-colors">
          <X size={14} />
        </button>
      </div>
      <p className="font-body text-[12px] text-muted leading-relaxed mb-4">
        {t(
          'Ajoutez GMD Digital à votre écran d\'accueil pour un accès rapide, même sans internet.',
          'Add GMD Digital to your home screen for quick access, even without internet.',
        )}
      </p>
      <div className="flex gap-2">
        <button
          onClick={install}
          className="flex-1 font-display text-[9px] tracking-[1.5px] uppercase py-2.5 bg-ac text-white border-0 cursor-pointer hover:bg-ac-2 transition-colors"
        >
          {t('INSTALLER', 'INSTALL')}
        </button>
        <button
          onClick={dismiss}
          className="flex-1 font-display text-[9px] tracking-[1.5px] uppercase py-2.5 bg-transparent text-ink border border-ink cursor-pointer hover:bg-ink hover:text-white transition-all"
        >
          {t('PLUS TARD', 'LATER')}
        </button>
      </div>
    </div>
  )
}

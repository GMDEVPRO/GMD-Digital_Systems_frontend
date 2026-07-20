import { useState, useEffect } from 'react'
import { WifiOff, Wifi } from 'lucide-react'
import { useLang } from '@/context/LangContext'
import { cn } from '@/utils/helpers'

export function OfflineIndicator() {
  const { t } = useLang()
  const [online, setOnline]     = useState(navigator.onLine)
  const [justBack, setJustBack] = useState(false)

  useEffect(() => {
    const goOnline = () => {
      setOnline(true)
      setJustBack(true)
      setTimeout(() => setJustBack(false), 3000)
    }
    const goOffline = () => {
      setOnline(false)
      setJustBack(false)
    }

    window.addEventListener('online',  goOnline)
    window.addEventListener('offline', goOffline)
    return () => {
      window.removeEventListener('online',  goOnline)
      window.removeEventListener('offline', goOffline)
    }
  }, [])

  // Nothing to show when fully online and no recent reconnect
  if (online && !justBack) return null

  return (
    <div
      className={cn(
        'fixed top-[68px] left-0 right-0 z-[400] flex items-center justify-center gap-2.5 py-2.5 font-body text-[12px] font-medium transition-all duration-500',
        online
          ? 'bg-teal-bg text-emerald-700 border-b border-teal/20'
          : 'bg-dark text-white border-b border-white/10',
      )}
    >
      {online
        ? <><Wifi size={14} className="text-teal" /> {t('Connexion rétablie ✓', 'Back online ✓')}</>
        : <><WifiOff size={14} className="text-warn" /> {t('Vous êtes hors ligne — mode offline actif', 'You\'re offline — offline mode active')}</>
      }
    </div>
  )
}

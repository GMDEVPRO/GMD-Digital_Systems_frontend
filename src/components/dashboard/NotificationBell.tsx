import { useState, useRef, useEffect } from 'react'
import { Bell, X } from 'lucide-react'
import { useNotifStore } from '@/store/notifStore'
import { useLang } from '@/context/LangContext'
import { cn } from '@/utils/helpers'

const TYPE_ICON: Record<string, string> = {
  ticket:  '🎫',
  payment: '💳',
  client:  '🏫',
  system:  '⚙️',
}

const TYPE_COLOR: Record<string, string> = {
  ticket:  'border-l-warn',
  payment: 'border-l-danger',
  client:  'border-l-teal',
  system:  'border-l-info',
}

export function NotificationBell() {
  const { t } = useLang()
  const { notifications, unreadCount, markRead, markAllRead } = useNotifStore()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const count = unreadCount()

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div className="relative" ref={ref}>
      {/* Bell button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative p-2 text-muted hover:text-ink transition-colors"
        title={t('Notifications', 'Notifications')}
      >
        <Bell size={20} />
        {count > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-danger text-white font-body font-bold text-[9px] flex items-center justify-center leading-none">
            {count > 9 ? '9+' : count}
          </span>
        )}
      </button>

      {/* Dropdown panel */}
      {open && (
        <div className="absolute top-[calc(100%+8px)] right-0 w-[360px] bg-white border border-black/10 shadow-modal z-50 max-sm:w-[calc(100vw-24px)] max-sm:right-[-8px]">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-black/10">
            <div className="font-display text-[12px] tracking-[1.5px] uppercase text-ink">
              {t('Notifications', 'Notifications')}
              {count > 0 && (
                <span className="ml-2 px-1.5 py-0.5 bg-danger text-white text-[9px] rounded-full font-body font-bold">
                  {count}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              {count > 0 && (
                <button
                  onClick={markAllRead}
                  className="font-body text-[11px] text-ac hover:underline"
                >
                  {t('Tout lire', 'Mark all read')}
                </button>
              )}
              <button onClick={() => setOpen(false)} className="text-muted hover:text-ink">
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Items */}
          <div className="max-h-[380px] overflow-y-auto">
            {notifications.length === 0 && (
              <div className="py-10 text-center font-body text-[13px] text-muted">
                {t('Aucune notification', 'No notifications')}
              </div>
            )}
            {notifications.map((n) => (
              <div
                key={n.id}
                onClick={() => markRead(n.id)}
                className={cn(
                  'flex gap-3 px-4 py-3.5 border-b border-black/6 border-l-2 cursor-pointer transition-colors',
                  n.read ? 'bg-white hover:bg-[#fafaf8]' : 'bg-ac-bg hover:bg-[#f0e8e0]',
                  TYPE_COLOR[n.type],
                )}
              >
                <span className="text-lg flex-shrink-0 mt-0.5">{TYPE_ICON[n.type]}</span>
                <div className="flex-1 min-w-0">
                  <div className={cn('font-body text-[13px] leading-snug', n.read ? 'text-muted font-light' : 'text-ink font-medium')}>
                    {t(n.title.fr, n.title.en)}
                    {n.urgent && !n.read && (
                      <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-danger align-middle" />
                    )}
                  </div>
                  <div className="font-body text-[11px] text-muted mt-0.5 truncate">
                    {t(n.body.fr, n.body.en)}
                  </div>
                  <div className="font-mono text-[10px] text-muted/60 mt-1">{n.time}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="px-4 py-2.5 border-t border-black/10 text-center">
            <button className="font-body text-[11px] text-ac hover:underline">
              {t('Voir toutes les notifications →', 'View all notifications →')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

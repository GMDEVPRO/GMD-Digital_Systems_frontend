import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useToastStore } from '@/store/toastStore'
import { useLang } from '@/context/LangContext'
import { useDarkMode } from '@/store/darkModeStore'
import { NotificationBell } from './NotificationBell'
import { cn } from '@/utils/helpers'
import { OverviewTab }    from './tabs/OverviewTab'
import { ClientsTab }     from './tabs/ClientsTab'
import { CommissionsTab } from './tabs/CommissionsTab'
import { SupportTab }     from './tabs/SupportTab'
import { TeamTab }        from './tabs/TeamTab'

interface TabDef {
  id: string
  fr: string
  en: string
  roles: string[]
}

const TABS: TabDef[] = [
  { id: 'overview',         fr: "Vue d'ensemble",  en: 'Overview',        roles: ['GMD_GOUVER','GMD_SUPER_ADMIN','GMD_SUPPORT','GMD_FINANCE'] },
  { id: 'edukira-clients',  fr: 'Clients EDUKIRA', en: 'EDUKIRA Clients', roles: ['GMD_GOUVER','GMD_SUPER_ADMIN','GMD_SUPPORT'] },
  { id: 'staffone-clients', fr: 'Clients STAFFONE',en: 'STAFFONE Clients',roles: ['GMD_GOUVER','GMD_SUPER_ADMIN','GMD_SUPPORT'] },
  { id: 'commissions',      fr: 'Commissions',     en: 'Commissions',     roles: ['GMD_GOUVER','GMD_SUPER_ADMIN','GMD_FINANCE'] },
  { id: 'support',          fr: 'Support & Audit', en: 'Support & Audit', roles: ['GMD_GOUVER','GMD_SUPER_ADMIN','GMD_SUPPORT','GMD_FINANCE'] },
  { id: 'team',             fr: 'Équipe GMD',      en: 'GMD Team',        roles: ['GMD_GOUVER','GMD_SUPER_ADMIN'] },
]

export function DashboardPage() {
  const { user, logout }  = useAuthStore()
  const navigate           = useNavigate()
  const { t }             = useLang()
  const toast              = useToastStore((s) => s.push)
  const { dark, toggle: toggleDark } = useDarkMode()

  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => { if (!user) navigate('/login') }, [user, navigate])
  if (!user) return null

  const visibleTabs = TABS.filter((tab) => tab.roles.includes(user.role))

  const handleLogout = () => {
    logout()
    toast(t('Déconnexion réussie', 'Signed out successfully'))
    navigate('/')
  }

  const renderTab = () => {
    switch (activeTab) {
      case 'overview':         return <OverviewTab onTabSwitch={setActiveTab} />
      case 'edukira-clients':  return <ClientsTab product="EDUKIRA" />
      case 'staffone-clients': return <ClientsTab product="STAFFONE" />
      case 'commissions':      return <CommissionsTab />
      case 'support':          return <SupportTab />
      case 'team':             return <TeamTab />
      default:                 return null
    }
  }

  return (
    <div className={cn('min-h-screen transition-colors duration-300', dark ? 'bg-dark-2' : 'bg-bg')}>
      {/* ── Header ── */}
      <div className={cn('px-10 pt-12 pb-0 max-sm:px-5', dark && 'text-white')}>
        <div className="max-w-[1280px] mx-auto">
          <div className="font-body text-[11px] font-medium tracking-[2.5px] uppercase text-ac mb-2 flex items-center gap-2.5 before:content-[''] before:w-5 before:h-px before:bg-ac">
            {t('Tableau de bord GMD', 'GMD Dashboard')}
          </div>
          <h1 className={cn('font-display text-[clamp(26px,4vw,48px)] leading-snug mb-1.5', dark ? 'text-white' : 'text-ink')}>
            {t('Bonjour, ', 'Hello, ')}<em className="not-italic text-ac">{user.firstName}</em>
          </h1>
          <p className={cn('font-body text-sm font-light mb-8 max-w-[500px]', dark ? 'text-white/40' : 'text-muted')}>
            {t('Gouvernance · Clients · Commissions · Support technique', 'Governance · Clients · Commissions · Technical support')}
          </p>

          {/* ── Top bar ── */}
          <div className={cn(
            'flex items-center gap-4 px-5 py-3 border mb-8 flex-wrap',
            dark ? 'bg-dark border-white/10' : 'bg-white border-black/10',
          )}>
            <div className="flex items-center gap-2">
              <span className={cn('font-body text-[10px] font-medium tracking-[1.5px] uppercase', dark ? 'text-white/40' : 'text-muted')}>
                {t('Rôle', 'Role')}
              </span>
              <span className={cn('font-mono text-[12px]', dark ? 'text-white' : 'text-ink')}>{user.role}</span>
            </div>
            <div className={cn('w-px h-4', dark ? 'bg-white/10' : 'bg-black/10')} />
            <span className="px-2.5 py-0.5 rounded-full bg-teal-bg text-emerald-700 font-body text-[10px] font-medium">
              {t('Session active', 'Active session')}
            </span>
            <div className={cn('w-px h-4', dark ? 'bg-white/10' : 'bg-black/10')} />
            <span className={cn('font-body text-[10px]', dark ? 'text-white/40' : 'text-muted')}>{user.email}</span>

            <div className="ml-auto flex items-center gap-3">
              {/* Notification Bell */}
              <NotificationBell />

              {/* Dark mode toggle */}
              <button
                onClick={toggleDark}
                title={t('Mode sombre', 'Dark mode')}
                className={cn(
                  'p-2 transition-colors rounded-sm',
                  dark ? 'text-white/50 hover:text-white' : 'text-muted hover:text-ink',
                )}
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="font-body text-[12px] text-ac hover:underline cursor-pointer"
              >
                {t('Se déconnecter', 'Sign out')}
              </button>
            </div>
          </div>

          {/* ── Tabs ── */}
          <div className={cn(
            'flex gap-0 border-b-2 overflow-x-auto',
            dark ? 'border-white/10' : 'border-black/10',
          )}>
            {visibleTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'font-display text-[11px] tracking-[1.5px] uppercase px-6 py-3 cursor-pointer whitespace-nowrap border-b-2 -mb-0.5 transition-all duration-200',
                  activeTab === tab.id
                    ? 'text-ac border-b-ac'
                    : dark
                      ? 'text-white/30 border-b-transparent hover:text-white'
                      : 'text-muted border-b-transparent hover:text-ink',
                )}
              >
                {t(tab.fr, tab.en)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tab content ── */}
      <div className="max-w-[1280px] mx-auto px-10 py-8 pb-16 max-sm:px-5">
        {renderTab()}
      </div>
    </div>
  )
}

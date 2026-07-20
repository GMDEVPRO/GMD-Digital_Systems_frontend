import { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { useLang } from '@/context/LangContext'
import { cn } from '@/utils/helpers'

const PRODUCT_LINKS = [
  { href: '/edukira',  label: 'EDUKIRA',  sub: { fr: 'Gestion scolaire', en: 'School Mgmt' } },
  { href: '/staffone', label: 'STAFFONE', sub: { fr: 'RH & Paie',        en: 'HR & Payroll' } },
]

export function Navbar() {
  const { lang, toggle, t } = useLang()
  const navigate = useNavigate()
  const location = useLocation()
  const [scrolled,   setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropOpen,   setDropOpen]   = useState(false)
  const dropRef = useRef<HTMLLIElement>(null)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => { setMobileOpen(false); setDropOpen(false) }, [location.pathname])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) {
        setDropOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const go = (href: string) => { navigate(href); setMobileOpen(false); setDropOpen(false) }

  const navLink = (href: string, fr: string, en: string) => (
    <button
      onClick={() => go(href)}
      className={cn(
        'font-body text-[15px] font-normal text-ink transition-opacity hover:opacity-45',
        location.pathname === href && 'underline underline-offset-4',
      )}
    >
      {t(fr, en)}
    </button>
  )

  return (
    <>
      <nav className={cn(
        'fixed top-0 left-0 right-0 z-[300] bg-bg h-[68px] flex items-center justify-between px-10 border-b border-black/10 transition-shadow duration-200',
        scrolled && 'shadow-nav',
      )}>
        <Logo onClick={() => go('/')} />

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-7">
          <ul className="flex items-center gap-7 list-none">

            {/* About us → / */}
            <li>{navLink('/', 'À propos', 'About us')}</li>

            {/* Products dropdown — stays open on hover AND click, closes only outside */}
            <li ref={dropRef} className="relative">
              <button
                className="flex items-center gap-1 font-body text-[15px] font-normal text-ink cursor-pointer hover:opacity-45 transition-opacity"
                onClick={() => setDropOpen((v) => !v)}
                onMouseEnter={() => setDropOpen(true)}
              >
                {t('Produits', 'Products')}
                <ChevronDown size={14} className={cn('transition-transform duration-200', dropOpen && 'rotate-180')} />
              </button>

              {/* Dropdown — bridge gap so mouse can reach it */}
              {dropOpen && (
                <div
                  className="absolute top-full right-0 pt-4 z-50"
                  onMouseLeave={() => setDropOpen(false)}
                >
                  <div className="bg-white border border-black/5 min-w-[280px] py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.07)]">
                    {PRODUCT_LINKS.map((p) => (
                      <button
                        key={p.href}
                        onClick={() => go(p.href)}
                        className="w-full text-left block px-5 py-3 font-body text-[13px] font-light text-ink hover:bg-[#f5f5f2] transition-colors"
                      >
                        {p.label} — <span className="text-muted">{t(p.sub.fr, p.sub.en)}</span>
                      </button>
                    ))}
                    <div className="h-px bg-black/5 my-1.5" />
                    <button
                      onClick={() => go('/services')}
                      className="w-full text-left flex items-center gap-2 px-5 py-3 font-body text-[13px] font-normal text-ac hover:bg-[#f5f5f2] transition-colors before:content-[''] before:w-3.5 before:h-0.5 before:bg-ac before:flex-shrink-0"
                    >
                      {t('Tous nos services', 'All our services')}
                    </button>
                  </div>
                </div>
              )}
            </li>

            {/* Notre agence → /about */}
            <li>{navLink('/about', 'Notre agence', 'Our agency')}</li>

            {/* Contact */}
            <li>{navLink('/contact', 'Contact', 'Contact')}</li>

            {/* Sign in — as CTA button like screenshot */}
            <li>
              <button
                onClick={() => go('/login')}
                className="font-display text-[11px] tracking-[2px] uppercase px-5 py-2.5 bg-ac text-white border-0 cursor-pointer hover:bg-ac-2 transition-colors"
              >
                {t('SE CONNECTER', 'SIGN IN')}
              </button>
            </li>
          </ul>

          <button
            onClick={toggle}
            className="font-display text-[11px] tracking-[2px] text-muted border border-black/10 px-3.5 py-1.5 bg-transparent hover:border-ac hover:text-ac transition-all duration-200"
          >
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
        </div>

        {/* Hamburger */}
        <button className="md:hidden p-1" onClick={() => setMobileOpen((v) => !v)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="fixed top-[68px] left-0 right-0 bg-bg z-[299] border-b border-black/10 flex flex-col px-5 py-6 gap-5 md:hidden">
          {[
            { href: '/',         label: t('À propos', 'About us') },
            { href: '/edukira',  label: 'EDUKIRA' },
            { href: '/staffone', label: 'STAFFONE' },
            { href: '/services', label: t('Nos services', 'Our services') },
            { href: '/about',    label: t('Notre agence', 'Our agency') },
            { href: '/contact',  label: 'Contact' },
            { href: '/login',    label: t('Se connecter', 'Sign in') },
          ].map((l) => (
            <button key={l.href} onClick={() => go(l.href)}
              className="font-body text-base font-normal text-left text-ink pb-4 border-b border-black/10 last:border-0"
            >
              {l.label}
            </button>
          ))}
          <button onClick={toggle} className="text-left font-body text-sm text-muted">
            {lang === 'fr' ? 'English →' : 'Français →'}
          </button>
        </div>
      )}
    </>
  )
}

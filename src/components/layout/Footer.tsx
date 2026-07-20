import { useNavigate } from 'react-router-dom'
import { Logo } from '@/components/ui/Logo'
import { useLang } from '@/context/LangContext'

export function Footer() {
  const navigate = useNavigate()
  const { t, set } = useLang()

  const go = (href: string) => navigate(href)

  return (
    <>
      <footer className="bg-dark px-10 pt-16 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="mb-3">
            <Logo dark />
          </div>
          <p className="font-body text-[13px] font-light text-white/40 leading-[1.65] mt-3.5 max-w-[200px]">
            {t('Infrastructure digitale africaine', "Africa's Institutional Digital Backbone")}<br />
            EDUKIRA & STAFFONE
          </p>
          <div className="flex gap-2.5 mt-3.5">
            {['in', '𝕏', '📱'].map((s, i) => (
              <a key={i} href="#" className="w-8 h-8 border border-white/15 flex items-center justify-center text-[13px] text-white/45 hover:bg-ac hover:border-ac hover:text-white transition-all duration-200">
                {s}
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="font-display text-[11px] tracking-[2px] uppercase text-white mb-3.5">
            {t('Produits', 'Products')}
          </div>
          {[
            { href: '/edukira', label: 'EDUKIRA' },
            { href: '/staffone', label: 'STAFFONE' },
            { href: '/services', label: t('Nos services', 'Our services') },
          ].map((l) => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="block font-body text-[13px] font-light text-white/45 leading-[1.9] hover:text-ac transition-colors"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div>
          <div className="font-display text-[11px] tracking-[2px] uppercase text-white mb-3.5">Contacts</div>
          <p className="font-body text-[13px] font-light text-white/45 leading-[1.9]">hello@gmddigitalsystems.com</p>
          <p className="font-body text-[13px] font-light text-white/45 leading-[1.9]">+250 700 000 000</p>
          <p className="font-body text-[13px] font-light text-white/45 leading-[1.9] mt-1.5">KG 5 Ave, Kigali, Rwanda</p>
        </div>

        <div>
          <div className="font-display text-[11px] tracking-[2px] uppercase text-white mb-3.5">
            {t('Langues', 'Languages')}
          </div>
          <button onClick={() => set('fr')} className="block font-body text-[13px] font-light text-white/45 leading-[1.9] hover:text-ac transition-colors">Français</button>
          <button onClick={() => set('en')} className="block font-body text-[13px] font-light text-white/45 leading-[1.9] hover:text-ac transition-colors">English</button>
          <span className="block font-body text-[13px] font-light text-white/25 leading-[1.9] cursor-default">العربية (bientôt)</span>
          <span className="block font-body text-[13px] font-light text-white/25 leading-[1.9] cursor-default">Português (em breve)</span>
        </div>
      </footer>

      <div className="bg-dark px-10 py-3 pb-7 flex items-center justify-between border-t border-white/5 font-body text-xs text-white/25 flex-wrap gap-2">
        <span>© 2025 GMD Digital Systems Ltd — Kigali, Rwanda</span>
        <a href="#" className="text-white/40 no-underline hover:text-ac transition-colors">
          {t('Politique de confidentialité', 'Privacy policy')}
        </a>
      </div>
    </>
  )
}

import { useNavigate } from 'react-router-dom'
import { useLang } from '@/context/LangContext'
import { Reveal } from '@/components/ui/Reveal'

/* Compact 3-service mosaic on left + title+desc+CTA on right — like screenshot 2 */
const TEASER_SERVICES = [
  {
    icon: '🧭',
    featured: true,
    tag: { fr: 'Conseil', en: 'Consulting' },
    title: { fr: 'Conseil Digital', en: 'Digital Consulting' },
    desc: { fr: 'Audit complet, stratégie de transformation numérique, accompagnement au changement.', en: 'Full audit, digital transformation strategy, change management.' },
    tags: ['Audit SI', 'Stratégie', 'ROI'],
  },
  {
    icon: '⚙️',
    featured: false,
    tag: { fr: 'Agency', en: 'Agency' },
    title: { fr: 'Développement sur mesure', en: 'Custom Development' },
    desc: { fr: 'Applications métier, API, Mobile Money. Java / Spring Boot / React.', en: 'Business apps, APIs, Mobile Money. Java / Spring Boot / React.' },
    tags: ['Java', 'Spring Boot'],
  },
  {
    icon: '🔗',
    featured: false,
    tag: { fr: 'Intégration', en: 'Integration' },
    title: { fr: 'Intégrations & API', en: 'Integrations & API' },
    desc: { fr: 'ERP, SIRH, Mobile Money, USSD, SMS. Migration et interopérabilité.', en: 'ERP, HRIS, Mobile Money, USSD, SMS. Migration and interoperability.' },
    tags: ['Mobile Money', 'USSD'],
  },
]

export function ServicesTeaser() {
  const { t } = useLang()
  const navigate = useNavigate()

  return (
    <section className="bg-[#E8E8E6] py-20 px-10 max-sm:px-5">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left — service mosaic */}
        <div className="grid grid-rows-[auto_auto] gap-2">
          {/* Top — featured card full width */}
          <Reveal variant="fade-up" delay={0}>
            <div className="bg-dark p-7 relative overflow-hidden">
              <span className="text-2xl mb-4 block">{TEASER_SERVICES[0].icon}</span>
              <div className="font-body text-[10px] font-medium tracking-[2.5px] uppercase text-ac mb-2 flex items-center gap-2 before:content-[''] before:w-3 before:h-px before:bg-ac">
                {t(TEASER_SERVICES[0].tag.fr, TEASER_SERVICES[0].tag.en)}
              </div>
              <h3 className="font-display text-[20px] text-white mb-2">
                {t(TEASER_SERVICES[0].title.fr, TEASER_SERVICES[0].title.en)}
              </h3>
              <p className="font-body text-[12px] font-light text-white/45 leading-relaxed mb-4">
                {t(TEASER_SERVICES[0].desc.fr, TEASER_SERVICES[0].desc.en)}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TEASER_SERVICES[0].tags.map((tag) => (
                  <span key={tag} className="font-body text-[10px] border border-white/10 text-white/30 px-2 py-0.5">{tag}</span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Bottom — 2 cards side by side */}
          <div className="grid grid-cols-2 gap-2">
            {TEASER_SERVICES.slice(1).map((s, i) => (
              <Reveal key={s.title.fr} variant="fade-up" delay={80 + i * 80}>
                <div className="bg-dark p-6 h-full">
                  <span className="text-xl mb-3 block opacity-60">{s.icon}</span>
                  <div className="font-body text-[9px] font-medium tracking-[2px] uppercase text-teal/60 mb-2">
                    {t(s.tag.fr, s.tag.en)}
                  </div>
                  <h3 className="font-display text-[13px] text-teal/80 leading-snug mb-3">
                    {t(s.title.fr, s.title.en).toUpperCase()}
                  </h3>
                  <div className="flex flex-wrap gap-1">
                    {s.tags.map((tag) => (
                      <span key={tag} className="font-body text-[9px] border border-white/10 text-white/25 px-1.5 py-0.5">{tag}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right — title + desc + CTA */}
        <Reveal variant="fade-left" delay={100}>
          <div>
            <div className="div-ac" />
            <h2 className="font-display text-[clamp(40px,6vw,80px)] leading-[1.0] text-ink mb-5">
              NOS<br />
              <span className="text-ac">SERVICES</span>
            </h2>
            <p className="font-body text-[clamp(14px,1.5vw,18px)] font-light leading-relaxed text-muted mb-8 max-w-[400px]">
              {t(
                'Au-delà de nos produits SaaS, notre agence accompagne les institutions africaines dans leur transformation digitale complète.',
                'Beyond our SaaS products, our agency supports African institutions through their complete digital transformation.',
              )}
            </p>
            <button
              onClick={() => navigate('/services')}
              className="btn btn-dark"
            >
              {t('CONTACTER UN SPÉCIALISTE', 'CONTACT A SPECIALIST')}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { useLang } from '@/context/LangContext'
import { cn } from '@/utils/helpers'

// ─── Data ─────────────────────────────────────────────────────────────────────
// Replace logoUrl with real logo paths — e.g. '/logos/lycee-alpha.png'
export const TESTIMONIALS = [
  {
    product: 'EDUKIRA' as const,
    quote: {
      fr: "EDUKIRA a transformé notre gestion scolaire. Les bulletins PDF sont générés en quelques secondes et les parents paient les frais directement via MTN MoMo. Incroyable pour une école africaine.",
      en: "EDUKIRA transformed our school management. PDF report cards are generated in seconds and parents pay fees directly via MTN MoMo. Incredible for an African school.",
    },
    author: 'Directeur Général',
    institution: 'Lycée Alpha de Dakar',
    country: 'Sénégal 🇸🇳',
    logoUrl: '',
    initials: 'LA',
    plan: 'School Pro',
  },
  {
    product: 'EDUKIRA' as const,
    quote: {
      fr: "Nous gérons 847 élèves sur 3 campus avec EDUKIRA. Le mode offline est essentiel pour nous — la connexion n'est pas toujours stable au Rwanda. L'équipe GMD est très réactive.",
      en: "We manage 847 students across 3 campuses with EDUKIRA. Offline mode is essential for us — connectivity isn't always stable in Rwanda. The GMD team is very responsive.",
    },
    author: 'Responsable Informatique',
    institution: 'Université de Kigali',
    country: 'Rwanda 🇷🇼',
    logoUrl: '',
    initials: 'UK',
    plan: 'School Network',
  },
  {
    product: 'STAFFONE' as const,
    quote: {
      fr: "STAFFONE nous a permis de centraliser la paie de 124 agents dans 4 pays. Les virements via Airtel Money sont automatiques. On a économisé 3 jours de travail par mois.",
      en: "STAFFONE let us centralise payroll for 124 staff across 4 countries. Airtel Money transfers are automatic. We saved 3 working days per month.",
    },
    author: 'Directrice Administrative',
    institution: 'ONG Sahel Développement',
    country: 'Mali 🇲🇱',
    logoUrl: '',
    initials: 'SD',
    plan: 'Corporate/NGO',
  },
  {
    product: 'STAFFONE' as const,
    quote: {
      fr: "La synchronisation EDUKIRA↔STAFFONE est magique. Les heures de cours des profs sont automatiquement converties en paie. Zéro erreur depuis 6 mois.",
      en: "The EDUKIRA↔STAFFONE sync is magic. Teaching hours are automatically converted to payroll. Zero errors in 6 months.",
    },
    author: 'DRH',
    institution: 'Complexe Scolaire Al-Farouk',
    country: 'Maroc 🇲🇦',
    logoUrl: '',
    initials: 'AF',
    plan: 'School Pro',
  },
  {
    product: 'EDUKIRA' as const,
    quote: {
      fr: "En trial depuis 3 semaines, on est déjà convaincus. L'interface est simple, nos enseignants l'ont adopté sans formation. On passe sur School Pro ce mois-ci.",
      en: "Three weeks into our trial, we're already convinced. The interface is simple, our teachers adopted it without training. We're upgrading to School Pro this month.",
    },
    author: 'Fondatrice',
    institution: "École Primaire Bel-Air",
    country: "Côte d'Ivoire 🇨🇮",
    logoUrl: '',
    initials: 'BA',
    plan: 'School Starter',
  },
  {
    product: 'STAFFONE' as const,
    quote: {
      fr: "Import CSV, calcul paie, virement MTN — tout en moins de 10 minutes. Pour une startup de 48 personnes, c'est exactement ce qu'il nous fallait.",
      en: "CSV import, payroll calculation, MTN transfer — everything in under 10 minutes. For a 48-person startup, that's exactly what we needed.",
    },
    author: 'CEO',
    institution: 'Kigali Tech Ltd',
    country: 'Rwanda 🇷🇼',
    logoUrl: '',
    initials: 'KT',
    plan: 'Business Pack',
  },
]

// Partner logos strip
const PARTNERS = [
  { name: 'Lycée Alpha', initials: 'LA', country: 'SN' },
  { name: 'Univ. Kigali', initials: 'UK', country: 'RW' },
  { name: 'ONG Sahel', initials: 'SD', country: 'ML' },
  { name: 'Al-Farouk', initials: 'AF', country: 'MA' },
  { name: 'Bel-Air', initials: 'BA', country: 'CI' },
  { name: 'Kigali Tech', initials: 'KT', country: 'RW' },
  { name: 'Bâtisseurs', initials: 'BF', country: 'SN' },
]

interface TestimonialsProps {
  filter?: 'EDUKIRA' | 'STAFFONE' // optional — show all if undefined
  showPartners?: boolean
  dark?: boolean
}

export function Testimonials({ filter, showPartners = true, dark = false }: TestimonialsProps) {
  const { t } = useLang()
  const [active, setActive] = useState(0)

  const items = filter
    ? TESTIMONIALS.filter((t) => t.product === filter)
    : TESTIMONIALS

  const current = items[active]

  const bg     = dark ? 'bg-dark'        : 'bg-[#E8E8E6]'
  const cardBg = dark ? 'bg-dark-2'      : 'bg-white'
  const titleC = dark ? 'text-white'     : 'text-ink'
  const bodyC  = dark ? 'text-white/50'  : 'text-muted'
  const quoteC = dark ? 'text-white/80'  : 'text-ink'
  const borderC= dark ? 'border-white/10': 'border-black/10'
  const dotInactive = dark ? 'bg-white/20' : 'bg-black/15'

  return (
    <section className={cn(bg, 'py-24 px-10 max-sm:px-5')}>
      <div className="max-w-[1280px] mx-auto">

        {/* ── Header ── */}
        <div className="flex items-end justify-between mb-14 flex-wrap gap-6">
          <div>
            <div className={cn('div-ac')} />
            <h2 className={cn('font-display text-[clamp(28px,3.5vw,48px)] leading-snug', titleC)}>
              {t('CE QUE DISENT\nNOS CLIENTS', 'WHAT OUR\nCLIENTS SAY').split('\n').map((l, i) => (
                <span key={i}>{l}<br /></span>
              ))}
            </h2>
          </div>
          {/* Product filter tabs */}
          {!filter && (
            <div className="flex gap-0">
              {(['Tous', 'EDUKIRA', 'STAFFONE'] as const).map((f) => {
                const label = f === 'Tous' ? t('Tous', 'All') : f
                const isActive =
                  f === 'Tous'
                    ? items.length === TESTIMONIALS.length
                    : items[0]?.product === f
                return null // tabs handled via props; keep it simple
              })}
            </div>
          )}
        </div>

        {/* ── Featured quote ── */}
        <div className={cn('border p-10 mb-6 relative max-sm:p-6', cardBg, borderC)}>
          {/* Big quote mark */}
          <div className="font-display text-[120px] leading-none text-ac/15 absolute top-0 left-8 select-none">
            "
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10 items-start relative z-10">
            <div>
              {/* Product badge */}
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="font-display text-[9px] tracking-[2px] uppercase px-3 py-1 bg-ac text-white">
                  {current.product}
                </span>
                <span className={cn('font-body text-[11px]', bodyC)}>
                  {current.plan}
                </span>
              </div>

              {/* Quote */}
              <blockquote className={cn('font-body text-[clamp(15px,1.8vw,20px)] font-light leading-relaxed mb-8', quoteC)}>
                "{t(current.quote.fr, current.quote.en)}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                {current.logoUrl ? (
                  <img src={current.logoUrl} alt={current.institution} className="w-12 h-12 object-contain" />
                ) : (
                  <div className="w-12 h-12 bg-ac/15 flex items-center justify-center font-display text-[14px] text-ac flex-shrink-0">
                    {current.initials}
                  </div>
                )}
                <div>
                  <div className={cn('font-body text-[13px] font-medium', titleC)}>
                    {current.author}
                  </div>
                  <div className={cn('font-body text-[12px]', bodyC)}>
                    {current.institution} · {current.country}
                  </div>
                </div>
              </div>
            </div>

            {/* Side: all testimonial mini cards */}
            <div className="flex flex-col gap-2.5 max-lg:hidden">
              {items.map((item, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={cn(
                    'text-left px-4 py-3 border transition-all duration-200',
                    i === active
                      ? 'border-ac bg-ac/8'
                      : cn('hover:border-ac/40', borderC, cardBg),
                  )}
                >
                  <div className={cn('font-body text-[12px] font-medium mb-0.5', i === active ? 'text-ac' : titleC)}>
                    {item.institution}
                  </div>
                  <div className={cn('font-body text-[11px]', bodyC)}>
                    {item.country}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Mobile dots ── */}
        <div className="flex items-center justify-center gap-2 mb-14 lg:hidden">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={cn(
                'w-2 h-2 rounded-full transition-all duration-200',
                i === active ? 'bg-ac w-6' : dotInactive,
              )}
            />
          ))}
        </div>

        {/* ── Partners logos strip ── */}
        {showPartners && (
          <div>
            <div className={cn('font-body text-[11px] font-medium tracking-[2px] uppercase mb-6 text-center', bodyC)}>
              {t('Ils nous font confiance', 'They trust us')}
            </div>
            <div className="flex items-center justify-center gap-6 flex-wrap">
              {PARTNERS.map((p) => (
                <div
                  key={p.name}
                  className={cn(
                    'flex items-center gap-2.5 px-5 py-3 border transition-all duration-200 hover:border-ac/40 cursor-default',
                    borderC,
                  )}
                >
                  <div className="w-8 h-8 bg-ac/10 flex items-center justify-center font-display text-[11px] text-ac flex-shrink-0">
                    {p.initials}
                  </div>
                  <div>
                    <div className={cn('font-body text-[12px] font-medium', titleC)}>{p.name}</div>
                    <div className={cn('font-body text-[10px]', bodyC)}>{p.country}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

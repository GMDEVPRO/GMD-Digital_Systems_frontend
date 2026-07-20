import { useNavigate } from 'react-router-dom'
import { Reveal } from '@/components/ui/Reveal'
import { Testimonials } from '@/components/ui/Testimonials'
import { Faq } from '@/components/ui/Faq'
import { useLang } from '@/context/LangContext'

// ─── All 6 service cards as shown in the screenshots ────────────────────────
const SERVICES = [
  // Row 1 — Consulting / Dev / Integration
  {
    row: 1,
    icon: '🧭',
    featured: true,
    tag: { fr: 'Conseil', en: 'Consulting' },
    title: { fr: 'Conseil Digital', en: 'Digital Consulting' },
    desc: {
      fr: "Audit de votre système d'information, stratégie de transformation numérique, accompagnement au changement et mesure du ROI.",
      en: 'Information system audit, digital transformation strategy, change management and ROI measurement.',
    },
    tags: ['Audit SI', 'Stratégie', 'ROI'],
    cta: { fr: 'NOUS CONTACTER', en: 'CONTACT US' },
    href: '/contact',
  },
  {
    row: 1,
    icon: '⚙️',
    featured: false,
    tag: { fr: 'Agency', en: 'Agency' },
    title: { fr: 'Développement sur mesure', en: 'Custom Development' },
    desc: {
      fr: 'Applications métier, API, intégrations Mobile Money et USSD. Stack Java / Spring Boot / React, livrée clé en main.',
      en: 'Business applications, APIs, Mobile Money and USSD integrations. Java / Spring Boot / React stack, delivered turnkey.',
    },
    tags: ['Java', 'Spring Boot', 'React', 'API REST'],
    cta: { fr: 'NOUS CONTACTER', en: 'CONTACT US' },
    href: '/contact',
  },
  {
    row: 1,
    icon: '🔗',
    featured: false,
    tag: { fr: 'Intégration', en: 'Integration' },
    title: { fr: 'Intégrations & API', en: 'Integrations & API' },
    desc: {
      fr: 'Connexion de vos systèmes existants — ERP, SIRH, Mobile Money, USSD, SMS. Migration et interopérabilité.',
      en: 'Connecting your existing systems — ERP, HRIS, Mobile Money, USSD, SMS. Migration and interoperability.',
    },
    tags: ['Mobile Money', 'USSD', 'SMS', 'Migration'],
    cta: { fr: 'NOUS CONTACTER', en: 'CONTACT US' },
    href: '/contact',
  },
  // Row 2 — SaaS products + Formation
  {
    row: 2,
    icon: '🎓',
    featured: false,
    tag: { fr: 'SaaS', en: 'SaaS' },
    title: { fr: 'EDUKIRA', en: 'EDUKIRA' },
    desc: {
      fr: 'Plateforme complète de gestion scolaire — notes, bulletins, présences, Mobile Money, offline-first.',
      en: 'Complete school management platform — grades, report cards, attendance, Mobile Money, offline-first.',
    },
    tags: ['SaaS', 'Gestion scolaire', 'Offline'],
    cta: { fr: 'DÉCOUVRIR EDUKIRA', en: 'DISCOVER EDUKIRA' },
    href: '/edukira',
  },
  {
    row: 2,
    icon: '👥',
    featured: false,
    tag: { fr: 'SaaS', en: 'SaaS' },
    title: { fr: 'STAFFONE', en: 'STAFFONE' },
    desc: {
      fr: 'Gestion RH et paie pour PME et institutions — contrats, congés, bulletins de salaire, Mobile Money.',
      en: 'HR and payroll management for SMEs and institutions — contracts, leave, payslips, Mobile Money.',
    },
    tags: ['SaaS', 'RH', 'Paie', 'Mobile Money'],
    cta: { fr: 'DÉCOUVRIR STAFFONE', en: 'DISCOVER STAFFONE' },
    href: '/staffone',
  },
  {
    row: 2,
    icon: '📋',
    featured: false,
    tag: { fr: 'Formation', en: 'Training' },
    title: { fr: 'Formation & Accompagnement', en: 'Training & Support' },
    desc: {
      fr: "Formation des équipes, documentation, support technique réactif 6j/7. En présentiel ou à distance.",
      en: 'Team training, documentation, reactive technical support 6d/7. On-site or remote.',
    },
    tags: ['Formation', 'Support', 'Documentation'],
    cta: { fr: 'NOUS CONTACTER', en: 'CONTACT US' },
    href: '/contact',
  },
]

const PROCESS = [
  {
    n: '1',
    fr: { t: 'Découverte',            d: "Analyse de vos besoins, audit de l'existant, définition des objectifs et périmètre." },
    en: { t: 'Discovery',             d: 'Needs analysis, existing system audit, objectives and scope definition.' },
  },
  {
    n: '2',
    fr: { t: 'Conception',            d: 'Architecture technique, maquettes UX/UI, planification des sprints.' },
    en: { t: 'Design',                d: 'Technical architecture, UX/UI wireframes, sprint planning.' },
  },
  {
    n: '3',
    fr: { t: 'Développement & Tests', d: 'Sprints de 2 semaines avec démo client. Tests unitaires, intégration et recette.' },
    en: { t: 'Development & Testing', d: '2-week sprints with client demos. Unit, integration and acceptance testing.' },
  },
  {
    n: '4',
    fr: { t: 'Livraison & Support',   d: 'Mise en production, formation, support post-livraison et documentation.' },
    en: { t: 'Delivery & Support',    d: 'Production deployment, training, post-delivery support and documentation.' },
  },
]

export function ServicesPage() {
  const { t } = useLang()
  const navigate = useNavigate()

  return (
    <>
      {/* ── Header ── */}
      <section className="bg-[#E8E8E6] px-10 pt-20 pb-10 max-sm:px-5 max-sm:pt-12">
        <div className="max-w-[1280px] mx-auto">
          <Reveal variant="fade-up"><div className="eyebrow mb-4">{t('Conseil & Développement', 'Consulting & Development')}</div></Reveal>
          <Reveal variant="fade-up" delay={80}><h1 className="font-display text-[clamp(40px,6.5vw,90px)] leading-[1.05] text-ink mb-5">
            NOS<br /><span className="text-ac">SERVICES</span>
          </h1></Reveal>
          <Reveal variant="fade-up" delay={160}><p className="font-body text-[clamp(14px,1.5vw,18px)] font-light leading-relaxed text-muted max-w-[520px]">
            {t(
              'Au-delà de nos produits SaaS, GMD Digital Systems accompagne les institutions africaines dans leur transformation numérique — de l\'audit à la livraison.',
              'Beyond our SaaS products, GMD Digital Systems supports African institutions through their complete digital transformation — from audit to delivery.',
            )}
          </p></Reveal>
        </div>
      </section>

      {/* ── Services grid — Row 1 ── */}
      <section className="bg-[#E8E8E6] px-10 pb-4 max-sm:px-5">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {SERVICES.filter((s) => s.row === 1).map((s, i) => (
              <Reveal key={s.title.fr} variant="fade-up" delay={i * 80} className="h-full">
                <ServiceCard s={s} t={t} navigate={navigate} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services grid — Row 2 ── */}
      <section className="bg-[#E8E8E6] px-10 pt-4 pb-16 max-sm:px-5">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {SERVICES.filter((s) => s.row === 2).map((s, i) => (
              <Reveal key={s.title.fr} variant="fade-up" delay={i * 80} className="h-full">
                <ServiceCard s={s} t={t} navigate={navigate} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Notre Processus ── */}
      <section className="bg-[#D4D7E3] py-20 px-10 max-sm:px-5">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-20">
            <div>
              <div className="div-ac" />
              <h2 className="font-display text-[clamp(28px,3.5vw,42px)] leading-snug text-ink mb-4">
                NOTRE<br />PROCESSUS
              </h2>
              <p className="font-body text-[14px] font-light text-muted leading-relaxed">
                {t(
                  'Chaque mission suit un processus rigoureux, de la découverte à la livraison.',
                  'Every project follows a rigorous process, from discovery to delivery.',
                )}
              </p>
            </div>
            <div>
              {PROCESS.map((p, i) => (
                <Reveal key={p.n} variant="fade-left" delay={i * 80}><div className="grid grid-cols-[64px_1fr] gap-5 py-8 border-b border-black/10 last:border-0 items-start">
                  <span className="font-display text-[56px] text-ink/10 leading-[.85]">{p.n}</span>
                  <div>
                    <div className="font-display text-[13px] tracking-[1.5px] uppercase text-ink mb-1.5">
                      {t(p.fr.t, p.en.t)}
                    </div>
                    <p className="font-body text-[13px] font-light leading-[1.7] text-muted">
                      {t(p.fr.d, p.en.d)}
                    </p>
                  </div>
                </div></Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <Testimonials showPartners={true} dark={false} />

      {/* ── FAQ général ── */}
      <Faq
        context="general"
        dark={false}
        columns={true}
        title={{ fr: 'Questions fréquentes', en: 'Frequently asked questions' }}
        subtitle={{ fr: 'Tout ce que vous devez savoir sur GMD Digital Systems.', en: 'Everything you need to know about GMD Digital Systems.' }}
      />

      {/* ── CTA Banner — dark, like screenshot 7 ── */}
      <section className="bg-dark py-20 px-10 max-sm:px-5">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-10 flex-wrap">
          <div>
            <h2 className="font-display text-[clamp(28px,4vw,56px)] text-white leading-snug mb-2">
              {t('PARLEZ-NOUS DE VOTRE PROJET', 'TELL US ABOUT YOUR PROJECT')}
            </h2>
            <p className="font-body text-[15px] font-light text-white/45">
              {t(
                'Un projet de développement, une mission de conseil ? Notre équipe vous répond sous 24h.',
                'A development project, consulting mission? Our team responds within 24 hours.',
              )}
            </p>
          </div>
          <button
            onClick={() => navigate('/contact')}
            className="font-display text-[11px] tracking-[2px] uppercase px-8 py-4 bg-ac text-white border-0 cursor-pointer hover:bg-ac-2 transition-colors flex-shrink-0"
          >
            {t('OBTENIR UN DEVIS', 'GET A QUOTE')}
          </button>
        </div>
      </section>
    </>
  )
}

/* ─── Service Card Component ─────────────────────────────────────────────── */
function ServiceCard({ s, t, navigate }: { s: typeof SERVICES[0]; t: (fr: string, en: string) => string; navigate: (href: string) => void }) {
  return (
    <div
      className={`flex flex-col h-full border transition-all duration-200 overflow-hidden relative ${
        s.featured ? 'bg-dark border-transparent' : 'bg-white border-black/6 hover:shadow-card hover:-translate-y-0.5'
      }`}
    >
      {/* Top accent line on hover */}
      {!s.featured && (
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-ac scale-x-0 hover:scale-x-100 transition-transform duration-300 origin-left" />
      )}

      <div className="p-9 flex flex-col flex-1">
        {/* Icon */}
        <span className="text-[28px] mb-5 block">{s.icon}</span>

        {/* Tag line */}
        <div className={`font-body text-[10px] font-medium tracking-[2.5px] uppercase mb-3 flex items-center gap-2 before:content-[''] before:w-3.5 before:h-px before:bg-ac text-ac`}>
          {t(s.tag.fr, s.tag.en)}
        </div>

        {/* Title */}
        <h3 className={`font-display text-[clamp(18px,2vw,22px)] mb-3 leading-snug ${s.featured ? 'text-white' : 'text-ink'}`}>
          {t(s.title.fr, s.title.en)}
        </h3>

        {/* Description — flex-1 pushes tags+CTA to bottom */}
        <p className={`font-body text-[13px] font-light leading-[1.7] mb-5 flex-1 ${s.featured ? 'text-white/45' : 'text-muted'}`}>
          {t(s.desc.fr, s.desc.en)}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {s.tags.map((tag) => (
            <span
              key={tag}
              className={`font-body text-[11px] px-2.5 py-0.5 border ${
                s.featured ? 'border-white/10 text-white/30' : 'border-black/10 text-muted bg-[#E8E8E6]'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA — always at bottom */}
        <button
          onClick={() => navigate(s.href)}
          className={`font-display text-[10px] tracking-[2px] uppercase px-5 py-3 border-0 cursor-pointer transition-all duration-200 self-start ${
            s.featured
              ? 'bg-white/10 text-white border border-white/20 hover:bg-white hover:text-ink'
              : 'bg-ink text-white hover:bg-ac'
          }`}
        >
          {t(s.cta.fr, s.cta.en)}
        </button>
      </div>
    </div>
  )
}

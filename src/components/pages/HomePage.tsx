import React from 'react'
import { Reveal } from '@/components/ui/Reveal'
import { useNavigate } from 'react-router-dom'
import { Testimonials } from '@/components/ui/Testimonials'
import { Faq } from '@/components/ui/Faq'
import { useLang } from '@/context/LangContext'
import { ServicesTeaser } from '@/components/pages/ServicesTeaser'

// ── YouTube demo video IDs — replace with real IDs when published ──
const YOUTUBE = {
  edukira:  'dQw4w9WgXcQ', // TODO: replace with real EDUKIRA demo video ID
  staffone: 'dQw4w9WgXcQ', // TODO: replace with real STAFFONE demo video ID
}

/* ── Africa image — PNG directo do ficheiro público ── */
function AfricaBg() {
  return (
    <img
      src="/africa-network.png"
      alt=""
      aria-hidden="true"
      style={{
        position: 'absolute',
        right: '2%',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '50%',
        maxWidth: '620px',
        opacity: 0.22,
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  )
}

/* ── Starburst ── */
function Starburst({ size = 80, className = '', style }: { size?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} style={style}>
      <g transform="translate(50,50)">
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1="0" y1="-44" x2="0" y2="44" stroke="#1C1F2A" strokeWidth="1.8" transform={`rotate(${i * 15})`} />
        ))}
      </g>
    </svg>
  )
}

/* ── Product plan card ── */
interface PlanCardProps {
  product: 'edukira' | 'staffone'
  bg: string
  name: [string, string]         // [prefix, em]
  tag: { fr: string; en: string }
  desc: { fr: string; en: string }
  highlights: { fr: string[]; en: string[] }
  starterPrice: string
  youtubeId: string
}

function ProductPlanCard({ product, bg, name, tag, desc, highlights, starterPrice, youtubeId }: PlanCardProps) {
  const { t } = useLang()
  const navigate = useNavigate()

  const openDemo = () => {
    window.open(`https://www.youtube.com/watch?v=${youtubeId}`, '_blank', 'noreferrer')
  }

  return (
    <div className="flex flex-col border border-black/10 overflow-hidden">
      {/* Dark visual header */}
      <div className="h-[220px] flex flex-col items-start justify-between p-7 relative overflow-hidden" style={{ background: bg }}>
        {/* Starburst decoration */}
        <svg viewBox="0 0 100 100" width="60" height="60" className="absolute right-5 top-5 opacity-10">
          <g transform="translate(50,50)">
            {Array.from({ length: 12 }).map((_, i) => (
              <line key={i} x1="0" y1="-44" x2="0" y2="44" stroke="#fff" strokeWidth="1.5" transform={`rotate(${i * 15})`} />
            ))}
          </g>
        </svg>

        <div>
          <div className="font-body text-[10px] font-medium tracking-[2.5px] uppercase text-ac mb-2 flex items-center gap-2 before:content-[''] before:w-3 before:h-px before:bg-ac">
            {t(tag.fr, tag.en)}
          </div>
          <div className="font-display text-[42px] leading-none text-white">
            {name[0]}<em className="not-italic text-ac">{name[1]}</em>
          </div>
        </div>

        <div className="flex items-end gap-1">
          <span className="font-body text-[10px] text-white/30 uppercase tracking-[1px]">{t('À partir de', 'Starting at')}</span>
          <span className="font-display text-[22px] text-white leading-none ml-1">${starterPrice}</span>
          <span className="font-body text-[11px] text-white/30 mb-0.5">/mo</span>
        </div>
      </div>

      {/* Card body */}
      <div className="bg-white p-7 flex flex-col flex-1">
        <p className="font-body text-[13px] font-light leading-relaxed text-muted mb-5">
          {t(desc.fr, desc.en)}
        </p>

        {/* Feature highlights */}
        <ul className="flex flex-col gap-2 mb-7 flex-1">
          {t(highlights.fr, highlights.en).map((h: string) => (
            <li key={h} className="flex items-center gap-2.5 font-body text-[13px] text-ink">
              <span className="w-1.5 h-1.5 rounded-full bg-ac flex-shrink-0" />
              {h}
            </li>
          ))}
        </ul>

        {/* Buttons */}
        <div className="flex flex-col gap-2.5">
          {/* ACCESS → plans page */}
          <button
            onClick={() => navigate(`/${product}/plans`)}
            className="w-full font-display text-[10px] tracking-[2px] uppercase py-3.5 bg-ink text-white border-0 cursor-pointer hover:bg-ac transition-colors duration-200"
          >
            {t('VOIR LES PLANS & TARIFS', 'VIEW PLANS & PRICING')}
          </button>

          {/* FREE DEMO → YouTube */}
          <button
            onClick={openDemo}
            className="w-full font-display text-[10px] tracking-[2px] uppercase py-3 bg-transparent text-ink border-2 border-ink cursor-pointer hover:bg-ink hover:text-white transition-all duration-200 flex items-center justify-center gap-2"
          >
            <span className="text-base">▶</span>
            {t('DÉMO VIDÉO GRATUITE', 'FREE VIDEO DEMO')}
          </button>
        </div>
      </div>
    </div>
  )
}

export function HomePage() {
  const navigate = useNavigate()
  const { t } = useLang()

  return (
    <>
      {/* ── HERO ── */}
      <section style={{ position: "relative", overflow: "hidden" }} className="min-h-[calc(100vh-68px)] bg-[#E8E8E6] flex items-center px-10 py-16 max-sm:px-5 max-sm:py-12 max-sm:min-h-auto">
        <AfricaBg />
        <Starburst style={{ position: "absolute", top: "48px", right: "calc(6% + 20px)", zIndex: 3, opacity: 0.7 }} className="max-sm:hidden" />
        <div style={{ position: "relative", zIndex: 2 }} className="max-w-[1280px] mx-auto w-full">
          <div className="max-w-[580px]">
            <div className="eyebrow mb-4">
              {t('Infrastructure digitale africaine', "Africa's digital infrastructure")}
            </div>
            <p className="font-display text-[clamp(16px,2vw,26px)] text-ink mb-1.5">
              {t('La plateforme qui', 'The platform that')}
            </p>
            <h1 className="font-display text-[clamp(40px,6vw,88px)] leading-[.95] text-ink mb-7">
              {t('CONNECTE', 'CONNECTS')}<br />
              <em className="not-italic text-ac">{t("L'AFRIQUE", 'AFRICA')}</em>
            </h1>
            <p className="font-body text-[clamp(14px,1.5vw,18px)] font-light leading-relaxed text-muted max-w-[420px] mb-9">
              {t(
                'EDUKIRA et STAFFONE — deux produits SaaS conçus pour les écoles, PME et institutions africaines. Offline-first, Mobile Money intégré, 4 langues.',
                'EDUKIRA and STAFFONE — two SaaS products built for African schools, SMEs and institutions. Offline-first, Mobile Money native, 4 languages.',
              )}
            </p>
            <div className="flex gap-3 flex-wrap">
              <button className="btn btn-dark" onClick={() => navigate('/edukira/plans')}>
                PLANS EDUKIRA
              </button>
              <button className="btn btn-ghost" onClick={() => navigate('/staffone/plans')}>
                PLANS STAFFONE
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── NOS PRODUITS — modelo 2: texto esquerda + grid escuro direita ── */}
      <section className="sec-light">
        <div className="max-w-[1280px] mx-auto px-10 max-sm:px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

            {/* Esquerda — texto + botões */}
            <Reveal variant="fade-up">
              <div>
                <div className="div-ink" />
                <h2 className="font-display text-[clamp(40px,5.5vw,72px)] leading-[1.0] text-ink mb-6">
                  NOS<br />PRODUITS
                </h2>
                <p className="font-body text-[clamp(14px,1.4vw,16px)] font-light text-muted leading-relaxed mb-8 max-w-[420px]">
                  {t(
                    "GMD Digital Systems est synonyme de qualité, de focus sur les besoins africains et d'engagement envers nos clients institutionnels. Offline-first, Mobile Money natif, conforme aux réglementations locales.",
                    "GMD Digital Systems stands for quality, African focus, and institutional commitment. Offline-first, Mobile Money native, locally compliant.",
                  )}
                </p>
                <div className="flex flex-col gap-2.5 w-fit">
                  <button
                    className="btn btn-dark"
                    onClick={() => navigate('/edukira/plans')}
                  >
                    {t('VOIR LES PLANS & TARIFS', 'VIEW PLANS & PRICING')}
                  </button>
                  <button
                    className="btn btn-ghost flex items-center gap-2"
                    onClick={() => window.open(`https://www.youtube.com/watch?v=${YOUTUBE.edukira}`, '_blank', 'noreferrer')}
                  >
                    <span>▶</span>
                    {t('DÉMO VIDÉO GRATUITE', 'FREE VIDEO DEMO')}
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Direita — grid escuro idêntico ao print 2 */}
            <div className="flex flex-col gap-2.5">
              {/* Topo — banner EDUKIRA | STAFFONE */}
              <Reveal variant="fade-up" delay={80}>
                <div
                  className="bg-dark flex items-center justify-center gap-8 py-14 cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => navigate('/edukira')}
                >
                  <span className="font-display text-[clamp(18px,2.5vw,28px)] text-white/15 select-none">EDUKIRA</span>
                  <div className="w-px h-10 bg-white/15" />
                  <span className="font-display text-[clamp(18px,2.5vw,28px)] text-white/15 select-none">STAFFONE</span>
                </div>
              </Reveal>

              {/* Base — 2 células clicáveis */}
              <div className="grid grid-cols-2 gap-2.5">
                <Reveal variant="fade-up" delay={140}>
                  <button
                    onClick={() => navigate('/edukira/plans')}
                    className="bg-[#0B1929] flex flex-col items-start justify-end p-7 h-[200px] w-full text-left cursor-pointer hover:opacity-90 transition-opacity border-0"
                  >
                    <span className="font-display text-[11px] tracking-[2.5px] text-teal/50 uppercase leading-relaxed">
                      SCHOOL<br />MANAGEMENT
                    </span>
                  </button>
                </Reveal>
                <Reveal variant="fade-up" delay={200}>
                  <button
                    onClick={() => navigate('/staffone/plans')}
                    className="bg-[#071521] flex flex-col items-start justify-end p-7 h-[200px] w-full text-left cursor-pointer hover:opacity-90 transition-opacity border-0"
                  >
                    <span className="font-display text-[11px] tracking-[2.5px] text-teal/50 uppercase leading-relaxed">
                      HR &<br />PAYROLL
                    </span>
                  </button>
                </Reveal>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="sec-dark">
        <div className="max-w-[1280px] mx-auto px-10 max-sm:px-5">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-20 items-start">
            <Reveal variant="fade-right">
            <div className="lg:sticky lg:top-[90px]">
              <h2 className="font-display text-[clamp(28px,3.5vw,42px)] text-white leading-[.9]">
                {t('COMMENT', 'HOW IT')}<br />
                {t('ÇA', '')}<br />
                <span className="text-ac">{t('MARCHE', 'WORKS')}</span>
              </h2>
            </div>
            </Reveal>
            <div>
              {[
                {
                  n: '1',
                  fr: { title: 'Inscription & Configuration', desc: 'Créez votre compte. Configurez votre organisation en moins de 10 minutes. Pas de serveur à installer.' },
                  en: { title: 'Sign up & Configure', desc: 'Create your account. Set up your organisation in under 10 minutes. No server required.' },
                },
                {
                  n: '2',
                  fr: { title: 'Import de vos données', desc: 'Importez vos employés ou élèves via CSV. STAFFONE et EDUKIRA se synchronisent automatiquement.' },
                  en: { title: 'Import your data', desc: 'Import employees or students via CSV. STAFFONE and EDUKIRA sync automatically.' },
                },
                {
                  n: '3',
                  fr: { title: 'Paiements Mobile Money', desc: 'Payez salaires et frais scolaires via MTN MoMo, Airtel Money ou Orange Money — directement depuis la plateforme.' },
                  en: { title: 'Mobile Money Payments', desc: 'Pay salaries and school fees via MTN MoMo, Airtel Money or Orange Money — directly from the platform.' },
                },
              ].map((step) => (
                <div key={step.n} className="grid grid-cols-[72px_1fr] gap-5 py-11 border-b border-white/5 last:border-0 items-start">
                  <span className="font-display text-[72px] text-white/10 leading-[.82]">{step.n}</span>
                  <div>
                    <div className="font-display text-[14px] tracking-[1.5px] uppercase text-white mb-2.5">
                      {t(step.fr.title, step.en.title)}
                    </div>
                    <p className="font-body text-sm font-light leading-[1.7] text-white/45">
                      {t(step.fr.desc, step.en.desc)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── NOS SERVICES (teaser) ── */}
      <ServicesTeaser />

      {/* ── TESTIMONIALS ── */}
      <Testimonials showPartners={true} />

      {/* ── FAQ ── */}
      <Faq context="general" columns={true} dark={false} />

      {/* ── CTA BAND ── */}
      <section className="bg-ac py-16 px-10 max-sm:px-5">
        <Reveal variant="scale-up">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-8 flex-wrap">
          <div>
            <h2 className="font-display text-[clamp(22px,3vw,38px)] text-white leading-snug mb-2">
              {t('Prêt à digitaliser votre institution ?', 'Ready to digitalise your institution?')}
            </h2>
            <p className="font-body text-[15px] font-light text-white/60">
              {t('Démo gratuite · Sans engagement · Réponse sous 24h', 'Free demo · No commitment · Reply within 24h')}
            </p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={() => navigate('/contact')}
              className="font-display text-[11px] tracking-[2px] uppercase px-7 py-3.5 bg-white text-ac border-0 cursor-pointer hover:bg-bg transition-colors"
            >
              {t('DEMANDER UNE DÉMO', 'REQUEST A DEMO')}
            </button>
            <button
              onClick={() => navigate('/services')}
              className="font-display text-[11px] tracking-[2px] uppercase px-7 py-3.5 bg-transparent text-white border-2 border-white/40 cursor-pointer hover:border-white transition-all"
            >
              {t('NOS SERVICES', 'OUR SERVICES')}
            </button>
          </div>
        </div>
        </Reveal>
      </section>
    </>
  )
}

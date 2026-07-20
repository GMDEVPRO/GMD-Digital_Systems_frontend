import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Reveal } from '@/components/ui/Reveal'
import { useLang } from '@/context/LangContext'
import { ContactForm } from '@/components/dashboard/ContactForm'

/* ── Starburst ── */
function Starburst({ size = 80, dark = false, className = '', style }: { size?: number; dark?: boolean; className?: string; style?: React.CSSProperties }) {
  const color = dark ? '#fff' : '#1C1F2A'
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} style={style}>
      <g transform="translate(50,50)">
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1="0" y1="-44" x2="0" y2="44" stroke={color} strokeWidth="1.8" transform={`rotate(${i * 15})`} />
        ))}
      </g>
    </svg>
  )
}

// Team data — replace photoUrl with real photo URLs
const TEAM_MEMBERS = [
  {
    name: 'Admin GMD',
    role: { fr: 'CEO & Fondateur', en: 'CEO & Founder' },
    location: 'São Paulo, Brésil',
    photoUrl: '', // TODO: set real photo URL
  },
  {
    name: 'Jean Support',
    role: { fr: 'Head of Support', en: 'Head of Support' },
    location: 'Kigali, Rwanda',
    photoUrl: '',
  },
  {
    name: 'Amara Finance',
    role: { fr: 'Directrice Finance', en: 'Finance Director' },
    location: 'Dakar, Sénégal',
    photoUrl: '',
  },
  {
    name: 'Koffi Mensah',
    role: { fr: 'Lead Developer', en: 'Lead Developer' },
    location: 'Abidjan, CI',
    photoUrl: '',
  },
  {
    name: 'Fatou Ndiaye',
    role: { fr: 'Product Manager', en: 'Product Manager' },
    location: 'Dakar, Sénégal',
    photoUrl: '',
  },
  {
    name: 'Grace Uwimana',
    role: { fr: 'Data & Commissions', en: 'Data & Commissions' },
    location: 'Kigali, Rwanda',
    photoUrl: '',
  },
]

function initials(name: string) {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
}

/* ── Team Card ── */
function TeamCard({ member }: { member: typeof TEAM_MEMBERS[0] }) {
  const { t } = useLang()
  return (
    <div className="bg-white border border-black/10 overflow-hidden group">
      {/* Photo or fallback */}
      <div className="h-[200px] bg-dark relative overflow-hidden flex items-center justify-center">
        {member.photoUrl ? (
          <img
            src={member.photoUrl}
            alt={member.name}
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-ac/20 flex items-center justify-center font-display text-[24px] text-white/80 border border-ac/30">
              {initials(member.name)}
            </div>
            <div className="font-body text-[10px] tracking-[2px] text-white/20 uppercase">
              {t('Photo à venir', 'Photo coming soon')}
            </div>
          </div>
        )}
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-ac/0 group-hover:bg-ac/10 transition-all duration-300" />
      </div>
      {/* Info */}
      <div className="p-5">
        <div className="font-body text-[14px] font-medium text-ink">{member.name}</div>
        <div className="font-body text-[12px] text-ac mt-0.5">{t(member.role.fr, member.role.en)}</div>
        <div className="font-body text-[11px] text-muted mt-2">📍 {member.location}</div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   ABOUT PAGE
══════════════════════════════════════════════════════════ */
export function AboutPage() {
  const { t } = useLang()
  const navigate = useNavigate()

  return (
    <>
      {/* ── Hero — dark square left + ABOUT US right + starburst top-right ── */}
      <section className="bg-bg px-10 max-sm:px-5 relative overflow-hidden">
        {/* Starburst noir en haut à droite */}
        <Starburst
          size={110}
          className="absolute top-8 right-12 opacity-20 max-sm:hidden"
          style={{ position: 'absolute', top: '32px', right: '48px', opacity: 0.2, zIndex: 1 }}
        />

        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-[2]">

          {/* Carré sombre */}
          <Reveal variant="fade-right">
            <div className="bg-dark w-full aspect-square max-h-[520px] flex flex-col items-center justify-center">
              <div className="text-center px-8">
                <div className="font-display text-[clamp(52px,8vw,88px)] text-white/8 leading-none tracking-wide">GMD</div>
                <div className="font-display text-[11px] tracking-[4px] text-white/20 uppercase mt-3">DIGITAL SYSTEMS</div>
                <div className="flex gap-2 justify-center flex-wrap mt-6">
                  <span className="px-3 py-1 bg-ac/30 text-[11px] text-[#d4916b] font-body">São Paulo · Brésil</span>
                  <span className="px-3 py-1 bg-ac/20 text-[11px] text-[#d4916b] font-body">Kigali · Rwanda</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ABOUT US */}
          <Reveal variant="fade-left" delay={100}>
            <h1 className="font-display text-[clamp(72px,11vw,140px)] leading-[0.95] text-ink">
              ABOUT<br />US
            </h1>
          </Reveal>

        </div>
      </section>

      {/* ── Story ── */}
      <div className="border-t border-b border-black/10 py-20">
        <div className="max-w-[1280px] mx-auto px-10 max-sm:px-5 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <Reveal variant="fade-right">
          <div>
            <div className="div-ink" />
            <p className="t-body mb-3.5">
              {t(
                "GMD Digital Systems a été créé avec une conviction simple : l'Afrique mérite des outils numériques conçus pour elle — pas des logiciels occidentaux mal adaptés, trop chers, ou incapables de fonctionner sans internet.",
                "GMD Digital Systems was built on one conviction: Africa deserves digital tools designed for it — not overpriced Western software that doesn't work offline.",
              )}
            </p>
          </div>
          <div>
            <p className="t-body mb-3.5">
              {t(
                "Fondée depuis São Paulo avec une implantation principale à Kigali (Rwanda), GMD Digital Systems Ltd opère dans 5 pays d'Afrique.",
                'Founded from São Paulo with a primary base in Kigali (Rwanda), GMD Digital Systems Ltd operates across 5 African countries.',
              )}
            </p>
            <p className="t-body">
              {t(
                "Notre ambition : devenir l'infrastructure digitale institutionnelle de référence en Afrique d'ici 2027.",
                'Our ambition: to become the reference institutional digital infrastructure across Africa by 2027.',
              )}
            </p>
          </div>
          </Reveal>
        </div>
      </div>

      {/* ── Mission / Vision ── */}
      <section className="sec-dark">
        <div className="max-w-[1280px] mx-auto px-10 max-sm:px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {[
              {
                heading: { fr: 'NOTRE MISSION', en: 'OUR MISSION' },
                body: { fr: "Démocratiser l'accès aux outils de gestion numérique pour les écoles, PME et institutions africaines — sans exiger internet permanent, sans compte bancaire préalable, dans la langue de chacun.", en: "Democratise access to digital management tools for African schools, SMEs and institutions — without requiring permanent internet, a bank account, or a single language." },
              },
              {
                heading: { fr: 'NOTRE VISION', en: 'OUR VISION' },
                body: { fr: "Un continent où chaque école et chaque entreprise dispose d'outils dignes de son ambition. GMD Digital Systems sera l'infrastructure silencieuse qui rend cela possible.", en: "A continent where every school and business has tools worthy of their ambition. GMD Digital Systems will be the silent infrastructure that makes it possible." },
              },
            ].map((mv, i) => (
              <Reveal key={mv.heading.fr} variant="fade-up" delay={i * 120}>
                <div>
                  <h2 className="font-display text-[clamp(28px,3.5vw,42px)] text-white mb-6">
                    {t(mv.heading.fr, mv.heading.en)}
                  </h2>
                  {/* Starburst à gauche du texte — exactement comme le print */}
                  <div className="flex items-start gap-5">
                    <Starburst size={38} dark className="opacity-35 flex-shrink-0 mt-1" />
                    <p className="font-body text-[clamp(13px,1.4vw,16px)] font-light leading-relaxed text-white/45">
                      {t(mv.body.fr, mv.body.en)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Notre Équipe ── */}
      <section className="sec-light">
        <div className="max-w-[1280px] mx-auto px-10 max-sm:px-5">
          <Reveal variant="fade-up"><div className="mb-12">
            <div className="div-ac" />
            <h2 className="font-display text-[clamp(28px,3.5vw,42px)] text-ink mb-4">
              {t('NOTRE ÉQUIPE', 'OUR TEAM')}
            </h2>
            <p className="t-body max-w-[420px]">
              {t(
                "Une équipe africaine et internationale, passionnée par la transformation numérique du continent.",
                "An African and international team, passionate about the continent's digital transformation.",
              )}
            </p>
          </div></Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {TEAM_MEMBERS.map((m, i) => (
              <Reveal key={m.name} variant="scale-up" delay={i * 60}>
                <TeamCard member={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact CTA ── */}
      <div className="bg-[#D4D7E3] py-24">
        <div className="max-w-[1280px] mx-auto px-10 max-sm:px-5 grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-20 items-start">
          <div>
            <h2 className="font-display text-[clamp(28px,3.5vw,42px)] leading-snug text-ink mb-4">
              {t('TRAVAILLONS\nENSEMBLE', "LET'S WORK\nTOGETHER").split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}
            </h2>
            <p className="font-body text-base font-light text-muted mb-4">
              {t("Vous souhaitez rejoindre l'équipe ou proposer un partenariat ?", 'Want to join the team or propose a partnership?')}
            </p>
            <div className="div-ac" />
          </div>
          <ContactForm />
        </div>
      </div>
    </>
  )
}

/* ══════════════════════════════════════════════════════════
   CONTACT PAGE
══════════════════════════════════════════════════════════ */
export function ContactPage() {
  const { t } = useLang()

  return (
    <>
      <div className="bg-bg">
        <div className="px-10 pt-[72px] max-sm:px-5 max-sm:pt-12">
          <div className="max-w-[1280px] mx-auto">
            <div className="eyebrow mb-3.5">{t('Nous contacter', 'Get in touch')}</div>
            <div className="font-display text-[clamp(40px,6.5vw,90px)] leading-[1.05] text-ink flex items-start justify-between flex-wrap gap-5">
              <div>CONTACT<br />US</div>
              <svg viewBox="0 0 100 100" width="100" height="100" className="flex-shrink-0 mt-3.5 opacity-70">
                <g transform="translate(50,50)">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <line key={i} x1="0" y1="-44" x2="0" y2="44" stroke="#1C1F2A" strokeWidth="1.3" transform={`rotate(${i * 15})`} />
                  ))}
                </g>
              </svg>
            </div>
            <div className="w-full h-[300px] bg-dark flex items-center justify-center -mt-10">
              <div className="flex flex-col items-center gap-2">
                <span className="font-display text-[11px] tracking-[3px] text-white/20 uppercase">GMD Digital Systems — São Paulo, Brésil</span>
                <span className="font-display text-[11px] tracking-[3px] text-white/20 uppercase">GMD Digital Systems — Kigali, Rwanda</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto px-10 max-sm:px-5 grid grid-cols-1 md:grid-cols-3 gap-[52px] py-[52px] border-b border-black/10">
          <div>
            <div className="font-display text-[12px] tracking-[2px] uppercase text-ink mb-2.5">Contacts</div>
            <div className="font-body text-[15px] font-light text-muted leading-[1.75]">
              <a href="mailto:hello@gmddigitalsystems.com" className="text-ac no-underline">hello@gmddigitalsystems.com</a><br />
              +250 700 000 000
            </div>
          </div>
          <div>
            <div className="font-display text-[12px] tracking-[2px] uppercase text-ink mb-2.5">{t('Adresse', 'Address')}</div>
            <div className="font-body text-[15px] font-light text-muted leading-[1.75]">KG 5 Ave, Kigali<br />Rwanda</div>
          </div>
          <div>
            <div className="font-display text-[12px] tracking-[2px] uppercase text-ink mb-2.5">{t('Heures', 'Hours')}</div>
            <div className="font-body text-[15px] font-light text-muted leading-[1.75]">
              {t('Lun – Ven : 8h – 18h (CAT)', 'Mon – Fri: 8am – 6pm (CAT)')}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#D4D7E3] py-24">
        <div className="max-w-[1280px] mx-auto px-10 max-sm:px-5 grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-20 items-start">
          <div>
            <h2 className="font-display text-[clamp(28px,3.5vw,42px)] leading-snug text-ink mb-4">
              {t('ENVOYEZ-\nNOUS UN\nMESSAGE', 'SEND US\nA MESSAGE').split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}
            </h2>
            <p className="font-body text-base font-light text-muted mb-4">
              {t('Écrivez-nous pour toute question ou demande.', 'Write to us for any question or request.')}
            </p>
            <div className="div-ac" />
          </div>
          <ContactForm />
        </div>
      </div>
    </>
  )
}

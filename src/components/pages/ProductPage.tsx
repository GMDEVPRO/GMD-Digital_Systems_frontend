import { useNavigate } from 'react-router-dom'
import { useLang } from '@/context/LangContext'
import { Reveal } from '@/components/ui/Reveal'
import { Testimonials } from '@/components/ui/Testimonials'
import { Faq } from '@/components/ui/Faq'
import { ContactForm } from '@/components/dashboard/ContactForm'
import { Check } from 'lucide-react'

type Product = 'edukira' | 'staffone'

const YOUTUBE: Record<string, string> = {
  edukira:  'dQw4w9WgXcQ',
  staffone: 'dQw4w9WgXcQ',
}

// ─── EDUKIRA Visual ───────────────────────────────────────────────────────────
function EdukiraVisual() {
  return (
    <div className="h-[520px] bg-[#0B1929] flex items-center justify-center">
      <div className="w-[84%] flex flex-col gap-1.5">
        <div className="bg-[#3d1500] px-3 py-2.5 rounded-t flex items-center justify-between">
          <span className="font-display text-[11px] text-white tracking-[2px] uppercase">EDUKIRA</span>
          <small className="text-[9px] text-white/45 font-body">École Al-Farouk · Dakar</small>
        </div>
        <div className="bg-white/4 rounded-b p-3 flex flex-col gap-1.5">
          <div className="grid grid-cols-2 gap-1.5">
            <div className="bg-white/6 rounded p-2.5">
              <div className="font-mono text-[17px] font-medium text-white">847</div>
              <div className="text-[8px] text-white/30 font-body mt-0.5">Élèves inscrits</div>
            </div>
            <div className="bg-white/6 rounded p-2.5">
              <div className="font-mono text-[17px] font-medium text-teal">24</div>
              <div className="text-[8px] text-white/30 font-body mt-0.5">Classes actives</div>
            </div>
          </div>
          <div className="h-px bg-white/5" />
          {[['Aminata Diallo — 3ème B','14.5/20','ok'],['Kwame Osei — Term. A','16.2/20','ok'],['Fatou Ndiaye — 6ème C','11.8/20','warn']].map(([n,g,t]) => (
            <div key={n} className="bg-white/4 h-[27px] rounded flex items-center px-2.5 gap-1.5">
              <span className="text-[9px] text-white/30 font-mono flex-1">{n}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[8px] font-body font-medium ${t==='ok'?'bg-teal/20 text-teal':'bg-warn/20 text-warn'}`}>{g}</span>
            </div>
          ))}
          <div className="h-px bg-white/5" />
          <div className="grid grid-cols-2 gap-1.5">
            <div className="bg-white/6 rounded p-2.5">
              <div className="font-mono text-[17px] font-medium text-warn">XOF 2.4M</div>
              <div className="text-[8px] text-white/30 font-body mt-0.5">Frais collectés</div>
            </div>
            <div className="bg-white/6 rounded p-2.5">
              <div className="font-mono text-[17px] font-medium text-teal">✓</div>
              <div className="text-[8px] text-white/30 font-body mt-0.5">Sync STAFFONE</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── STAFFONE Visual ──────────────────────────────────────────────────────────
function StaffoneVisual() {
  return (
    <div className="h-[520px] bg-[#071521] flex items-center justify-center">
      <div className="w-[84%] flex flex-col gap-1.5">
        <div className="bg-[#3d1500] px-3 py-2.5 rounded-t flex items-center justify-between">
          <span className="font-display text-[11px] text-white tracking-[2px] uppercase">STAFFONE</span>
          <small className="text-[9px] text-white/45 font-body">Kigali Tech Ltd · RW</small>
        </div>
        <div className="bg-white/4 rounded-b p-3 flex flex-col gap-1.5">
          <div className="grid grid-cols-2 gap-1.5">
            <div className="bg-white/6 rounded p-2.5">
              <div className="font-mono text-[17px] font-medium text-white">48</div>
              <div className="text-[8px] text-white/30 font-body mt-0.5">Employés actifs</div>
            </div>
            <div className="bg-white/6 rounded p-2.5">
              <div className="font-mono text-[17px] font-medium text-teal">RWF 12.4M</div>
              <div className="text-[8px] text-white/30 font-body mt-0.5">Masse salariale</div>
            </div>
          </div>
          <div className="h-px bg-white/5" />
          {[['Aminata Diallo · RH','Actif','ok'],['Jean Habimana · Dev','Payé ✓','blue'],['Grace Uwimana · Finance','Congé','warn']].map(([n,s,t]) => (
            <div key={n} className="bg-white/4 h-[27px] rounded flex items-center px-2.5 gap-1.5">
              <span className="text-[9px] text-white/30 font-mono flex-1">{n}</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[8px] font-body font-medium ${t==='ok'?'bg-teal/20 text-teal':t==='blue'?'bg-info/20 text-info':'bg-warn/20 text-warn'}`}>{s}</span>
            </div>
          ))}
          <div className="h-px bg-white/5" />
          <div className="grid grid-cols-2 gap-1.5">
            <div className="bg-white/6 rounded p-2.5">
              <div className="font-mono text-[17px] font-medium text-warn">3</div>
              <div className="text-[8px] text-white/30 font-body mt-0.5">Congés en attente</div>
            </div>
            <div className="bg-white/6 rounded p-2.5">
              <div className="font-mono text-[17px] font-medium text-teal">✓ MTN</div>
              <div className="text-[8px] text-white/30 font-body mt-0.5">Paiements OK</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Plans data ───────────────────────────────────────────────────────────────
const PLANS_DATA = {
  edukira: [
    {
      name: 'School Starter',
      price: '49', currency: 'USD',
      period: { fr: '/mois', en: '/month' },
      badge: null,
      desc: { fr: "Idéal pour les petites écoles primaires jusqu'à 300 élèves.", en: 'Ideal for small primary schools up to 300 students.' },
      features: {
        fr: ["Jusqu'à 300 élèves", '5 classes', 'Bulletins PDF automatiques', 'Suivi des présences', 'Paiement Mobile Money', 'Support email 5j/7'],
        en: ['Up to 300 students', '5 classes', 'Automatic PDF report cards', 'Attendance tracking', 'Mobile Money payment', 'Email support 5d/7'],
      },
      cta: { fr: 'COMMENCER GRATUITEMENT', en: 'START FREE' },
      featured: false,
    },
    {
      name: 'School Pro',
      price: '99', currency: 'USD',
      period: { fr: '/mois', en: '/month' },
      badge: { fr: 'POPULAIRE', en: 'POPULAR' },
      desc: { fr: "Pour les lycées et collèges jusqu'à 1 500 élèves.", en: 'For high schools up to 1,500 students.' },
      features: {
        fr: ["Jusqu'à 1 500 élèves", 'Classes illimitées', 'Bulletins + relevés PDF', 'Gestion des examens', 'Sync STAFFONE incluse', 'Paiement Mobile Money', 'Support prioritaire 7j/7'],
        en: ['Up to 1,500 students', 'Unlimited classes', 'PDF reports + transcripts', 'Exam management', 'STAFFONE sync included', 'Mobile Money payment', 'Priority support 7d/7'],
      },
      cta: { fr: 'DÉMARRER SCHOOL PRO', en: 'START SCHOOL PRO' },
      featured: true,
    },
    {
      name: 'School Network',
      price: '199', currency: 'USD',
      period: { fr: '/mois', en: '/month' },
      badge: null,
      desc: { fr: "Universités, réseaux d'écoles et complexes scolaires.", en: 'Universities, school networks and large complexes.' },
      features: {
        fr: ['Élèves illimités', 'Multi-campus', 'API & intégrations', 'Tableau de bord réseau', 'Gestion des frais avancée', 'Sync STAFFONE incluse', 'Account manager dédié', 'SLA 99.9%'],
        en: ['Unlimited students', 'Multi-campus', 'API & integrations', 'Network dashboard', 'Advanced fee management', 'STAFFONE sync included', 'Dedicated account manager', '99.9% SLA'],
      },
      cta: { fr: 'CONTACTER UN EXPERT', en: 'CONTACT AN EXPERT' },
      featured: false,
    },
  ],
  staffone: [
    {
      name: 'SME Pack',
      price: '39', currency: 'USD',
      period: { fr: '/mois', en: '/month' },
      badge: null,
      desc: { fr: "Pour les petites entreprises jusqu'à 25 employés.", en: 'For small businesses up to 25 employees.' },
      features: {
        fr: ["Jusqu'à 25 employés", 'Calcul paie automatique', 'Fiches de paie PDF', 'Paiement MTN MoMo', 'Gestion congés', 'Support email'],
        en: ['Up to 25 employees', 'Automatic payroll', 'PDF payslips', 'MTN MoMo payment', 'Leave management', 'Email support'],
      },
      cta: { fr: 'COMMENCER GRATUITEMENT', en: 'START FREE' },
      featured: false,
    },
    {
      name: 'Business Pack',
      price: '79', currency: 'USD',
      period: { fr: '/mois', en: '/month' },
      badge: { fr: 'POPULAIRE', en: 'POPULAR' },
      desc: { fr: "Pour les entreprises de 26 à 100 employés.", en: 'For companies with 26 to 100 employees.' },
      features: {
        fr: ["Jusqu'à 100 employés", 'Multi-devises (XOF, RWF, KES)', 'MTN MoMo + Airtel Money', 'Taux fiscaux locaux automatiques', 'Sync EDUKIRA incluse', 'Rapports RH avancés', 'Support prioritaire 7j/7'],
        en: ['Up to 100 employees', 'Multi-currency (XOF, RWF, KES)', 'MTN MoMo + Airtel Money', 'Automatic local tax rates', 'EDUKIRA sync included', 'Advanced HR reports', 'Priority support 7d/7'],
      },
      cta: { fr: 'DÉMARRER BUSINESS PACK', en: 'START BUSINESS PACK' },
      featured: true,
    },
    {
      name: 'Corporate / NGO',
      price: '149', currency: 'USD',
      period: { fr: '/mois', en: '/month' },
      badge: null,
      desc: { fr: 'ONG, institutions et entreprises de plus de 100 employés.', en: 'NGOs, institutions and companies over 100 employees.' },
      features: {
        fr: ['Employés illimités', 'Multi-pays & multi-sites', 'API complète', 'Audit RH', 'Contrats & avenants PDF', 'MTN + Airtel + Orange Money', 'Sync EDUKIRA incluse', 'Account manager dédié', 'SLA 99.9%'],
        en: ['Unlimited employees', 'Multi-country & multi-site', 'Full API', 'HR audit', 'PDF contracts & amendments', 'MTN + Airtel + Orange Money', 'EDUKIRA sync included', 'Dedicated account manager', '99.9% SLA'],
      },
      cta: { fr: 'CONTACTER UN EXPERT', en: 'CONTACT AN EXPERT' },
      featured: false,
    },
  ],
}

// ─── Product static data ──────────────────────────────────────────────────────
const PRODUCT_DATA = {
  edukira: {
    eyebrow: { fr: 'Produit · Gestion scolaire', en: 'Product · School Management' },
    title: ['EDU', 'KIRA'],
    desc: { fr: "La plateforme de gestion scolaire conçue pour l'Afrique. Notes, présences, bulletins, paiements scolarité — offline-first, 4 langues.", en: 'The school management platform built for Africa. Grades, attendance, report cards, payments — offline-first, 4 languages.' },
    tag: { fr: 'École · Lycée · Université', en: 'School · High School · University' },
    heading: { fr: 'GESTION SCOLAIRE\nCOMPLÈTE', en: 'COMPLETE SCHOOL\nMANAGEMENT' },
    body: { fr: "De l'inscription à la remise des bulletins, EDUKIRA couvre l'intégralité de la vie scolaire — même sans internet.", en: 'From enrollment to report cards, EDUKIRA covers every aspect of school life — even without internet.' },
    features: {
      fr: ['Gestion élèves — inscriptions, profils, classes', 'Saisie des notes & bulletins PDF automatiques', 'Suivi des présences & absences', 'Paiement frais scolaires via Mobile Money', 'Sync STAFFONE — paie enseignants automatique', 'Fonctionnement hors ligne (offline-first)'],
      en: ['Student management — enrollment, profiles, classes', 'Grade entry & automatic PDF report cards', 'Attendance & absence tracking', 'School fee payment via Mobile Money', 'STAFFONE sync — automatic teacher payroll', 'Fully offline capable (offline-first)'],
    },
    demoForm: { fr: 'DÉMO EDUKIRA', en: 'EDUKIRA DEMO' },
    faqContext: 'edukira' as const,
    testimonialFilter: 'EDUKIRA' as const,
    youtubeKey: 'edukira',
  },
  staffone: {
    eyebrow: { fr: 'Produit · RH & Paie', en: 'Product · HR & Payroll' },
    title: ['STAFF', 'ONE'],
    desc: { fr: 'La plateforme RH pour les entreprises africaines. Paie via Mobile Money, gestion congés, fiches de paie PDF — offline-first, multi-pays.', en: 'The HR platform for African businesses. Payroll via Mobile Money, leave management, PDF payslips — offline-first, multi-country.' },
    tag: { fr: 'PME, ONG, Institutions', en: 'SMEs, NGOs, Institutions' },
    heading: { fr: 'RH &\nPAIE\nMOBILE', en: 'HR &\nMOBILE\nPAYROLL' },
    body: { fr: 'Gérez vos employés, calculez les salaires et payez via Mobile Money — même sans internet.', en: 'Manage your staff, calculate salaries, and pay via Mobile Money — even without internet.' },
    features: {
      fr: ['Profils employés & contrats', 'Calcul paie automatique (taux locaux)', 'Paiement MTN MoMo / Airtel Money', 'Gestion congés & absences', 'Sync EDUKIRA — heures cours → paie'],
      en: ['Employee profiles & contracts', 'Automatic payroll (local tax rates)', 'Payment via MTN MoMo / Airtel Money', 'Leave & absence management', 'EDUKIRA sync — teaching hours → payroll'],
    },
    demoForm: { fr: 'DÉMO STAFFONE', en: 'STAFFONE DEMO' },
    faqContext: 'staffone' as const,
    testimonialFilter: 'STAFFONE' as const,
    youtubeKey: 'staffone',
  },
}

// ─── Plans section inline ─────────────────────────────────────────────────────
function PlansSection({ product, t, navigate }: { product: Product; t: (fr: string, en: string) => string; navigate: (href: string) => void }) {
  const plans = PLANS_DATA[product]

  return (
    <section className="bg-bg py-20 px-10 max-sm:px-5">
      <div className="max-w-[1280px] mx-auto">
        {/* Grid 3 plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} variant="fade-up" delay={i * 100}>
              <div className={`relative flex flex-col h-full border transition-all duration-200 ${plan.featured ? 'bg-dark border-transparent shadow-modal scale-[1.02]' : 'bg-white border-black/10 hover:shadow-card'}`}>
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-ac text-white font-display text-[9px] tracking-[2px] uppercase px-4 py-1.5 whitespace-nowrap">
                    {t(plan.badge.fr, plan.badge.en)}
                  </div>
                )}
                <div className="p-8 flex flex-col flex-1">
                  <div className={`font-display text-[13px] tracking-[2px] uppercase mb-4 ${plan.featured ? 'text-ac' : 'text-muted'}`}>
                    {plan.name}
                  </div>
                  <div className="mb-2">
                    <span className={`font-display text-[56px] leading-none ${plan.featured ? 'text-white' : 'text-ink'}`}>
                      ${plan.price}
                    </span>
                    <span className={`font-body text-[13px] ml-1 ${plan.featured ? 'text-white/40' : 'text-muted'}`}>
                      {plan.currency}{t(plan.period.fr, plan.period.en)}
                    </span>
                  </div>
                  <p className={`font-body text-[13px] font-light leading-relaxed mb-6 ${plan.featured ? 'text-white/50' : 'text-muted'}`}>
                    {t(plan.desc.fr, plan.desc.en)}
                  </p>
                  <div className={`h-px mb-6 ${plan.featured ? 'bg-white/10' : 'bg-black/10'}`} />
                  <ul className="flex flex-col gap-3 flex-1 mb-8">
                    {t(plan.features.fr, plan.features.en).map((feat: string) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check size={14} className={`flex-shrink-0 mt-0.5 ${plan.featured ? 'text-teal' : 'text-ac'}`} />
                        <span className={`font-body text-[13px] font-light leading-snug ${plan.featured ? 'text-white/70' : 'text-ink'}`}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => navigate('/contact')}
                    className={`w-full font-display text-[10px] tracking-[2px] uppercase py-3.5 border-0 cursor-pointer transition-all duration-200 ${plan.featured ? 'bg-ac text-white hover:bg-ac-2' : 'bg-ink text-white hover:bg-ac'}`}
                  >
                    {t(plan.cta.fr, plan.cta.en)}
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Note strip */}
        <Reveal variant="fade-up" delay={300}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-black/10">
            {[
              { icon: '🔒', title: { fr: 'Sans engagement', en: 'No commitment' }, desc: { fr: 'Annulez à tout moment. Pas de frais cachés.', en: 'Cancel anytime. No hidden fees.' } },
              { icon: '📶', title: { fr: 'Offline-first', en: 'Offline-first' }, desc: { fr: 'Fonctionne sans connexion internet. Sync automatique au retour.', en: 'Works without internet. Auto-syncs when back online.' } },
              { icon: '💬', title: { fr: 'Support inclus', en: 'Support included' }, desc: { fr: 'Équipe basée en Afrique, disponible en FR, EN, Arabe et Portugais.', en: 'Africa-based team, available in FR, EN, Arabic and Portuguese.' } },
            ].map((item) => (
              <div key={item.icon} className="flex gap-4 items-start">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <div className="font-display text-[13px] tracking-[1px] uppercase text-ink mb-1">{t(item.title.fr, item.title.en)}</div>
                  <p className="font-body text-[13px] font-light text-muted leading-relaxed">{t(item.desc.fr, item.desc.en)}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ─── Main ProductPage ─────────────────────────────────────────────────────────
interface ProductPageProps {
  product: Product
}

export function ProductPage({ product }: ProductPageProps) {
  const { t } = useLang()
  const navigate = useNavigate()
  const data = PRODUCT_DATA[product]
  const isEdukira = product === 'edukira'

  return (
    <>
      {/* ── Header ── */}
      <div className="bg-bg px-10 pt-20 pb-10 max-sm:px-5 max-sm:pt-12">
        <div className="max-w-[1280px] mx-auto">
          <Reveal variant="fade-up">
            <div className="eyebrow mb-3">{t(data.eyebrow.fr, data.eyebrow.en)}</div>
          </Reveal>
          <Reveal variant="fade-up" delay={80}>
            <h1 className="font-display text-[clamp(40px,6.5vw,90px)] leading-[1.05] text-ink mb-5">
              {data.title[0]}<em className="not-italic text-ac">{data.title[1]}</em>
            </h1>
          </Reveal>
          <Reveal variant="fade-up" delay={160}>
            <p className="t-body max-w-[500px]">{t(data.desc.fr, data.desc.en)}</p>
          </Reveal>
        </div>
      </div>

      {/* ── Features + Visual ── */}
      <div className="bg-bg pb-16">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 border-t border-black/10">
          {isEdukira ? (
            <>
              <div className="p-[72px_40px] max-sm:p-8">
                <FeaturesBlock data={data} t={t} />
              </div>
              <EdukiraVisual />
            </>
          ) : (
            <>
              <StaffoneVisual />
              <div className="p-[72px_40px] max-sm:p-8">
                <FeaturesBlock data={data} t={t} />
              </div>
            </>
          )}
        </div>
      </div>

      {/* ── Plans & Tarifs (avant testimonials) ── */}
      <div className="bg-bg pt-0 pb-0">
        <div className="max-w-[1280px] mx-auto px-10 max-sm:px-5 pt-16">
          <Reveal variant="fade-up">
            <div className="text-center mb-12">
              <div className="div-ac mx-auto" />
              <h2 className="font-display text-[clamp(28px,3.5vw,48px)] text-ink mb-3">
                PLANS & TARIFS
              </h2>
              <p className="font-body text-[15px] font-light text-muted max-w-[480px] mx-auto">
                {t(
                  'Choisissez le plan adapté. Tous les plans incluent le support, les mises à jour et le mode offline.',
                  'Choose the right plan. All plans include support, updates and offline mode.',
                )}
              </p>
            </div>
          </Reveal>
        </div>
        <PlansSection product={product} t={t} navigate={navigate} />
      </div>

      {/* ── Testimonials ── */}
      <Testimonials filter={data.testimonialFilter} showPartners={false} dark={false} />

      {/* ── FAQ ── */}
      <Faq
        context={data.faqContext}
        dark={false}
        subtitle={{ fr: 'Tout ce que vous devez savoir avant de vous lancer.', en: 'Everything you need to know before getting started.' }}
      />
    </>
  )
}

// ─── Features block (left column) ────────────────────────────────────────────
function FeaturesBlock({ data, t }: any) {
  return (
    <>
      <div className="font-body text-[11px] font-medium tracking-[2.5px] uppercase text-ac mb-3.5 flex items-center gap-2 before:content-[''] before:w-4 before:h-0.5 before:bg-ac">
        {t(data.tag.fr, data.tag.en)}
      </div>
      <h2 className="font-display text-[clamp(28px,3.5vw,42px)] leading-snug text-ink mb-4">
        {t(data.heading.fr, data.heading.en).split('\n').map((l: string, i: number) => (
          <span key={i}>{l}<br /></span>
        ))}
      </h2>
      <p className="font-body text-sm font-light leading-[1.7] text-muted mb-5 max-w-[420px]">
        {t(data.body.fr, data.body.en)}
      </p>
      <ul className="border-t border-black/10 mb-6">
        {t(data.features.fr, data.features.en).map((f: string, i: number) => (
          <Reveal key={f} variant="fade-left" delay={i * 50}>
            <li className="font-body text-[13px] font-light leading-relaxed text-ink py-2 border-b border-black/10 flex items-center gap-2.5 before:content-[''] before:w-1.5 before:h-1.5 before:rounded-full before:bg-ac before:flex-shrink-0">
              {f}
            </li>
          </Reveal>
        ))}
      </ul>

      {/* ── Bouton démo vidéo après la dernière feature ── */}
      <button
        onClick={() => window.open(`https://www.youtube.com/watch?v=${YOUTUBE[data.youtubeKey ?? 'edukira']}`, '_blank', 'noreferrer')}
        className="w-full font-display text-[10px] tracking-[2px] uppercase py-3.5 bg-transparent text-ink border border-ink cursor-pointer hover:bg-ink hover:text-white transition-all flex items-center justify-center gap-2"
      >
        <span>▶</span>
        {t('DÉMO VIDÉO GRATUITE', 'FREE VIDEO DEMO')}
      </button>
    </>
  )
}

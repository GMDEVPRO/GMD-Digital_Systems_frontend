import { useNavigate } from 'react-router-dom'
import { Reveal } from '@/components/ui/Reveal'
import { Faq } from '@/components/ui/Faq'
import { useLang } from '@/context/LangContext'
import { Check } from 'lucide-react'

type Product = 'edukira' | 'staffone'

// ─── Plan data ────────────────────────────────────────────────────────────────
const PLANS = {
  edukira: {
    color: '#0B1929',
    eyebrow: { fr: 'Plans & Tarifs · EDUKIRA', en: 'Plans & Pricing · EDUKIRA' },
    heading: ['EDU', 'KIRA'],
    intro: {
      fr: 'Choisissez le plan adapté à votre établissement. Tous les plans incluent le support, les mises à jour et le mode offline.',
      en: 'Choose the plan for your institution. All plans include support, updates and offline mode.',
    },
    plans: [
      {
        name: 'School Starter',
        price: { amount: '49', currency: 'USD', period: { fr: '/mois', en: '/month' } },
        badge: null,
        desc: { fr: 'Idéal pour les petites écoles primaires jusqu\'à 300 élèves.', en: 'Ideal for small primary schools up to 300 students.' },
        features: {
          fr: ['Jusqu\'à 300 élèves', '5 classes', 'Bulletins PDF automatiques', 'Suivi des présences', 'Paiement Mobile Money', 'Support email 5j/7'],
          en: ['Up to 300 students', '5 classes', 'Automatic PDF report cards', 'Attendance tracking', 'Mobile Money payment', 'Email support 5d/7'],
        },
        cta: { fr: 'COMMENCER GRATUITEMENT', en: 'START FREE' },
        featured: false,
      },
      {
        name: 'School Pro',
        price: { amount: '99', currency: 'USD', period: { fr: '/mois', en: '/month' } },
        badge: { fr: 'POPULAIRE', en: 'POPULAR' },
        desc: { fr: 'Pour les lycées et collèges jusqu\'à 1 500 élèves.', en: 'For high schools up to 1,500 students.' },
        features: {
          fr: ['Jusqu\'à 1 500 élèves', 'Classes illimitées', 'Bulletins + relevés PDF', 'Gestion des examens', 'Sync STAFFONE incluse', 'Paiement Mobile Money', 'Support prioritaire 7j/7'],
          en: ['Up to 1,500 students', 'Unlimited classes', 'PDF reports + transcripts', 'Exam management', 'STAFFONE sync included', 'Mobile Money payment', 'Priority support 7d/7'],
        },
        cta: { fr: 'DÉMARRER SCHOOL PRO', en: 'START SCHOOL PRO' },
        featured: true,
      },
      {
        name: 'School Network',
        price: { amount: '199', currency: 'USD', period: { fr: '/mois', en: '/month' } },
        badge: null,
        desc: { fr: 'Universités, réseaux d\'écoles et complexes scolaires.', en: 'Universities, school networks and large complexes.' },
        features: {
          fr: ['Élèves illimités', 'Multi-campus', 'API & intégrations', 'Tableau de bord réseau', 'Gestion des frais avancée', 'Sync STAFFONE incluse', 'Account manager dédié', 'SLA 99.9%'],
          en: ['Unlimited students', 'Multi-campus', 'API & integrations', 'Network dashboard', 'Advanced fee management', 'STAFFONE sync included', 'Dedicated account manager', '99.9% SLA'],
        },
        cta: { fr: 'CONTACTER UN EXPERT', en: 'CONTACT AN EXPERT' },
        featured: false,
      },
    ],
  },
  staffone: {
    color: '#071521',
    eyebrow: { fr: 'Plans & Tarifs · STAFFONE', en: 'Plans & Pricing · STAFFONE' },
    heading: ['STAFF', 'ONE'],
    intro: {
      fr: 'Des plans flexibles pour les PME, ONG et grandes institutions africaines.',
      en: 'Flexible plans for African SMEs, NGOs and large institutions.',
    },
    plans: [
      {
        name: 'SME Pack',
        price: { amount: '39', currency: 'USD', period: { fr: '/mois', en: '/month' } },
        badge: null,
        desc: { fr: 'Pour les petites entreprises jusqu\'à 25 employés.', en: 'For small businesses up to 25 employees.' },
        features: {
          fr: ['Jusqu\'à 25 employés', 'Calcul paie automatique', 'Fiches de paie PDF', 'Paiement MTN MoMo', 'Gestion congés', 'Support email'],
          en: ['Up to 25 employees', 'Automatic payroll', 'PDF payslips', 'MTN MoMo payment', 'Leave management', 'Email support'],
        },
        cta: { fr: 'COMMENCER GRATUITEMENT', en: 'START FREE' },
        featured: false,
      },
      {
        name: 'Business Pack',
        price: { amount: '79', currency: 'USD', period: { fr: '/mois', en: '/month' } },
        badge: { fr: 'POPULAIRE', en: 'POPULAR' },
        desc: { fr: 'Pour les entreprises de 26 à 100 employés.', en: 'For companies with 26 to 100 employees.' },
        features: {
          fr: ['Jusqu\'à 100 employés', 'Multi-devises (XOF, RWF, KES)', 'MTN MoMo + Airtel Money', 'Taux fiscaux locaux automatiques', 'Sync EDUKIRA incluse', 'Rapports RH avancés', 'Support prioritaire 7j/7'],
          en: ['Up to 100 employees', 'Multi-currency (XOF, RWF, KES)', 'MTN MoMo + Airtel Money', 'Automatic local tax rates', 'EDUKIRA sync included', 'Advanced HR reports', 'Priority support 7d/7'],
        },
        cta: { fr: 'DÉMARRER BUSINESS PACK', en: 'START BUSINESS PACK' },
        featured: true,
      },
      {
        name: 'Corporate / NGO',
        price: { amount: '149', currency: 'USD', period: { fr: '/mois', en: '/month' } },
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
  },
}

interface Props {
  product: Product
}

export function PlansPage({ product }: Props) {
  const { t } = useLang()
  const navigate = useNavigate()
  const data = PLANS[product]

  return (
    <>
      {/* ── Header ── */}
      <section className="px-10 pt-20 pb-16 max-sm:px-5 max-sm:pt-12" style={{ background: data.color }}>
        <div className="max-w-[1280px] mx-auto">
          <div className="eyebrow mb-4" style={{ color: '#5c2000' }}>
            {t(data.eyebrow.fr, data.eyebrow.en)}
          </div>
          <h1 className="font-display text-[clamp(40px,6.5vw,90px)] leading-[1.05] text-white mb-5">
            {data.heading[0]}<em className="not-italic text-ac">{data.heading[1]}</em>
          </h1>
          <p className="font-body text-[clamp(14px,1.5vw,18px)] font-light leading-relaxed text-white/50 max-w-[520px] mb-8">
            {t(data.intro.fr, data.intro.en)}
          </p>
          {/* Back link */}
          <button
            onClick={() => navigate(`/${product}`)}
            className="font-body text-[13px] text-white/40 hover:text-white transition-colors flex items-center gap-2"
          >
            ← {t(`Retour à ${product === 'edukira' ? 'EDUKIRA' : 'STAFFONE'}`, `Back to ${product === 'edukira' ? 'EDUKIRA' : 'STAFFONE'}`)}
          </button>
        </div>
      </section>

      {/* ── Plans grid ── */}
      <section className="bg-bg py-20 px-10 max-sm:px-5">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.plans.map((plan, i) => (
              <div
                key={plan.name}
                className={`relative flex flex-col border transition-all duration-200 ${
                  plan.featured
                    ? 'bg-dark border-transparent shadow-modal scale-[1.02]'
                    : 'bg-white border-black/10 hover:shadow-card'
                }`}
              >
                {/* Popular badge */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-ac text-white font-display text-[9px] tracking-[2px] uppercase px-4 py-1.5">
                    {t(plan.badge.fr, plan.badge.en)}
                  </div>
                )}

                <div className="p-8 flex-1 flex flex-col">
                  {/* Plan name */}
                  <div className={`font-display text-[13px] tracking-[2px] uppercase mb-4 ${plan.featured ? 'text-ac' : 'text-muted'}`}>
                    {plan.name}
                  </div>

                  {/* Price */}
                  <div className="mb-2">
                    <span className={`font-display text-[56px] leading-none ${plan.featured ? 'text-white' : 'text-ink'}`}>
                      ${plan.price.amount}
                    </span>
                    <span className={`font-body text-[13px] ml-1 ${plan.featured ? 'text-white/40' : 'text-muted'}`}>
                      USD{t(plan.price.period.fr, plan.price.period.en)}
                    </span>
                  </div>

                  {/* Description */}
                  <p className={`font-body text-[13px] font-light leading-relaxed mb-6 ${plan.featured ? 'text-white/50' : 'text-muted'}`}>
                    {t(plan.desc.fr, plan.desc.en)}
                  </p>

                  {/* Divider */}
                  <div className={`h-px mb-6 ${plan.featured ? 'bg-white/10' : 'bg-black/10'}`} />

                  {/* Features */}
                  <ul className="flex flex-col gap-3 flex-1 mb-8">
                    {t(plan.features.fr, plan.features.en).map((feat: string) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          size={14}
                          className={`flex-shrink-0 mt-0.5 ${plan.featured ? 'text-teal' : 'text-ac'}`}
                        />
                        <span className={`font-body text-[13px] font-light leading-snug ${plan.featured ? 'text-white/70' : 'text-ink'}`}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    onClick={() => navigate('/contact')}
                    className={`w-full font-display text-[10px] tracking-[2px] uppercase py-3.5 border-0 cursor-pointer transition-all duration-200 ${
                      plan.featured
                        ? 'bg-ac text-white hover:bg-ac-2'
                        : 'bg-ink text-white hover:bg-ac'
                    }`}
                  >
                    {t(plan.cta.fr, plan.cta.en)}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ── FAQ / note ── */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🔒',
                title: { fr: 'Sans engagement', en: 'No commitment' },
                desc: { fr: 'Annulez à tout moment. Pas de frais cachés.', en: 'Cancel anytime. No hidden fees.' },
              },
              {
                icon: '📶',
                title: { fr: 'Offline-first', en: 'Offline-first' },
                desc: { fr: 'Fonctionne sans connexion internet. Sync automatique au retour.', en: 'Works without internet. Auto-syncs when back online.' },
              },
              {
                icon: '💬',
                title: { fr: 'Support inclus', en: 'Support included' },
                desc: { fr: 'Équipe basée en Afrique, disponible en FR, EN, Arabe et Portugais.', en: 'Africa-based team, available in FR, EN, Arabic and Portuguese.' },
              },
            ].map((item, i) => (
              <Reveal key={item.icon} variant="fade-up" delay={i * 100}><div className="flex gap-4 items-start">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <div className="font-display text-[13px] tracking-[1px] uppercase text-ink mb-1">
                    {t(item.title.fr, item.title.en)}
                  </div>
                  <p className="font-body text-[13px] font-light text-muted leading-relaxed">
                    {t(item.desc.fr, item.desc.en)}
                  </p>
                </div>
              </div></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Pricing */}
      <Faq
        context="plans"
        dark={true}
        columns={true}
        title={{ fr: 'Questions sur les plans & tarifs', en: 'Plans & pricing questions' }}
        subtitle={{ fr: 'Sans engagement, sans surprise.', en: 'No commitment, no surprises.' }}
      />
    </>
  )
}

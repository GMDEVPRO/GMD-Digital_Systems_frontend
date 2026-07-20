import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLang } from '@/context/LangContext'
import { cn } from '@/utils/helpers'

// ─── FAQ data per context ─────────────────────────────────────────────────────
const FAQ_GENERAL = [
  {
    q: { fr: 'Vos produits fonctionnent-ils sans internet ?', en: 'Do your products work without internet?' },
    a: { fr: "Oui. EDUKIRA et STAFFONE sont conçus offline-first. Toutes les données sont stockées localement et synchronisées automatiquement dès que la connexion est rétablie. Idéal pour les zones à connectivité instable.", en: "Yes. EDUKIRA and STAFFONE are designed offline-first. All data is stored locally and automatically synced when connectivity is restored. Ideal for areas with unstable connectivity." },
  },
  {
    q: { fr: 'Quels opérateurs Mobile Money sont supportés ?', en: 'Which Mobile Money operators are supported?' },
    a: { fr: "MTN MoMo, Airtel Money et Orange Money. D'autres opérateurs peuvent être intégrés sur demande selon le pays.", en: "MTN MoMo, Airtel Money and Orange Money. Additional operators can be integrated on request depending on the country." },
  },
  {
    q: { fr: 'Dans quels pays êtes-vous disponibles ?', en: 'In which countries are you available?' },
    a: { fr: "Nous opérons dans 5 pays africains : Rwanda, Sénégal, Côte d'Ivoire, Mali et Maroc. Notre expansion continue — contactez-nous pour votre pays.", en: "We operate in 5 African countries: Rwanda, Senegal, Côte d'Ivoire, Mali and Morocco. Our expansion continues — contact us for your country." },
  },
  {
    q: { fr: 'En quelles langues sont disponibles vos produits ?', en: 'In which languages are your products available?' },
    a: { fr: "Français, English, العربية (Arabe) et Português. L'interface bascule en un clic.", en: "French, English, Arabic (العربية) and Portuguese. The interface switches in one click." },
  },
  {
    q: { fr: 'Puis-je essayer avant de souscrire ?', en: 'Can I try before subscribing?' },
    a: { fr: "Oui. Nous proposons une démo gratuite de 30 jours, sans carte bancaire. Un spécialiste vous accompagne lors de la prise en main.", en: "Yes. We offer a free 30-day demo, no credit card required. A specialist guides you through onboarding." },
  },
  {
    q: { fr: 'Mes données sont-elles sécurisées ?', en: 'Is my data secure?' },
    a: { fr: "Oui. Toutes les données sont chiffrées (AES-256 au repos, TLS en transit), hébergées dans des centres de données certifiés ISO 27001, avec sauvegardes quotidiennes et accès audité.", en: "Yes. All data is encrypted (AES-256 at rest, TLS in transit), hosted in ISO 27001-certified data centres, with daily backups and audited access." },
  },
]

const FAQ_EDUKIRA = [
  {
    q: { fr: 'EDUKIRA gère-t-il plusieurs établissements ?', en: 'Does EDUKIRA manage multiple institutions?' },
    a: { fr: "Oui, avec le plan School Network. Vous gérez plusieurs campus ou établissements depuis un seul tableau de bord, avec des données séparées par établissement.", en: "Yes, with the School Network plan. You manage multiple campuses or institutions from a single dashboard, with data separated by institution." },
  },
  {
    q: { fr: 'Les bulletins sont-ils personnalisables ?', en: 'Are report cards customisable?' },
    a: { fr: "Oui. Logo, entête, pied de page, couleurs, matières, coefficients et appréciations sont entièrement configurables. Le PDF est généré automatiquement à chaque relevé de notes.", en: "Yes. Logo, header, footer, colours, subjects, coefficients and comments are fully configurable. The PDF is automatically generated at each grade entry." },
  },
  {
    q: { fr: 'EDUKIRA se synchronise-t-il avec STAFFONE ?', en: 'Does EDUKIRA sync with STAFFONE?' },
    a: { fr: "Oui. La synchronisation bidirectionnelle est incluse dans les plans School Pro et Network. Les heures de cours des enseignants sont automatiquement converties en données de paie dans STAFFONE.", en: "Yes. Two-way synchronisation is included in the School Pro and Network plans. Teacher hours are automatically converted to payroll data in STAFFONE." },
  },
  {
    q: { fr: 'Combien d\'élèves peut gérer EDUKIRA ?', en: 'How many students can EDUKIRA manage?' },
    a: { fr: "De 300 élèves (Starter) à illimité (School Network). Les plans intermédiaires couvrent jusqu'à 1 500 élèves.", en: "From 300 students (Starter) to unlimited (School Network). Intermediate plans cover up to 1,500 students." },
  },
  {
    q: { fr: 'Les parents ont-ils accès à un espace dédié ?', en: 'Do parents have access to a dedicated space?' },
    a: { fr: "Oui. Un portail parents permet de consulter les notes, présences et bulletins, et de payer les frais scolaires via Mobile Money directement depuis leur téléphone.", en: "Yes. A parent portal lets them view grades, attendance and report cards, and pay school fees via Mobile Money directly from their phone." },
  },
]

const FAQ_STAFFONE = [
  {
    q: { fr: 'STAFFONE calcule-t-il les impôts locaux automatiquement ?', en: 'Does STAFFONE automatically calculate local taxes?' },
    a: { fr: "Oui. Les règles fiscales sont préconfigurées pour chaque pays (CNSS, IRPP, etc.). Elles sont mises à jour automatiquement à chaque changement réglementaire.", en: "Yes. Tax rules are pre-configured for each country (social security, income tax, etc.) and automatically updated with each regulatory change." },
  },
  {
    q: { fr: 'Peut-on payer les salaires par Mobile Money ?', en: 'Can we pay salaries via Mobile Money?' },
    a: { fr: "Oui. Les virements MTN MoMo, Airtel Money et Orange Money sont intégrés directement dans STAFFONE. La paie est déclenchée en un clic et les reçus sont générés automatiquement.", en: "Yes. MTN MoMo, Airtel Money and Orange Money transfers are integrated directly in STAFFONE. Payroll is triggered in one click and receipts are automatically generated." },
  },
  {
    q: { fr: 'STAFFONE gère-t-il les contrats et les congés ?', en: 'Does STAFFONE manage contracts and leave?' },
    a: { fr: "Oui. Contrats CDI/CDD/stage, renouvellements automatiques, alertes d'expiration, gestion des congés payés et des absences avec historique complet par employé.", en: "Yes. Permanent, fixed-term and internship contracts, automatic renewals, expiry alerts, paid leave and absence management with full per-employee history." },
  },
  {
    q: { fr: 'Combien d\'employés peut gérer STAFFONE ?', en: 'How many employees can STAFFONE manage?' },
    a: { fr: "De 25 (SME Pack) à illimité (Corporate/NGO). Chaque plan est adapté à la taille de votre organisation.", en: "From 25 (SME Pack) to unlimited (Corporate/NGO). Each plan is adapted to the size of your organisation." },
  },
  {
    q: { fr: 'STAFFONE se synchronise-t-il avec EDUKIRA ?', en: 'Does STAFFONE sync with EDUKIRA?' },
    a: { fr: "Oui. La synchronisation est incluse dans Business Pack et Corporate/NGO. Les heures de cours saisies dans EDUKIRA alimentent automatiquement la paie dans STAFFONE.", en: "Yes. Sync is included in Business Pack and Corporate/NGO plans. Teaching hours entered in EDUKIRA automatically feed payroll in STAFFONE." },
  },
]

const FAQ_PLANS = [
  {
    q: { fr: 'Y a-t-il un engagement de durée ?', en: 'Is there a minimum commitment?' },
    a: { fr: "Non. Tous nos plans sont sans engagement. Vous pouvez annuler ou changer de plan à tout moment sans frais.", en: "No. All our plans are commitment-free. You can cancel or change plan at any time with no fees." },
  },
  {
    q: { fr: 'Y a-t-il des frais cachés ?', en: 'Are there any hidden fees?' },
    a: { fr: "Non. Le prix affiché couvre tout : support, mises à jour, hébergement. Les seuls frais supplémentaires possibles sont les frais de transaction Mobile Money, facturés par l'opérateur.", en: "No. The displayed price covers everything: support, updates, hosting. The only possible additional costs are Mobile Money transaction fees, charged by the operator." },
  },
  {
    q: { fr: 'Comment fonctionne la période d\'essai ?', en: 'How does the trial period work?' },
    a: { fr: "30 jours gratuits, sans carte bancaire. Accès complet à toutes les fonctionnalités du plan choisi. Un spécialiste vous contacte sous 24h pour vous accompagner.", en: "30 days free, no credit card. Full access to all features of the chosen plan. A specialist contacts you within 24h to guide you." },
  },
  {
    q: { fr: 'Puis-je migrer vers un plan supérieur ?', en: 'Can I upgrade to a higher plan?' },
    a: { fr: "Oui, à tout moment. La différence est calculée au prorata du mois en cours. Aucune migration de données n'est nécessaire — tout est conservé.", en: "Yes, at any time. The difference is calculated pro-rata for the current month. No data migration needed — everything is preserved." },
  },
  {
    q: { fr: 'Proposez-vous des tarifs pour les ONG ?', en: 'Do you offer NGO pricing?' },
    a: { fr: "Oui. Nous proposons des tarifs préférentiels pour les ONG et les organisations à but non lucratif. Contactez-nous pour un devis personnalisé.", en: "Yes. We offer preferential pricing for NGOs and non-profit organisations. Contact us for a custom quote." },
  },
]

// Map context key to data
const FAQ_DATA = {
  general: FAQ_GENERAL,
  edukira: FAQ_EDUKIRA,
  staffone: FAQ_STAFFONE,
  plans: FAQ_PLANS,
}

// ─── Single accordion item ────────────────────────────────────────────────────
function FaqItem({
  q, a, isOpen, onToggle, dark,
}: {
  q: { fr: string; en: string }
  a: { fr: string; en: string }
  isOpen: boolean
  onToggle: () => void
  dark: boolean
}) {
  const { t } = useLang()

  return (
    <div className={cn('border-b last:border-0', dark ? 'border-white/10' : 'border-black/10')}>
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-4 py-5 text-left group"
      >
        <span className={cn(
          'font-body text-[15px] font-normal leading-snug transition-colors duration-200',
          dark
            ? isOpen ? 'text-white' : 'text-white/70 group-hover:text-white'
            : isOpen ? 'text-ink' : 'text-ink/70 group-hover:text-ink',
        )}>
          {t(q.fr, q.en)}
        </span>
        <ChevronDown
          size={18}
          className={cn(
            'flex-shrink-0 mt-0.5 transition-all duration-300',
            dark ? 'text-white/40' : 'text-muted',
            isOpen && 'rotate-180 text-ac',
          )}
        />
      </button>

      <div className={cn(
        'overflow-hidden transition-all duration-300 ease-in-out',
        isOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0',
      )}>
        <p className={cn(
          'font-body text-[14px] font-light leading-relaxed pb-5',
          dark ? 'text-white/50' : 'text-muted',
        )}>
          {t(a.fr, a.en)}
        </p>
      </div>
    </div>
  )
}

// ─── Main FAQ Component ───────────────────────────────────────────────────────
interface FaqProps {
  context?: keyof typeof FAQ_DATA  // which set to show
  dark?: boolean                   // dark background variant
  title?: { fr: string; en: string }
  subtitle?: { fr: string; en: string }
  columns?: boolean                // 2-column layout for many items
}

export function Faq({
  context = 'general',
  dark = false,
  title,
  subtitle,
  columns = false,
}: FaqProps) {
  const { t } = useLang()
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  const items = FAQ_DATA[context]

  const defaultTitles: Record<string, { fr: string; en: string }> = {
    general:  { fr: 'Questions fréquentes', en: 'Frequently asked questions' },
    edukira:  { fr: 'Questions sur EDUKIRA', en: 'EDUKIRA questions' },
    staffone: { fr: 'Questions sur STAFFONE', en: 'STAFFONE questions' },
    plans:    { fr: 'Questions sur les plans & tarifs', en: 'Plans & pricing questions' },
  }

  const resolvedTitle    = title    ?? defaultTitles[context]
  const bg = dark ? 'bg-dark' : 'bg-[#E8E8E6]'
  const titleC = dark ? 'text-white' : 'text-ink'

  // Split into 2 columns if needed
  const mid   = Math.ceil(items.length / 2)
  const left  = columns ? items.slice(0, mid)  : items
  const right = columns ? items.slice(mid)      : []

  const renderItems = (list: typeof items, offset = 0) =>
    list.map((item, i) => (
      <FaqItem
        key={i + offset}
        q={item.q}
        a={item.a}
        isOpen={openIdx === i + offset}
        onToggle={() => setOpenIdx(openIdx === i + offset ? null : i + offset)}
        dark={dark}
      />
    ))

  return (
    <section className={cn(bg, 'py-20 px-10 max-sm:px-5')}>
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="div-ac" />
          <h2 className={cn('font-display text-[clamp(24px,3vw,42px)] leading-snug mb-3', titleC)}>
            {t(resolvedTitle.fr, resolvedTitle.en).toUpperCase()}
          </h2>
          {subtitle && (
            <p className={cn('font-body text-[15px] font-light max-w-[520px]', dark ? 'text-white/45' : 'text-muted')}>
              {t(subtitle.fr, subtitle.en)}
            </p>
          )}
        </div>

        {/* Items */}
        {columns ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-20">
            <div>{renderItems(left, 0)}</div>
            <div>{renderItems(right, mid)}</div>
          </div>
        ) : (
          <div className="max-w-[780px]">
            {renderItems(left)}
          </div>
        )}
      </div>
    </section>
  )
}

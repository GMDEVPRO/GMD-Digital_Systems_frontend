import type { Client, Ticket, Commission, AuditEntry, TeamMember, DashboardKpis } from '@/types'

export const MOCK_CLIENTS: Client[] = [
  {
    id: 'c1', slug: 'lycee-alpha', name: 'Lycée Alpha de Dakar',
    product: 'EDUKIRA', plan: 'School Pro', status: 'ok',
    country: 'Sénégal', mrr: '$99/mois', adminEmail: 'admin@lycee-alpha.sn',
    lastSync: '2025-05-15 08:00', uptime: '99.7%', version: 'v2.4.1', dbSize: '1.2 GB',
    pendingFees: 'XOF 120K', techIssues: ['2 bulletins PDF bloqués (cache corrompu depuis v2.4)'],
    financeIssues: [],
  },
  {
    id: 'c2', slug: 'univ-kigali', name: 'Université de Kigali',
    product: 'EDUKIRA', plan: 'School Network', status: 'ok',
    country: 'Rwanda', mrr: '$199/mois', adminEmail: 'admin@univ-kigali.rw',
    lastSync: '2025-05-15 07:45', uptime: '99.9%', version: 'v2.4.1', dbSize: '8.7 GB',
    pendingFees: 'XOF 0', techIssues: [], financeIssues: [],
  },
  {
    id: 'c3', slug: 'ecole-belair', name: 'École Primaire Bel-Air',
    product: 'EDUKIRA', plan: 'School Starter', status: 'trial',
    country: "Côte d'Ivoire", mrr: '$49/mois', adminEmail: 'direction@belair.ci',
    lastSync: '2025-05-14 18:30', uptime: '98.1%', version: 'v2.3.9', dbSize: '320 MB',
    pendingFees: 'XOF 49K',
    techIssues: ["Compte admin bloqué — 5 tentatives échouées", 'Sync STAFFONE désactivée'],
    financeIssues: [],
  },
  {
    id: 'c4', slug: 'al-farouk', name: 'Complexe Al-Farouk',
    product: 'EDUKIRA', plan: 'School Pro', status: 'suspended',
    country: 'Maroc', mrr: '$99/mois', adminEmail: 'admin@alfarouk.ma',
    lastSync: '2025-04-13 12:00', uptime: '0% (suspendu)', version: 'v2.3.7', dbSize: '2.1 GB',
    pendingFees: 'XOF 297K (90j)',
    techIssues: ['Compte suspendu — données en lecture seule'],
    financeIssues: ['Non-paiement 90 jours'],
  },
  {
    id: 'c5', slug: 'kigali-tech', name: 'Kigali Tech Ltd',
    product: 'STAFFONE', plan: 'Business Pack', status: 'ok',
    country: 'Rwanda', mrr: 'XOF 480K', adminEmail: 'rh@kigalitech.rw',
    lastSync: '2025-05-15 09:00', uptime: '99.5%', version: 'v1.8.2', dbSize: '560 MB',
    pendingPayroll: 'RWF 0',
    techIssues: ['Webhook paie : timeout intermittent (ERR_CONN_RESET)'],
    financeIssues: ['1 virement MTN MoMo échoué — Habimana J. — XOF 142K'],
  },
  {
    id: 'c6', slug: 'ong-sahel', name: 'ONG Sahel Développement',
    product: 'STAFFONE', plan: 'Corporate/NGO', status: 'ok',
    country: 'Mali', mrr: 'XOF 860K', adminEmail: 'admin@sahel-ong.ml',
    lastSync: '2025-05-15 06:00', uptime: '99.2%', version: 'v1.8.2', dbSize: '1.8 GB',
    pendingPayroll: 'XOF 0', techIssues: [], financeIssues: [],
  },
  {
    id: 'c7', slug: 'batisseurs', name: 'Bâtisseurs du Futur SARL',
    product: 'STAFFONE', plan: 'SME Pack', status: 'trial',
    country: 'Sénégal', mrr: 'XOF 180K', adminEmail: 'dg@batisseurs.sn',
    lastSync: '2025-05-13 14:00', uptime: '97.0%', version: 'v1.7.9', dbSize: '210 MB',
    pendingPayroll: 'XOF 12K',
    techIssues: ['Import CSV échoué — format UTF-8 non détecté (ligne 14)'],
    financeIssues: [],
  },
]

export const MOCK_TICKETS: Ticket[] = [
  {
    id: 'TK-001', clientId: 'c1', priority: 'high', category: 'bug', status: 'open',
    description: "Bulletins PDF bloqués — génération échoue depuis v2.4",
    notes: '', operator: 'support@gmd.com', createdAt: '2025-05-15 09:14',
    resolvedAt: null, actions: ["Consulter les logs d'erreur"], finOnly: false,
    log: ['2025-05-15 09:14 — Ticket créé par support@gmd.com'],
  },
  {
    id: 'TK-002', clientId: 'c3', priority: 'medium', category: 'access', status: 'in_progress',
    description: "Compte admin bloqué après 5 tentatives de connexion",
    notes: 'Client a essayé de récupérer seul', operator: 'support@gmd.com',
    createdAt: '2025-05-14 11:05', resolvedAt: null,
    actions: ['Débloquer le compte'], finOnly: false,
    log: ['2025-05-14 11:05 — Ticket créé', '2025-05-14 11:30 — Déblocage initié'],
  },
  {
    id: 'TK-003', clientId: 'c5', priority: 'high', category: 'payment', status: 'open',
    description: 'Virement MTN MoMo échoué — Jean Habimana — XOF 142K bloquée',
    notes: '', operator: 'admin@gmd.com', createdAt: '2025-05-15 08:52',
    resolvedAt: null, actions: [], finOnly: true,
    log: ['2025-05-15 08:52 — Ticket créé automatiquement (webhook paiement)'],
  },
  {
    id: 'TK-004', clientId: 'c4', priority: 'medium', category: 'billing', status: 'open',
    description: 'Réactivation compte — paiement partiel XOF 100K reçu',
    notes: 'Accord paiement partiel en attente direction', operator: 'admin@gmd.com',
    createdAt: '2025-05-10 14:00', resolvedAt: null, actions: [], finOnly: true,
    log: ['2025-05-10 14:00 — Ticket créé par admin@gmd.com'],
  },
  {
    id: 'TK-005', clientId: 'c7', priority: 'medium', category: 'data', status: 'open',
    description: "Import CSV employés échoué — erreur UTF-8 ligne 14",
    notes: '', operator: 'support@gmd.com', createdAt: '2025-05-13 15:40',
    resolvedAt: null, actions: [], finOnly: false,
    log: ['2025-05-13 15:40 — Ticket créé par support@gmd.com'],
  },
]

export const MOCK_COMMISSIONS: Commission[] = [
  { id: 'cm1', clientId: 'c1', clientName: 'Lycée Alpha', product: 'EDUKIRA', amount: 990000, commission: 99000, currency: 'XOF', status: 'confirmed', date: '01/05/2025' },
  { id: 'cm2', clientId: 'c5', clientName: 'Kigali Tech Ltd', product: 'STAFFONE', amount: 480000, commission: 57600, currency: 'XOF', status: 'confirmed', date: '01/05/2025' },
  { id: 'cm3', clientId: 'c2', clientName: 'Université de Kigali', product: 'EDUKIRA', amount: 1990000, commission: 199000, currency: 'XOF', status: 'pending', date: '03/05/2025' },
]

export const MOCK_AUDIT: AuditEntry[] = [
  { id: 'a1', timestamp: '2025-05-15 09:14', action: 'Ticket TK-001 créé → Lycée Alpha / EDUKIRA', operator: 'support@gmd.com', type: 'TICKET' },
  { id: 'a2', timestamp: '2025-05-15 08:52', action: 'Commission calculée → Kigali Tech · XOF 57.6K', operator: 'system', type: 'AUTO' },
  { id: 'a3', timestamp: '2025-05-14 16:30', action: 'Accès audit → Université de Kigali / EDUKIRA', operator: 'support@gmd.com', type: 'AUDIT' },
  { id: 'a4', timestamp: '2025-05-14 11:05', action: "Client provisionné → École Bel-Air / EDUKIRA · Trial 30j", operator: 'admin@gmd.com', type: 'AUTO' },
  { id: 'a5', timestamp: '2025-05-13 14:22', action: 'Suspension → Complexe Al-Farouk / EDUKIRA · non-paiement', operator: 'admin@gmd.com', type: 'WARN' },
]

export const MOCK_TEAM: TeamMember[] = [
  { id: 't0', firstName: 'Gouver', lastName: 'GMD', position: 'Directeur Gouvernance', role: 'GMD_GOUVER', location: 'São Paulo, Brésil', joinDate: '2023-01-01', email: 'gouver@gmd.com' },
  { id: 't1', firstName: 'Admin', lastName: 'GMD', position: 'CEO & Fondateur', role: 'GMD_SUPER_ADMIN', location: 'São Paulo, Brésil', joinDate: '2023-01-01', email: 'admin@gmd.com' },
  { id: 't2', firstName: 'Jean', lastName: 'Support', position: 'Head of Support', role: 'GMD_SUPPORT', location: 'Kigali, Rwanda', joinDate: '2023-06-15', email: 'support@gmd.com' },
  { id: 't3', firstName: 'Amara', lastName: 'Finance', position: 'Directrice Finance', role: 'GMD_FINANCE', location: 'Dakar, Sénégal', joinDate: '2023-09-01', email: 'finance@gmd.com' },
  { id: 't4', firstName: 'Koffi', lastName: 'Mensah', position: 'Lead Developer', role: 'GMD_DEV', location: 'Abidjan, CI', joinDate: '2024-01-10' },
  { id: 't5', firstName: 'Fatou', lastName: 'Ndiaye', position: 'Product Manager', role: 'GMD_SUPPORT', location: 'Dakar, Sénégal', joinDate: '2024-03-20' },
  { id: 't6', firstName: 'Grace', lastName: 'Uwimana', position: 'Data & Commissions', role: 'GMD_FINANCE', location: 'Kigali, Rwanda', joinDate: '2024-05-05' },
]

export const MOCK_KPIS: DashboardKpis = {
  edukiraClients: 47,
  staffoneClients: 29,
  totalClients: 76,
  commissionsMonth: 4200000,
  commissionsCurrency: 'XOF',
  newClientsMonth: 4,
  edukiraUptime: 99.7,
  staffoneUptime: 99.5,
}

// ─── Chart data ───────────────────────────────────────────────────────────────
export const MOCK_MRR_CHART = [
  { month: 'Nov 24', edukira: 1_800_000, staffone: 720_000, total: 2_520_000 },
  { month: 'Déc 24', edukira: 2_100_000, staffone: 840_000, total: 2_940_000 },
  { month: 'Jan 25', edukira: 2_300_000, staffone: 920_000, total: 3_220_000 },
  { month: 'Fév 25', edukira: 2_450_000, staffone: 980_000, total: 3_430_000 },
  { month: 'Mar 25', edukira: 2_600_000, staffone: 1_040_000, total: 3_640_000 },
  { month: 'Avr 25', edukira: 2_700_000, staffone: 1_200_000, total: 3_900_000 },
  { month: 'Mai 25', edukira: 2_800_000, staffone: 1_400_000, total: 4_200_000 },
]

export const MOCK_CLIENTS_GROWTH = [
  { month: 'Nov 24', edukira: 34, staffone: 20 },
  { month: 'Déc 24', edukira: 37, staffone: 22 },
  { month: 'Jan 25', edukira: 40, staffone: 24 },
  { month: 'Fév 25', edukira: 42, staffone: 25 },
  { month: 'Mar 25', edukira: 44, staffone: 27 },
  { month: 'Avr 25', edukira: 46, staffone: 28 },
  { month: 'Mai 25', edukira: 47, staffone: 29 },
]

export const MOCK_COUNTRY_BREAKDOWN = [
  { country: 'Rwanda',       clients: 24, pct: 32 },
  { country: 'Sénégal',     clients: 20, pct: 26 },
  { country: "Côte d'Ivoire", clients: 14, pct: 18 },
  { country: 'Mali',        clients: 10, pct: 13 },
  { country: 'Maroc',       clients:  8, pct: 11 },
]

// ─── Notifications ────────────────────────────────────────────────────────────
export interface Notification {
  id: string
  type: 'ticket' | 'payment' | 'client' | 'system'
  title: { fr: string; en: string }
  body:  { fr: string; en: string }
  time: string
  read: boolean
  urgent: boolean
}

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', type: 'payment', title: { fr: 'Paiement échoué', en: 'Payment failed' }, body: { fr: 'MTN MoMo — Kigali Tech Ltd — XOF 142K', en: 'MTN MoMo — Kigali Tech Ltd — XOF 142K' }, time: 'Il y a 2 min', read: false, urgent: true },
  { id: 'n2', type: 'ticket',  title: { fr: 'Nouveau ticket #TK-001', en: 'New ticket #TK-001' }, body: { fr: 'Bulletins PDF bloqués — Lycée Alpha de Dakar', en: 'PDF report cards blocked — Lycée Alpha de Dakar' }, time: 'Il y a 14 min', read: false, urgent: true },
  { id: 'n3', type: 'client',  title: { fr: 'Nouveau client EDUKIRA', en: 'New EDUKIRA client' }, body: { fr: "École Bel-Air a démarré son trial 30j", en: "École Bel-Air started their 30-day trial" }, time: 'Il y a 1h', read: false, urgent: false },
  { id: 'n4', type: 'system',  title: { fr: 'Sync STAFFONE OK', en: 'STAFFONE sync OK' }, body: { fr: 'Synchronisation terminée — 76 clients mis à jour', en: 'Sync completed — 76 clients updated' }, time: 'Il y a 3h', read: true, urgent: false },
  { id: 'n5', type: 'payment', title: { fr: 'Commission reçue', en: 'Commission received' }, body: { fr: 'Université de Kigali — XOF 199K — CONFIRMED', en: 'University of Kigali — XOF 199K — CONFIRMED' }, time: 'Il y a 5h', read: true, urgent: false },
]

// ─── Onboarding checklist ─────────────────────────────────────────────────────
export interface OnboardingStep {
  id: string
  title: { fr: string; en: string }
  desc:  { fr: string; en: string }
  done: boolean
  link?: string
}

export const MOCK_ONBOARDING: OnboardingStep[] = [
  { id: 'o1', title: { fr: 'Configurer votre profil GMD', en: 'Set up your GMD profile' },            desc: { fr: 'Nom, rôle et localisation', en: 'Name, role and location' }, done: true },
  { id: 'o2', title: { fr: 'Ajouter votre premier client EDUKIRA', en: 'Add your first EDUKIRA client' }, desc: { fr: 'Provisionner un établissement scolaire', en: 'Provision a school institution' }, done: true },
  { id: 'o3', title: { fr: 'Configurer les webhooks Mobile Money', en: 'Configure Mobile Money webhooks' }, desc: { fr: 'MTN MoMo, Airtel Money, Orange Money', en: 'MTN MoMo, Airtel Money, Orange Money' }, done: false, link: '/contact' },
  { id: 'o4', title: { fr: 'Activer la synchronisation EDUKIRA↔STAFFONE', en: 'Enable EDUKIRA↔STAFFONE sync' }, desc: { fr: 'Connexion bidirectionnelle des données', en: 'Two-way data connection' }, done: false },
  { id: 'o5', title: { fr: 'Inviter votre équipe de support', en: 'Invite your support team' }, desc: { fr: 'Ajouter des membres avec les bons rôles', en: 'Add members with the right roles' }, done: false, link: '/dashboard' },
]

import { clsx, type ClassValue } from 'clsx'

/** Tailwind class merger */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

/** Format number as localized currency string */
export function formatCurrency(amount: number, currency = 'XOF') {
  return new Intl.NumberFormat('fr-FR').format(amount) + ' ' + currency
}

/** Get initials from first/last name */
export function initials(first: string, last: string) {
  return ((first[0] ?? '') + (last[0] ?? '')).toUpperCase()
}

/** Color map for status badges */
export const STATUS_COLORS = {
  ok:        { bg: 'bg-teal-bg', text: 'text-emerald-700' },
  trial:     { bg: 'bg-warn-bg', text: 'text-amber-700' },
  suspended: { bg: 'bg-danger-bg', text: 'text-red-700' },
  open:      { bg: 'bg-danger-bg', text: 'text-red-700' },
  in_progress:{ bg: 'bg-warn-bg', text: 'text-amber-700' },
  resolved:  { bg: 'bg-teal-bg', text: 'text-emerald-700' },
  confirmed: { bg: 'bg-teal-bg', text: 'text-emerald-700' },
  pending:   { bg: 'bg-warn-bg', text: 'text-amber-700' },
} as const

export const PRIORITY_ICONS = {
  low: '🟢',
  medium: '🟡',
  high: '🔴',
  critical: '🚨',
} as const

export const PRIORITY_LABELS = {
  fr: { low: 'Basse', medium: 'Moyenne', high: 'Haute', critical: 'Critique' },
  en: { low: 'Low',   medium: 'Medium',  high: 'High',  critical: 'Critical' },
}

export const CAT_LABELS = {
  bug: '🐛 Bug / Erreur système',
  data: '📊 Problème de données',
  access: '🔑 Accès / authentification',
  sync: '🔄 Synchronisation EDUKIRA↔STAFFONE',
  config: '⚙️ Configuration',
  other: '📋 Autre',
  payment: '💳 Paiement / Mobile Money',
  billing: '🧾 Facturation / commissions',
} as const

export const ACTIONS_BY_CAT: Record<string, string[]> = {
  bug:     ["Consulter les logs d'erreur", "Forcer une resynchronisation", "Vider le cache client", "Appliquer un hotfix", "Escalader au dev"],
  data:    ["Voir les données brutes", "Corriger un enregistrement", "Restaurer depuis backup", "Exporter les données client", "Réimporter CSV"],
  access:  ["Réinitialiser le mot de passe admin", "Débloquer le compte", "Régénérer le token SSO", "Vérifier les droits/rôles"],
  sync:    ["Forcer sync EDUKIRA↔STAFFONE", "Vérifier le webhook", "Reconfigurer l'intégration", "Consulter les logs sync"],
  config:  ["Modifier la configuration technique", "Reconfigurer les paramètres régionaux", "Réinitialiser les préférences"],
  other:   ["Contacter le client par email", "Planifier un appel support", "Créer une note interne", "Escalader à l'équipe"],
  payment: ["Vérifier le statut Mobile Money", "Relancer la transaction", "Marquer comme payé manuellement", "Contacter MTN/Airtel", "Générer facture de rectification"],
  billing: ["Émettre une facture", "Appliquer un avoir", "Modifier le plan", "Paiement partiel", "Déclencher une relance"],
}

/** Demo accounts for offline mode */
export const DEMO_ACCOUNTS = [
  { email: 'gouver@gmd.com',  password: 'gouver123',  firstName: 'Gouver', lastName: 'GMD',     role: 'GMD_GOUVER'      as const, id: 'u000' },
  { email: 'admin@gmd.com',   password: 'admin123',   firstName: 'Admin',  lastName: 'GMD',     role: 'GMD_SUPER_ADMIN' as const, id: 'u001' },
  { email: 'support@gmd.com', password: 'support123', firstName: 'Jean',   lastName: 'Support', role: 'GMD_SUPPORT'     as const, id: 'u002' },
  { email: 'finance@gmd.com', password: 'finance123', firstName: 'Amara',  lastName: 'Finance', role: 'GMD_FINANCE'     as const, id: 'u003' },
]

/** Roles that have full financial access (commissions, billing, finOnly tickets) */
export const FINANCE_ROLES: string[] = ['GMD_GOUVER', 'GMD_SUPER_ADMIN', 'GMD_FINANCE']

/** Roles that can manage team members (add/edit/delete) */
export const TEAM_MANAGER_ROLES: string[] = ['GMD_GOUVER', 'GMD_SUPER_ADMIN']

// ─── Generic CSV export ───────────────────────────────────────────────────────
export function exportCsv(filename: string, rows: Record<string, unknown>[]) {
  if (!rows.length) return
  const headers = Object.keys(rows[0])
  const lines = [
    headers.join(','),
    ...rows.map((row) =>
      headers
        .map((h) => {
          const val = String(row[h] ?? '')
          // Escape commas and quotes
          return val.includes(',') || val.includes('"') ? `"${val.replace(/"/g, '""')}"` : val
        })
        .join(','),
    ),
  ]
  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  downloadBlob(blob, `${filename}.csv`)
}

// ─── Simple XLSX export (tab-separated as .xlsx-compatible) ──────────────────
// For a real XLSX, import SheetJS (xlsx) — already in package.json
export function exportXlsx(filename: string, rows: Record<string, unknown>[], sheetName = 'Sheet1') {
  // Dynamically import xlsx to avoid bloating initial bundle
  import('xlsx').then(({ utils, writeFile }) => {
    const ws = utils.json_to_sheet(rows)
    const wb = utils.book_new()
    utils.book_append_sheet(wb, ws, sheetName)
    writeFile(wb, `${filename}.xlsx`)
  }).catch(() => {
    // Fallback to CSV if xlsx not available
    exportCsv(filename, rows)
  })
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

// ─── Domain-specific exporters ────────────────────────────────────────────────
import type { Client, Ticket, Commission } from '@/types'

export function exportClients(clients: Client[], format: 'csv' | 'xlsx' = 'csv') {
  const rows = clients.map((c) => ({
    ID: c.id,
    Nom: c.name,
    Produit: c.product,
    Plan: c.plan,
    Status: c.status,
    Pays: c.country,
    MRR: c.mrr,
    'Admin Email': c.adminEmail,
    'Dernière sync': c.lastSync,
    Uptime: c.uptime,
    Version: c.version,
    'DB Size': c.dbSize,
  }))
  const fn = `gmd_clients_${new Date().toISOString().slice(0, 10)}`
  format === 'xlsx' ? exportXlsx(fn, rows, 'Clients') : exportCsv(fn, rows)
}

export function exportTickets(tickets: Ticket[], format: 'csv' | 'xlsx' = 'csv') {
  const rows = tickets.map((t) => ({
    ID: t.id,
    'Client ID': t.clientId,
    Priorité: t.priority,
    Catégorie: t.category,
    Status: t.status,
    Description: t.description,
    Opérateur: t.operator,
    Créé: t.createdAt,
    Résolu: t.resolvedAt ?? '',
    'Finance only': t.finOnly ? 'Oui' : 'Non',
  }))
  const fn = `gmd_tickets_${new Date().toISOString().slice(0, 10)}`
  format === 'xlsx' ? exportXlsx(fn, rows, 'Tickets') : exportCsv(fn, rows)
}

export function exportCommissions(commissions: Commission[], format: 'csv' | 'xlsx' = 'csv') {
  const rows = commissions.map((c) => ({
    ID: c.id,
    Client: c.clientName,
    Produit: c.product,
    Montant: c.amount,
    Commission: c.commission,
    Devise: c.currency,
    Status: c.status,
    Date: c.date,
  }))
  const fn = `gmd_commissions_${new Date().toISOString().slice(0, 10)}`
  format === 'xlsx' ? exportXlsx(fn, rows, 'Commissions') : exportCsv(fn, rows)
}

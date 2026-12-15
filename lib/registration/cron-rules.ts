import type { SheetRow } from '@/lib/integrations/sheets'

/**
 * Which sheet rows the daily cron acts on (app/api/cron/send-pay-links).
 * Pure so they can be tested without Sheets or Brevo.
 */

const TICKED = new Set(['ja', 'true', 'waar', 'yes', '1'])

export const isTicked = (v: unknown): boolean => TICKED.has(String(v ?? '').trim().toLowerCase())

const num = (v: unknown): number => {
  const n = Number(String(v ?? '').replace(',', '.'))
  return Number.isFinite(n) ? n : 0
}

/** `betaald_eur` as a number. */
export const paidAmount = (row: SheetRow): number => num(row.betaald_eur)

/** `stuur_betaallink` is ticked and something is still owed. */
export function needsPayLink(row: SheetRow): boolean {
  return isTicked(row.stuur_betaallink) && num(row.openstaand_eur) > 0
}

/**
 * A volunteer marked the row `betaald` (e.g. the bank transfer arrived) and no
 * confirmation went out yet. Mollie rows are stamped by the webhook.
 */
export function needsConfirmation(row: SheetRow): boolean {
  return (
    String(row.status ?? '').trim() === 'betaald' &&
    String(row.bevestiging_verstuurd_op ?? '').trim() === '' &&
    String(row.contact_email ?? '').trim() !== ''
  )
}

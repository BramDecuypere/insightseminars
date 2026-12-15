import type { SheetRow } from '@/lib/integrations/sheets'

/**
 * Double-registration guard (TODO: "No protection against double
 * registration"). Pressing "back" after Mollie and sending the form again used
 * to create a second row. A row counts as the same registration when the event,
 * the participant's name and the contact email match.
 */

export interface DuplicateKey {
  eventSlug: string
  firstName: string
  lastName: string
  contactEmail: string
}

/** Statuses of an unpaid online payment: send the visitor back to its pay link. */
const RETRY_PAYMENT = new Set(['wacht_op_betaling', 'mislukt', 'geannuleerd', 'verlopen'])

const norm = (v: unknown): string =>
  String(v ?? '')
    .normalize('NFKC')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase()

export type DuplicateMatch =
  | { kind: 'none' }
  /** Same person, payment still open: reuse the existing row's pay link. */
  | { kind: 'pay'; registrationId: string; payUrl: string }
  /** Same person already registered (paid, transfer, check, …). */
  | { kind: 'registered'; registrationId: string }

export function findDuplicate(
  rows: SheetRow[],
  key: DuplicateKey,
  opts: { waitlist: boolean },
): DuplicateMatch {
  const slug = norm(key.eventSlug)
  const first = norm(key.firstName)
  const last = norm(key.lastName)
  const email = norm(key.contactEmail)
  if (!slug || !email) return { kind: 'none' }

  // Newest first, so a retry lands on the latest row.
  for (let i = rows.length - 1; i >= 0; i -= 1) {
    const r = rows[i]
    if (norm(r.activiteit_slug) !== slug) continue
    if (norm(r.contact_email) !== email) continue
    if (norm(r.deelnemer_voornaam) !== first || norm(r.deelnemer_familienaam) !== last) continue

    const status = norm(r.status)
    const id = String(r.registratie_id ?? '')
    // A waitlist row doesn't block a real registration once places open up.
    if (status === 'wachtlijst' && !opts.waitlist) continue

    const payUrl = String(r.betaallink ?? '')
    const open = Number(String(r.openstaand_eur ?? '').replace(',', '.'))
    if (RETRY_PAYMENT.has(status) && payUrl && open > 0) {
      return { kind: 'pay', registrationId: id, payUrl }
    }
    return { kind: 'registered', registrationId: id }
  }
  return { kind: 'none' }
}

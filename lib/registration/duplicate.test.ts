import { describe, expect, it } from 'vitest'
import { findDuplicate } from './duplicate'

const key = {
  eventSlug: 'basis-2027-03',
  firstName: 'An',
  lastName: 'Peeters',
  contactEmail: 'an@example.be',
}

const row = (over: Record<string, string | number> = {}) => ({
  registratie_id: 'INS-AAAA1111',
  activiteit_slug: 'basis-2027-03',
  deelnemer_voornaam: 'An',
  deelnemer_familienaam: 'Peeters',
  contact_email: 'an@example.be',
  status: 'wacht_op_betaling',
  betaallink: 'https://x/nl/pay/INS-AAAA1111?t=abc',
  openstaand_eur: 475,
  ...over,
})

describe('findDuplicate', () => {
  it('finds nothing in an empty sheet', () => {
    expect(findDuplicate([], key, { waitlist: false })).toEqual({ kind: 'none' })
  })

  it('sends an unpaid Mollie registration back to its pay link', () => {
    for (const status of ['wacht_op_betaling', 'mislukt', 'geannuleerd', 'verlopen']) {
      expect(findDuplicate([row({ status })], key, { waitlist: false })).toEqual({
        kind: 'pay',
        registrationId: 'INS-AAAA1111',
        payUrl: 'https://x/nl/pay/INS-AAAA1111?t=abc',
      })
    }
  })

  it('matches regardless of case and extra spaces', () => {
    const r = findDuplicate(
      [row({ contact_email: ' AN@Example.be ', deelnemer_voornaam: 'an ', deelnemer_familienaam: 'PEETERS' })],
      key,
      { waitlist: false },
    )
    expect(r.kind).toBe('pay')
  })

  it('reports an existing paid or transfer registration', () => {
    for (const status of ['betaald', 'voorschot_betaald', 'wacht_op_overschrijving', 'te_controleren']) {
      expect(findDuplicate([row({ status })], key, { waitlist: false })).toEqual({
        kind: 'registered',
        registrationId: 'INS-AAAA1111',
      })
    }
  })

  it('ignores other events and other people', () => {
    const rows = [row({ activiteit_slug: 'other' }), row({ deelnemer_voornaam: 'Bart' }), row({ contact_email: 'x@y.be' })]
    expect(findDuplicate(rows, key, { waitlist: false })).toEqual({ kind: 'none' })
  })

  it('lets a waitlisted person register once places open', () => {
    expect(findDuplicate([row({ status: 'wachtlijst' })], key, { waitlist: false })).toEqual({ kind: 'none' })
    expect(findDuplicate([row({ status: 'wachtlijst' })], key, { waitlist: true }).kind).toBe('registered')
  })

  it('does not reuse a pay link when nothing is open', () => {
    expect(findDuplicate([row({ openstaand_eur: 0 })], key, { waitlist: false }).kind).toBe('registered')
  })

  it('prefers the newest matching row', () => {
    const rows = [row({ registratie_id: 'INS-OLD', status: 'betaald' }), row({ registratie_id: 'INS-NEW' })]
    expect(findDuplicate(rows, key, { waitlist: false })).toMatchObject({ kind: 'pay', registrationId: 'INS-NEW' })
  })
})

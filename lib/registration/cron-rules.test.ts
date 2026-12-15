import { describe, expect, it } from 'vitest'
import { needsConfirmation, needsPayLink } from './cron-rules'

describe('needsPayLink', () => {
  it('sends when ticked and money is owed, with or without a betaallink', () => {
    expect(needsPayLink({ stuur_betaallink: 'TRUE', openstaand_eur: '475' })).toBe(true)
    expect(needsPayLink({ stuur_betaallink: 'ja', openstaand_eur: '100,50', betaallink: 'https://x' })).toBe(true)
  })

  it('skips unticked rows and rows that owe nothing', () => {
    expect(needsPayLink({ stuur_betaallink: 'FALSE', openstaand_eur: '475' })).toBe(false)
    expect(needsPayLink({ stuur_betaallink: 'TRUE', openstaand_eur: '0' })).toBe(false)
  })
})

describe('needsConfirmation', () => {
  const base = { status: 'betaald', bevestiging_verstuurd_op: '', contact_email: 'an@example.be' }

  it('confirms a row a volunteer marked as paid', () => {
    expect(needsConfirmation(base)).toBe(true)
  })

  it('never confirms twice', () => {
    expect(needsConfirmation({ ...base, bevestiging_verstuurd_op: '15/12/2026 10:00' })).toBe(false)
  })

  it('ignores rows that are not fully paid', () => {
    for (const status of ['wacht_op_overschrijving', 'voorschot_betaald', 'ingeschreven', 'wachtlijst']) {
      expect(needsConfirmation({ ...base, status })).toBe(false)
    }
  })
})

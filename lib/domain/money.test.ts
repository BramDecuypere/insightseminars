import { describe, expect, it } from 'vitest'
import { computeAmounts, settlePayment, toMollieValue } from './money'

describe('computeAmounts', () => {
  it('charges the full price by default', () => {
    expect(computeAmounts({ price: 475, payChoice: 'volledig' })).toEqual({
      price: 475,
      payNow: 475,
      outstanding: 0,
      balance: 475,
      declaredCredit: false,
    })
  })

  it('charges the deposit and leaves the rest outstanding', () => {
    expect(
      computeAmounts({ price: 475, payChoice: 'voorschot', depositAmount: 100 }),
    ).toEqual({ price: 475, payNow: 100, outstanding: 375, balance: 475, declaredCredit: false })
  })

  it('ignores a deposit choice when the event has no deposit', () => {
    const r = computeAmounts({ price: 475, payChoice: 'voorschot' })
    expect(r.payNow).toBe(475)
    expect(r.outstanding).toBe(0)
  })

  it('starts no payment when an earlier deposit is declared (te_controleren)', () => {
    const r = computeAmounts({ price: 475, payChoice: 'volledig', earlierDeposit: 100 })
    expect(r.declaredCredit).toBe(true)
    expect(r.payNow).toBe(0)
    expect(r.outstanding).toBe(375)
  })

  it('starts no payment when sponsoring is declared', () => {
    const r = computeAmounts({ price: 475, payChoice: 'volledig', sponsoring: 475 })
    expect(r.declaredCredit).toBe(true)
    expect(r.payNow).toBe(0)
    expect(r.outstanding).toBe(0)
  })

  it('treats a zero price as free', () => {
    expect(computeAmounts({ price: 0, payChoice: 'volledig' })).toEqual({
      price: 0,
      payNow: 0,
      outstanding: 0,
      balance: 0,
      declaredCredit: false,
    })
  })
})

describe('computeAmounts balance (openstaand_eur at creation)', () => {
  it('is the full price when nothing is paid yet, never 0', () => {
    expect(computeAmounts({ price: 475, payChoice: 'volledig' }).balance).toBe(475)
    expect(computeAmounts({ price: 475, payChoice: 'voorschot', depositAmount: 100 }).balance).toBe(475)
  })

  it('subtracts a declared earlier deposit and sponsoring', () => {
    expect(
      computeAmounts({ price: 475, payChoice: 'volledig', earlierDeposit: 100, sponsoring: 75 }).balance,
    ).toBe(300)
  })
})

describe('settlePayment', () => {
  it('settles a full payment', () => {
    expect(
      settlePayment({ paidBefore: 0, openBefore: 475, paymentAmount: 475, currentStatus: 'wacht_op_betaling' }),
    ).toEqual({ paid: 475, outstanding: 0 })
  })

  it('respects a discount a volunteer entered in openstaand_eur', () => {
    // Deposit 100 paid, volunteer lowered the rest from 375 to 300; pay page charged 300.
    expect(
      settlePayment({ paidBefore: 100, openBefore: 300, paymentAmount: 300, currentStatus: 'voorschot_betaald' }),
    ).toEqual({ paid: 400, outstanding: 0 })
  })

  it('leaves the rest open after a deposit', () => {
    expect(
      settlePayment({ paidBefore: 0, openBefore: 475, paymentAmount: 100, currentStatus: 'wacht_op_betaling' }),
    ).toEqual({ paid: 100, outstanding: 375 })
  })

  it('changes nothing when Mollie replays a counted payment', () => {
    expect(
      settlePayment({ paidBefore: 475, openBefore: 0, paymentAmount: 475, currentStatus: 'betaald' }),
    ).toEqual({ paid: 475, outstanding: 0 })
    expect(
      settlePayment({ paidBefore: 100, openBefore: 375, paymentAmount: 100, currentStatus: 'voorschot_betaald' }),
    ).toEqual({ paid: 100, outstanding: 375 })
  })

  it('adds to a bank transfer a volunteer already recorded', () => {
    expect(
      settlePayment({ paidBefore: 100, openBefore: 375, paymentAmount: 375, currentStatus: 'voorschot_betaald' }),
    ).toEqual({ paid: 475, outstanding: 0 })
  })
})

describe('toMollieValue', () => {
  it('formats to two decimals', () => {
    expect(toMollieValue(475)).toBe('475.00')
    expect(toMollieValue(99.9)).toBe('99.90')
  })
})

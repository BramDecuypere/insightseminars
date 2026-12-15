/**
 * Money maths for registration (brief §6.12). All amounts are euros (numbers
 * with up to 2 decimals). The registrant always sees ONE clear amount and ONE
 * button, so these helpers reduce everything to "pay now" and "still open".
 */

export interface AmountsInput {
  /** The recomputed event price for the chosen option. */
  price: number
  /** 'volledig' (full) or 'voorschot' (deposit). */
  payChoice: 'volledig' | 'voorschot'
  /** The event's deposit amount, when it offers one. */
  depositAmount?: number
  /** Self-declared earlier deposit (never auto-deducted online). */
  earlierDeposit?: number
  /** Self-declared sponsoring (never auto-deducted online). */
  sponsoring?: number
}

export interface Amounts {
  price: number
  /** Amount to charge in an online payment right now (0 when nothing is due now). */
  payNow: number
  /** What is still left after `payNow` is paid (shown as "remaining"). */
  outstanding: number
  /**
   * What the registrant owes right now, before any payment: price minus the
   * declared earlier deposit and sponsoring. This is the sheet's
   * `openstaand_eur` at creation, so a pay link never says "already paid"
   * while nothing was paid yet.
   */
  balance: number
  /** True when a deposit/sponsoring was declared: no payment starts (te_controleren). */
  declaredCredit: boolean
}

function round2(n: number): number {
  return Math.round(n * 100) / 100
}

/**
 * Resolve the amounts for a submission (§6.12). When the registrant declares an
 * earlier deposit or sponsoring, nothing is charged now and the row goes to
 * `te_controleren`; a volunteer verifies and fills `openstaand_eur` later.
 */
export function computeAmounts(input: AmountsInput): Amounts {
  const price = round2(Math.max(0, input.price))
  const earlier = round2(Math.max(0, input.earlierDeposit ?? 0))
  const sponsoring = round2(Math.max(0, input.sponsoring ?? 0))
  const declaredCredit = earlier > 0 || sponsoring > 0

  if (price === 0) {
    return { price: 0, payNow: 0, outstanding: 0, balance: 0, declaredCredit: false }
  }

  if (declaredCredit) {
    // Self-declared amounts are verified by a human; charge nothing online now.
    const outstanding = round2(Math.max(0, price - earlier - sponsoring))
    return { price, payNow: 0, outstanding, balance: outstanding, declaredCredit: true }
  }

  const useDeposit =
    input.payChoice === 'voorschot' &&
    typeof input.depositAmount === 'number' &&
    input.depositAmount > 0 &&
    input.depositAmount < price

  if (useDeposit) {
    const deposit = round2(input.depositAmount as number)
    return {
      price,
      payNow: deposit,
      outstanding: round2(price - deposit),
      balance: price,
      declaredCredit: false,
    }
  }

  return { price, payNow: price, outstanding: 0, balance: price, declaredCredit: false }
}

export interface SettleInput {
  /** `betaald_eur` on the row before this payment. */
  paidBefore: number
  /** `openstaand_eur` on the row before this payment (may be edited by a volunteer). */
  openBefore: number
  /** Amount of the Mollie payment that just reported "paid". */
  paymentAmount: number
  /** The row's `status` before this payment. */
  currentStatus: string
}

export interface Settled {
  paid: number
  outstanding: number
}

/**
 * Apply a paid Mollie payment to a row (webhook). The balance starts from the
 * row's own `openstaand_eur`, never from the price, so a discount a volunteer
 * entered is respected: a payment that covers what was open settles the row.
 * Mollie may call the webhook more than once; the row's status tells whether
 * this payment was already counted (`betaald` for a full payment,
 * `voorschot_betaald` or `betaald` for a deposit), so a replay changes nothing.
 */
export function settlePayment(input: SettleInput): Settled {
  const paidBefore = round2(Math.max(0, input.paidBefore))
  const openBefore = round2(Math.max(0, input.openBefore))
  const amount = round2(Math.max(0, input.paymentAmount))
  const coversAll = amount + 0.005 >= openBefore

  if (coversAll) {
    const counted = input.currentStatus === 'betaald'
    return { paid: counted ? paidBefore : round2(paidBefore + amount), outstanding: 0 }
  }
  const counted = input.currentStatus === 'voorschot_betaald' || input.currentStatus === 'betaald'
  if (counted) return { paid: paidBefore, outstanding: openBefore }
  return { paid: round2(paidBefore + amount), outstanding: round2(openBefore - amount) }
}

/** Format an amount as a Mollie value string ("475.00"). */
export function toMollieValue(euros: number): string {
  return round2(euros).toFixed(2)
}

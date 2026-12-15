import { NextResponse } from 'next/server'
import { getPayment, paymentAmount } from '@/lib/integrations/mollie'
import { findRegistration, updateRegistration } from '@/lib/integrations/sheets'
import { sendInternalEmail, sendRegistrantEmail } from '@/lib/emails'
import * as tpl from '@/emails/templates'
import { buildRowEmailContext } from '@/lib/registration/emails'
import { formatBrusselsTimestamp } from '@/lib/domain/dates'
import { settlePayment } from '@/lib/domain/money'

/**
 * Mollie payment webhook (brief §8.2). Mollie POSTs a form-encoded `id`; we
 * fetch the payment (never trusting the body), find the row via
 * metadata.registrationId, and move its status forward. On "paid" we settle the
 * balance idempotently from the row's own `openstaand_eur` (so a volunteer's
 * edit counts) and send the confirmation exactly once. On failed / canceled /
 * expired we mail the pay link so the registrant can try again. We answer 200
 * fast for every handled outcome, and 500 only on an internal error so Mollie
 * retries when it should.
 */

export const runtime = 'nodejs'

const FAILED = new Set(['failed', 'canceled', 'expired'])
const num = (v: unknown): number => {
  const n = Number(String(v ?? '').replace(',', '.'))
  return Number.isFinite(n) ? n : 0
}

const STATUS_MAP: Record<string, string> = {
  paid: 'betaald',
  failed: 'mislukt',
  canceled: 'geannuleerd',
  expired: 'verlopen',
  open: 'wacht_op_betaling',
  pending: 'wacht_op_betaling',
  authorized: 'wacht_op_betaling',
}

const ok = () => NextResponse.json({ ok: true }, { status: 200 })

export async function POST(req: Request) {
  let id = ''
  try {
    const form = await req.formData()
    id = String(form.get('id') ?? '')
  } catch {
    return ok()
  }
  if (!id) return ok()

  try {
    const payment = await getPayment(id)
    // Not configured (dev/preview stub) — nothing to act on.
    if (!payment) return ok()

    const registrationId = String((payment.metadata as { registrationId?: string })?.registrationId ?? '')
    if (!registrationId) return ok()

    const found = await findRegistration(registrationId)
    if (!found) {
      console.warn(`[mollie webhook] registration ${registrationId} not found`)
      return ok()
    }

    const row = found.values
    const currentStatus = String(row.status ?? '')
    const status = String(payment.status)

    // Forward-only: a late non-paid callback never downgrades a settled row.
    if (status !== 'paid' && (currentStatus === 'betaald' || currentStatus === 'voorschot_betaald')) {
      return ok()
    }

    const ids = String(row.mollie_ids ?? '')
      .split(',')
      .map((x) => x.trim())
      .filter(Boolean)

    if (status !== 'paid') {
      // Only the latest payment speaks for the row: an older attempt that
      // expires after the registrant retried must not undo the new one.
      if (ids.length > 0 && ids[ids.length - 1] !== payment.id) return ok()
      const mapped = STATUS_MAP[status] ?? 'wacht_op_betaling'
      if (mapped === currentStatus) return ok()

      // Abandoned payment: mail the pay link once, on the move into this state.
      // Send first, then write the status, so a Brevo failure is retried.
      if (FAILED.has(status) && String(row.betaallink ?? '') && num(row.openstaand_eur) > 0) {
        const ctx = await buildRowEmailContext(row)
        const delivered = await sendRegistrantEmail(tpl.paymentFailed(ctx.emailBase, ctx.locale), ctx.recipient)
        if (!delivered) {
          console.error(`[mollie webhook] pay-link email for ${registrationId} not sent; asking Mollie to retry`)
          return NextResponse.json({ ok: false }, { status: 500 })
        }
      }
      await updateRegistration(registrationId, { status: mapped })
      return ok()
    }

    // ---- paid: settle idempotently from the row's own balance ----
    const idSet = new Set(ids)
    idSet.add(payment.id)

    // Start from the row's `openstaand_eur`, not the price: a volunteer may have
    // lowered it (discount), and that is what the pay page charged.
    const { paid: paidTotal, outstanding } = settlePayment({
      paidBefore: num(row.betaald_eur),
      openBefore: num(row.openstaand_eur),
      paymentAmount: paymentAmount(payment),
      currentStatus,
    })
    const mollieIds = Array.from(idSet).join(',')
    const stamp = formatBrusselsTimestamp(new Date())

    if (outstanding === 0) {
      const alreadyConfirmed = String(row.bevestiging_verstuurd_op ?? '').length > 0
      if (alreadyConfirmed) {
        // Replay after confirmation: keep the numbers right, never resend.
        await updateRegistration(registrationId, {
          status: 'betaald',
          betaald_eur: paidTotal,
          openstaand_eur: 0,
          mollie_ids: mollieIds,
        })
        return ok()
      }
      // Send first, stamp after: `bevestiging_verstuurd_op` may only be set once
      // the confirmation really went out. If Brevo refuses it, answer 500 so
      // Mollie retries the webhook and we try again.
      const ctx = await buildRowEmailContext({ ...row, betaald_eur: paidTotal, openstaand_eur: 0 })
      const confirmed = await sendRegistrantEmail(
        tpl.registrationConfirmed({ ...ctx.emailBase, amount: ctx.emailBase.paid }, ctx.locale),
        ctx.recipient,
      )
      if (!confirmed) {
        console.error(`[mollie webhook] confirmation for ${registrationId} not sent; asking Mollie to retry`)
        return NextResponse.json({ ok: false }, { status: 500 })
      }
      await updateRegistration(registrationId, {
        status: 'betaald',
        betaald_eur: paidTotal,
        openstaand_eur: 0,
        mollie_ids: mollieIds,
        betaald_op: stamp,
        bevestiging_verstuurd_op: stamp,
      })
      await sendInternalEmail(
        tpl.internalRegistration({
          event: ctx.eventTitle,
          name: ctx.recipient.name ?? '',
          status: 'betaald',
          fields: [
            { label: 'Referentie', value: registrationId },
            { label: 'Betaald', value: ctx.emailBase.paid ?? '' },
            { label: 'Status', value: 'betaald' },
          ],
        }),
      )
      return ok()
    }

    // A balance remains → the deposit is in. Send "voorschot ontvangen" once.
    // The status flip to `voorschot_betaald` is what marks this email as sent,
    // so only write it once Brevo accepted the email; otherwise let Mollie retry.
    const wasDeposit = currentStatus === 'voorschot_betaald'
    if (!wasDeposit) {
      const ctx = await buildRowEmailContext({
        ...row,
        betaald_eur: paidTotal,
        openstaand_eur: outstanding,
      })
      const delivered = await sendRegistrantEmail(
        tpl.depositReceived(ctx.emailBase, ctx.locale),
        ctx.recipient,
      )
      if (!delivered) {
        console.error(`[mollie webhook] deposit email for ${registrationId} not sent; asking Mollie to retry`)
        return NextResponse.json({ ok: false }, { status: 500 })
      }
    }
    await updateRegistration(registrationId, {
      status: 'voorschot_betaald',
      betaald_eur: paidTotal,
      openstaand_eur: outstanding,
      mollie_ids: mollieIds,
      betaald_op: stamp,
    })
    return ok()
  } catch (err) {
    console.error('[mollie webhook] error:', err)
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}

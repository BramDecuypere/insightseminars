import { NextResponse } from 'next/server'
import { env } from '@/lib/env'
import { listRegistrations, updateRegistration } from '@/lib/integrations/sheets'
import { sendInternalEmail, sendRegistrantEmail } from '@/lib/emails'
import * as tpl from '@/emails/templates'
import { buildRowEmailContext } from '@/lib/registration/emails'
import { formatBrusselsTimestamp } from '@/lib/domain/dates'
import { payLinkUrl } from '@/lib/domain/paylink'
import { toLocale } from '@/lib/localized'
import { needsConfirmation, needsPayLink, paidAmount } from '@/lib/registration/cron-rules'

/**
 * Daily Vercel Cron (brief §7.1), two jobs on the registrations sheet:
 *
 * 1. Pay links: email the personal pay link to every row whose
 *    `stuur_betaallink` box is ticked and that still owes money, then clear the
 *    box and stamp `betaallink_verstuurd_op`. Rows without a `betaallink` (bank
 *    transfer) get one first.
 * 2. Bank transfer received: once a volunteer sets `status` to `betaald`, send
 *    the confirmation and stamp `bevestiging_verstuurd_op` (Mollie rows are
 *    stamped by the webhook, so they are never confirmed twice).
 *
 * A box or stamp only changes when Brevo accepted the email, so a failed send
 * is retried on the next run. One failing row never stops the others; failures
 * are reported in the response and the log. Protected by CRON_SECRET (Vercel
 * sends it as a Bearer token).
 */

export const runtime = 'nodejs'

function authorized(req: Request): boolean {
  const secret = env.CRON_SECRET
  if (!secret) return false
  return req.headers.get('authorization') === `Bearer ${secret}`
}

export async function GET(req: Request) {
  if (!authorized(req)) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  try {
    const rows = await listRegistrations()

    let sent = 0
    let confirmed = 0
    const failed: string[] = []

    for (const { values } of rows) {
      const id = String(values.registratie_id ?? '')
      if (!id) continue

      if (needsPayLink(values)) {
        try {
          let betaallink = String(values.betaallink ?? '')
          if (!betaallink) betaallink = payLinkUrl(id, toLocale(String(values.taal ?? '')))
          const ctx = await buildRowEmailContext({ ...values, betaallink })
          const delivered = await sendRegistrantEmail(tpl.payLink(ctx.emailBase, ctx.locale), ctx.recipient)
          if (!delivered) {
            failed.push(id)
          } else {
            await updateRegistration(id, {
              betaallink,
              stuur_betaallink: false,
              betaallink_verstuurd_op: formatBrusselsTimestamp(new Date()),
            })
            sent += 1
          }
        } catch (err) {
          console.error(`[cron send-pay-links] pay link for ${id} failed:`, err)
          failed.push(id)
        }
      }

      if (needsConfirmation(values)) {
        try {
          const ctx = await buildRowEmailContext(values)
          const delivered = await sendRegistrantEmail(
            // Show the paid amount only when the volunteer filled in betaald_eur.
            tpl.registrationConfirmed(
              { ...ctx.emailBase, amount: paidAmount(values) > 0 ? ctx.emailBase.paid : undefined },
              ctx.locale,
            ),
            ctx.recipient,
          )
          if (!delivered) {
            failed.push(id)
            continue
          }
          const stamp = formatBrusselsTimestamp(new Date())
          await updateRegistration(id, {
            bevestiging_verstuurd_op: stamp,
            ...(String(values.betaald_op ?? '') ? {} : { betaald_op: stamp }),
          })
          await sendInternalEmail(
            tpl.internalRegistration({
              event: ctx.eventTitle,
              name: ctx.recipient.name ?? '',
              status: 'betaald',
              fields: [
                { label: 'Referentie', value: id },
                { label: 'Betaald', value: ctx.emailBase.paid ?? '' },
                { label: 'Status', value: 'betaald (bevestiging verstuurd)' },
              ],
            }),
          )
          confirmed += 1
        } catch (err) {
          console.error(`[cron send-pay-links] confirmation for ${id} failed:`, err)
          failed.push(id)
        }
      }
    }

    if (failed.length > 0) {
      console.error(`[cron send-pay-links] ${failed.length} email(s) not sent: ${failed.join(', ')}`)
    }
    return NextResponse.json({ ok: failed.length === 0, sent, confirmed, failed })
  } catch (err) {
    console.error('[cron send-pay-links] error:', err)
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}

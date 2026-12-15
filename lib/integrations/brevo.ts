import 'server-only'
import { env, hasKeys, isLiveProduction, isProd } from '@/lib/env'

/**
 * Brevo transactional email + newsletter double opt-in (brief §8.4). Uses the
 * REST API with a plain `fetch` and the `api-key` header — no SDK. When the API
 * key is missing (dev/preview), calls log and no-op instead of crashing.
 */

const API = 'https://api.brevo.com/v3'

export interface EmailAttachment {
  name: string
  /** Base64-encoded content. */
  content: string
}

export interface SendEmailInput {
  to: { email: string; name?: string }
  subject: string
  html: string
  text: string
  replyTo?: { email: string; name?: string }
  attachments?: EmailAttachment[]
}

/** Parse `EMAIL_FROM` ("Name <email>") into Brevo's sender shape. */
function parseSender(): { email: string; name?: string } {
  const raw = env.EMAIL_FROM
  const match = raw.match(/^\s*(.*?)\s*<([^>]+)>\s*$/)
  if (match) return { name: match[1] || undefined, email: match[2] }
  return { email: raw.trim() }
}

/**
 * Send one transactional email. Resolves to true when Brevo accepted it, false
 * otherwise. It never throws, so callers decide what a failed send means (for
 * example: don't stamp "sent" in the sheet, or let a webhook retry).
 */
export async function sendEmail(input: SendEmailInput): Promise<boolean> {
  if (!hasKeys(['BREVO_API_KEY'], 'Brevo')) {
    // No recipient address in the log (brief §11: no personal data in logs).
    console.log(`[brevo stub] transactional email skipped: "${input.subject}"`)
    // Pretend success in dev/preview so flows can be exercised; on the live
    // site a missing key means the email was not sent.
    return !isLiveProduction
  }
  const body = {
    sender: parseSender(),
    to: [input.to],
    replyTo: input.replyTo,
    subject: input.subject,
    htmlContent: input.html,
    textContent: input.text,
    attachment: input.attachments?.map((a) => ({ name: a.name, content: a.content })),
  }
  let res: Response
  try {
    res = await fetch(`${API}/smtp/email`, {
      method: 'POST',
      headers: {
        'api-key': env.BREVO_API_KEY as string,
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify(body),
    })
  } catch (err) {
    console.error('[brevo] send failed (network):', err)
    return false
  }
  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    console.error(`[brevo] send failed (${res.status}): ${detail}`)
    return false
  }
  return true
}

export interface NewsletterInput {
  email: string
  locale: 'nl' | 'en' | 'fr'
}

/** Start Brevo's double opt-in flow for the newsletter (brief §7.5). */
export async function startDoubleOptin({ email, locale }: NewsletterInput): Promise<boolean> {
  const suffix = locale.toUpperCase() as 'NL' | 'EN' | 'FR'
  const listKey = `BREVO_LIST_ID_${suffix}` as const
  const templateKey = `BREVO_DOI_TEMPLATE_ID_${suffix}` as const
  if (!hasKeys(['BREVO_API_KEY', listKey, templateKey], 'Brevo newsletter')) {
    // No subscriber address in the log (brief §11: no personal data in logs).
    console.log(`[brevo stub] double opt-in skipped (${locale})`)
    // In dev/preview the stub "succeeds" so the flow can be exercised without
    // Brevo keys. In production a missing configuration must NOT report success:
    // returning false surfaces the error state instead of faking a confirmation.
    return !isProd
  }
  const redirect = `${env.NEXT_PUBLIC_SITE_URL}${
    { nl: '/nl/nieuwsbrief/bevestigd', en: '/en/newsletter/confirmed', fr: '/fr/newsletter/confirmee' }[locale]
  }`
  const res = await fetch(`${API}/contacts/doubleOptinConfirmation`, {
    method: 'POST',
    headers: {
      'api-key': env.BREVO_API_KEY as string,
      'content-type': 'application/json',
      accept: 'application/json',
    },
    body: JSON.stringify({
      email,
      attributes: { LANGUAGE: locale.toUpperCase() },
      includeListIds: [Number(env[listKey as keyof typeof env])],
      templateId: Number(env[templateKey as keyof typeof env]),
      redirectionUrl: redirect,
    }),
  })
  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    console.error(`[brevo] double opt-in failed (${res.status}): ${detail}`)
    return false
  }
  return true
}

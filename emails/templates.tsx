import type { ReactElement } from 'react'
import {
  DetailRows,
  EmailHeading,
  EmailLocale,
  EmailShell,
  Paragraph,
  PayButton,
} from './shell'

/**
 * Registration email content (brief §13.9), Dutch, English and French. Each builder
 * returns a subject plus a React element rendered to HTML/text by lib/emails.
 * Copy stays close to the markup so translators can see both together.
 */

export interface RegistrationEmailData {
  firstName: string
  event: string
  dates: string
  schedule?: string
  venue?: string
  address?: string
  facilitators?: string
  language?: string
  amount?: string
  registrationId: string
  emailInfo?: string
  // Payment specifics.
  iban?: string
  accountHolder?: string
  ogm?: string
  dueDate?: string
  payUrl?: string
  remaining?: string
  paid?: string
  allowBankTransfer?: boolean
  // Invoice.
  invoiceCompany?: string
  // Teen variant.
  teenFirstName?: string
  guardianFirstName?: string
}

export interface EmailResult {
  subject: string
  element: ReactElement
}

function t(nl: string, en: string, fr: string, locale: EmailLocale): string {
  return { nl, en, fr }[locale]
}

function invoiceNote(data: RegistrationEmailData, locale: EmailLocale): string | null {
  if (!data.invoiceCompany) return null
  return t(
    `Je vroeg een factuur aan op naam van ${data.invoiceCompany}. Die ontvang je apart.`,
    `You requested an invoice for ${data.invoiceCompany}. It will follow separately.`,
    `Tu as demandé une facture au nom de ${data.invoiceCompany}. Tu la recevras séparément.`,
    locale,
  )
}

function eventDetailRows(data: RegistrationEmailData, locale: EmailLocale) {
  const rows: { label: string; value: string }[] = []
  rows.push({ label: t('Wanneer', 'When', 'Quand', locale), value: data.dates })
  if (data.schedule) rows.push({ label: t('Uren', 'Hours', 'Horaires', locale), value: data.schedule })
  if (data.venue) {
    rows.push({
      label: t('Waar', 'Where', 'Où', locale),
      value: [data.venue, data.address].filter(Boolean).join(', '),
    })
  }
  if (data.facilitators)
    rows.push({ label: t('Facilitator', 'Facilitator', 'Animation', locale), value: data.facilitators })
  if (data.language) rows.push({ label: t('Taal', 'Language', 'Langue', locale), value: data.language })
  if (data.amount) rows.push({ label: t('Betaald', 'Paid', 'Payé', locale), value: data.amount })
  rows.push({ label: t('Referentie', 'Reference', 'Référence', locale), value: data.registrationId })
  return rows
}

export function registrationConfirmed(
  data: RegistrationEmailData,
  locale: EmailLocale,
): EmailResult {
  const subject = t(
    `Je plaats voor ${data.event} is bevestigd`,
    `Your place for ${data.event} is confirmed`,
    `Ta place pour ${data.event} est confirmée`,
    locale,
  )
  const isTeen = Boolean(data.teenFirstName)
  const note = invoiceNote(data, locale)
  return {
    subject,
    element: (
      <EmailShell preview={subject} locale={locale}>
        <EmailHeading>
          {t('Je inschrijving is bevestigd', 'Your registration is confirmed', 'Ton inscription est confirmée', locale)}
        </EmailHeading>
        {isTeen ? (
          <Paragraph>
            {t(
              `Dag ${data.guardianFirstName}, de inschrijving van ${data.teenFirstName} voor ${data.event} is bevestigd.`,
              `Hi ${data.guardianFirstName}, the registration of ${data.teenFirstName} for ${data.event} is confirmed.`,
              `Bonjour ${data.guardianFirstName}, l’inscription de ${data.teenFirstName} pour ${data.event} est confirmée.`,
              locale,
            )}
          </Paragraph>
        ) : (
          <>
            <Paragraph>{t(`Dag ${data.firstName},`, `Hi ${data.firstName},`, `Bonjour ${data.firstName},`, locale)}</Paragraph>
            <Paragraph>
              {t(
                `Je betaling is goed ontvangen. Je plaats voor ${data.event} is bevestigd.`,
                `We received your payment. Your place for ${data.event} is confirmed.`,
                `Nous avons bien reçu ton paiement. Ta place pour ${data.event} est confirmée.`,
                locale,
              )}
            </Paragraph>
          </>
        )}
        <DetailRows rows={eventDetailRows(data, locale)} />
        {data.emailInfo && <Paragraph>{data.emailInfo}</Paragraph>}
        {note && <Paragraph>{note}</Paragraph>}
        <Paragraph>
          {t(
            'Heb je nog een vraag? Beantwoord gewoon deze mail. Tot dan!',
            'Any questions? Just reply to this email. See you there!',
            'Une question ? Réponds simplement à cet e-mail. À bientôt !',
            locale,
          )}
        </Paragraph>
      </EmailShell>
    ),
  }
}

export function registrationBankTransfer(
  data: RegistrationEmailData,
  locale: EmailLocale,
): EmailResult {
  const subject = t(
    `Nog één stap voor je inschrijving voor ${data.event}`,
    `One more step for your registration for ${data.event}`,
    `Encore une étape pour ton inscription à ${data.event}`,
    locale,
  )
  const note = invoiceNote(data, locale)
  return {
    subject,
    element: (
      <EmailShell preview={subject} locale={locale}>
        <EmailHeading>{t('Bijna klaar', 'Almost there', 'Presque terminé', locale)}</EmailHeading>
        <Paragraph>{t(`Dag ${data.firstName},`, `Hi ${data.firstName},`, `Bonjour ${data.firstName},`, locale)}</Paragraph>
        <Paragraph>
          {t(
            `Bedankt voor je inschrijving voor ${data.event} (${data.dates}). Je inschrijving is definitief zodra we je betaling ontvangen. Maak het bedrag over vóór ${data.dueDate}:`,
            `Thanks for registering for ${data.event} (${data.dates}). Your registration is final once we receive your payment. Please transfer the amount before ${data.dueDate}:`,
            `Merci pour ton inscription à ${data.event} (${data.dates}). Ton inscription sera définitive dès réception de ton paiement. Merci de virer le montant avant le ${data.dueDate} :`,
            locale,
          )}
        </Paragraph>
        <DetailRows
          rows={[
            { label: t('Bedrag', 'Amount', 'Montant', locale), value: data.amount ?? '' },
            { label: t('Rekeningnummer', 'Account number', 'Numéro de compte', locale), value: data.iban ?? '' },
            { label: t('Op naam van', 'Account holder', 'Au nom de', locale), value: data.accountHolder ?? '' },
            {
              label: t('Gestructureerde mededeling', 'Structured reference', 'Communication structurée', locale),
              value: data.ogm ?? '',
            },
          ]}
        />
        <Paragraph>
          {t(
            'Gebruik zeker de gestructureerde mededeling, zo kunnen we je betaling snel koppelen.',
            'Please use the structured reference so we can match your payment quickly.',
            'Utilise bien la communication structurée, afin que nous puissions associer rapidement ton paiement.',
            locale,
          )}
        </Paragraph>
        {note && <Paragraph>{note}</Paragraph>}
      </EmailShell>
    ),
  }
}

export function registrationPayLater(
  data: RegistrationEmailData,
  locale: EmailLocale,
): EmailResult {
  const subject = t(
    `Je inschrijving voor ${data.event} is ontvangen`,
    `Your registration for ${data.event} is received`,
    `Ton inscription à ${data.event} a bien été reçue`,
    locale,
  )
  const note = invoiceNote(data, locale)
  return {
    subject,
    element: (
      <EmailShell preview={subject} locale={locale}>
        <EmailHeading>{t('Je plaats is gereserveerd', 'Your place is reserved', 'Ta place est réservée', locale)}</EmailHeading>
        <Paragraph>{t(`Dag ${data.firstName},`, `Hi ${data.firstName},`, `Bonjour ${data.firstName},`, locale)}</Paragraph>
        <Paragraph>
          {t(
            `Bedankt voor je inschrijving voor ${data.event} (${data.dates}). Je plaats is gereserveerd. Betaal uiterlijk op ${data.dueDate} via deze beveiligde link:`,
            `Thanks for registering for ${data.event} (${data.dates}). Your place is reserved. Please pay by ${data.dueDate} via this secure link:`,
            `Merci pour ton inscription à ${data.event} (${data.dates}). Ta place est réservée. Merci de payer au plus tard le ${data.dueDate} via ce lien sécurisé :`,
            locale,
          )}
        </Paragraph>
        {data.payUrl && (
          <PayButton href={data.payUrl} label={t('Betalen', 'Pay now', 'Payer', locale)} />
        )}
        {data.allowBankTransfer && data.iban && (
          <Paragraph>
            {t(
              `Liever overschrijven? Maak ${data.amount} over naar ${data.iban} met gestructureerde mededeling ${data.ogm}.`,
              `Prefer a bank transfer? Transfer ${data.amount} to ${data.iban} with structured reference ${data.ogm}.`,
              `Tu préfères un virement ? Vire ${data.amount} sur le compte ${data.iban} avec la communication structurée ${data.ogm}.`,
              locale,
            )}
          </Paragraph>
        )}
        {note && <Paragraph>{note}</Paragraph>}
      </EmailShell>
    ),
  }
}

export function paymentCheck(data: RegistrationEmailData, locale: EmailLocale): EmailResult {
  const subject = t(
    `We hebben je inschrijving voor ${data.event} ontvangen`,
    `We received your registration for ${data.event}`,
    `Nous avons bien reçu ton inscription à ${data.event}`,
    locale,
  )
  const note = invoiceNote(data, locale)
  return {
    subject,
    element: (
      <EmailShell preview={subject} locale={locale}>
        <EmailHeading>{t('Bedankt voor je inschrijving', 'Thanks for registering', 'Merci pour ton inscription', locale)}</EmailHeading>
        <Paragraph>{t(`Dag ${data.firstName},`, `Hi ${data.firstName},`, `Bonjour ${data.firstName},`, locale)}</Paragraph>
        <Paragraph>
          {t(
            `Bedankt voor je inschrijving voor ${data.event} (${data.dates}). Je gaf aan dat je al een voorschot betaalde of gesponsord wordt. We controleren dat en sturen je daarna een betaallink voor het resterende bedrag. Je hoeft nu niets te doen.`,
            `Thanks for registering for ${data.event} (${data.dates}). You indicated that you already paid a deposit or are being sponsored. We will check this and then send you a payment link for the remaining amount. You do not need to do anything now.`,
            `Merci pour ton inscription à ${data.event} (${data.dates}). Tu as indiqué avoir déjà payé un acompte ou bénéficier d’un sponsoring. Nous allons le vérifier, puis nous t’enverrons un lien de paiement pour le solde. Tu n’as rien à faire pour l’instant.`,
            locale,
          )}
        </Paragraph>
        {note && <Paragraph>{note}</Paragraph>}
      </EmailShell>
    ),
  }
}

export function depositReceived(data: RegistrationEmailData, locale: EmailLocale): EmailResult {
  const subject = t(
    `Je voorschot voor ${data.event} is ontvangen`,
    `Your deposit for ${data.event} is received`,
    `Ton acompte pour ${data.event} a bien été reçu`,
    locale,
  )
  return {
    subject,
    element: (
      <EmailShell preview={subject} locale={locale}>
        <EmailHeading>{t('Je voorschot is ontvangen', 'Your deposit is received', 'Ton acompte a bien été reçu', locale)}</EmailHeading>
        <Paragraph>{t(`Dag ${data.firstName},`, `Hi ${data.firstName},`, `Bonjour ${data.firstName},`, locale)}</Paragraph>
        <Paragraph>
          {t(
            `We ontvingen je voorschot van ${data.paid}. Je plaats voor ${data.event} is gereserveerd. Het resterende bedrag van ${data.remaining} betaal je uiterlijk op ${data.dueDate} via deze link:`,
            `We received your deposit of ${data.paid}. Your place for ${data.event} is reserved. Pay the remaining ${data.remaining} by ${data.dueDate} via this link:`,
            `Nous avons bien reçu ton acompte de ${data.paid}. Ta place pour ${data.event} est réservée. Le solde de ${data.remaining} est à payer au plus tard le ${data.dueDate} via ce lien :`,
            locale,
          )}
        </Paragraph>
        {data.payUrl && <PayButton href={data.payUrl} label={t('Betalen', 'Pay now', 'Payer', locale)} />}
      </EmailShell>
    ),
  }
}

export function payLink(data: RegistrationEmailData, locale: EmailLocale): EmailResult {
  const subject = t(`Je betaallink voor ${data.event}`, `Your payment link for ${data.event}`, `Ton lien de paiement pour ${data.event}`, locale)
  return {
    subject,
    element: (
      <EmailShell preview={subject} locale={locale}>
        <EmailHeading>{t('Je betaallink', 'Your payment link', 'Ton lien de paiement', locale)}</EmailHeading>
        <Paragraph>{t(`Dag ${data.firstName},`, `Hi ${data.firstName},`, `Bonjour ${data.firstName},`, locale)}</Paragraph>
        <Paragraph>
          {t(
            `Nog te betalen voor ${data.event}: ${data.remaining}. Betalen kan via deze beveiligde link:`,
            `Still to pay for ${data.event}: ${data.remaining}. You can pay via this secure link:`,
            `Reste à payer pour ${data.event} : ${data.remaining}. Tu peux payer via ce lien sécurisé :`,
            locale,
          )}
        </Paragraph>
        {data.payUrl && <PayButton href={data.payUrl} label={t('Betalen', 'Pay now', 'Payer', locale)} />}
        {transferNote(data, locale)}
      </EmailShell>
    ),
  }
}

/** "Prefer a bank transfer?" line, for rows that have a structured reference. */
function transferNote(data: RegistrationEmailData, locale: EmailLocale) {
  if (!data.allowBankTransfer || !data.iban || !data.ogm) return null
  const amount = data.remaining ?? data.amount
  return (
    <Paragraph>
      {t(
        `Liever overschrijven? Maak ${amount} over naar ${data.iban} met gestructureerde mededeling ${data.ogm}.`,
        `Prefer a bank transfer? Transfer ${amount} to ${data.iban} with structured reference ${data.ogm}.`,
        `Tu préfères un virement ? Vire ${amount} sur le compte ${data.iban} avec la communication structurée ${data.ogm}.`,
        locale,
      )}
    </Paragraph>
  )
}

/** Mollie payment failed, was canceled or expired: offer the pay link again. */
export function paymentFailed(data: RegistrationEmailData, locale: EmailLocale): EmailResult {
  const subject = t(
    `Je betaling voor ${data.event} is niet gelukt`,
    `Your payment for ${data.event} did not go through`,
    `Ton paiement pour ${data.event} n’a pas abouti`,
    locale,
  )
  return {
    subject,
    element: (
      <EmailShell preview={subject} locale={locale}>
        <EmailHeading>
          {t('Je betaling is niet gelukt', 'Your payment did not go through', 'Ton paiement n’a pas abouti', locale)}
        </EmailHeading>
        <Paragraph>{t(`Dag ${data.firstName},`, `Hi ${data.firstName},`, `Bonjour ${data.firstName},`, locale)}</Paragraph>
        <Paragraph>
          {t(
            `Je inschrijving voor ${data.event} (${data.dates}) is bewaard, maar de online betaling is niet gelukt of werd afgebroken. Je plaats is pas vastgelegd na betaling. Nog te betalen: ${data.remaining}. Je kan opnieuw betalen via deze beveiligde link:`,
            `Your registration for ${data.event} (${data.dates}) is saved, but the online payment did not go through or was canceled. Your place is only secured once you have paid. Still to pay: ${data.remaining}. You can pay again via this secure link:`,
            `Ton inscription à ${data.event} (${data.dates}) est enregistrée, mais le paiement en ligne n’a pas abouti ou a été annulé. Ta place n’est réservée qu’après paiement. Reste à payer : ${data.remaining}. Tu peux payer à nouveau via ce lien sécurisé :`,
            locale,
          )}
        </Paragraph>
        {data.payUrl && <PayButton href={data.payUrl} label={t('Betalen', 'Pay now', 'Payer', locale)} />}
        {transferNote(data, locale)}
      </EmailShell>
    ),
  }
}

export function waitlist(data: RegistrationEmailData, locale: EmailLocale): EmailResult {
  const subject = t(
    `Je staat op de wachtlijst voor ${data.event}`,
    `You are on the waiting list for ${data.event}`,
    `Tu es sur la liste d’attente pour ${data.event}`,
    locale,
  )
  return {
    subject,
    element: (
      <EmailShell preview={subject} locale={locale}>
        <EmailHeading>{t('Je staat op de wachtlijst', 'You are on the waiting list', 'Tu es sur la liste d’attente', locale)}</EmailHeading>
        <Paragraph>{t(`Dag ${data.firstName},`, `Hi ${data.firstName},`, `Bonjour ${data.firstName},`, locale)}</Paragraph>
        <Paragraph>
          {t(
            `${data.event} (${data.dates}) is volzet, maar je staat nu op de wachtlijst. Komt er een plaats vrij, dan contacteren we je meteen. Je hoeft nu nog niets te betalen.`,
            `${data.event} (${data.dates}) is full, but you are now on the waiting list. If a place opens up, we will contact you right away. You do not need to pay anything yet.`,
            `${data.event} (${data.dates}) est complet, mais tu es maintenant sur la liste d’attente. Si une place se libère, nous te contacterons tout de suite. Tu n’as encore rien à payer.`,
            locale,
          )}
        </Paragraph>
      </EmailShell>
    ),
  }
}

export interface InfoSessionEmailData {
  firstName: string
  event: string
  date: string
  time: string
  meetingUrl: string
}

export function infoSessionConfirmed(
  data: InfoSessionEmailData,
  locale: EmailLocale,
): EmailResult {
  const subject = t(
    `Je bent ingeschreven voor ${data.event}`,
    `You are registered for ${data.event}`,
    `Tu es inscrit·e à ${data.event}`,
    locale,
  )
  return {
    subject,
    element: (
      <EmailShell preview={subject} locale={locale}>
        <EmailHeading>{t('Je bent ingeschreven', 'You are registered', 'Tu es inscrit·e', locale)}</EmailHeading>
        <Paragraph>{t(`Dag ${data.firstName},`, `Hi ${data.firstName},`, `Bonjour ${data.firstName},`, locale)}</Paragraph>
        <Paragraph>{t('Fijn dat je erbij bent!', 'Great to have you!', 'Ravis de te compter parmi nous !', locale)}</Paragraph>
        <DetailRows
          rows={[
            { label: t('Wanneer', 'When', 'Quand', locale), value: `${data.date}, ${data.time}` },
            { label: t('Link', 'Link', 'Lien', locale), value: data.meetingUrl },
          ]}
        />
        <Paragraph>
          {t(
            'Tip: klik een paar minuten vooraf op de link, dan kan je rustig je camera en geluid testen. In de bijlage vind je een uitnodiging voor je agenda.',
            'Tip: click the link a few minutes early so you can calmly test your camera and sound. The attachment holds a calendar invite.',
            'Astuce : clique sur le lien quelques minutes à l’avance pour tester tranquillement ta caméra et ton son. Tu trouveras en pièce jointe une invitation pour ton agenda.',
            locale,
          )}
        </Paragraph>
      </EmailShell>
    ),
  }
}

export interface InternalEmailData {
  event: string
  name: string
  status: string
  fields: { label: string; value: string }[]
  invoice?: { company: string; peppol: string }
}

/** Internal notification, always Dutch (brief §13.9). */
export function internalRegistration(data: InternalEmailData): EmailResult {
  const subject = `Nieuwe inschrijving: ${data.event}, ${data.name} (${data.status})`
  return {
    subject,
    element: (
      <EmailShell preview={subject} locale="nl">
        <EmailHeading>Nieuwe inschrijving</EmailHeading>
        {data.invoice && (
          <Paragraph>
            {`Factuur gevraagd (Peppol: ${data.invoice.peppol}) — ${data.invoice.company}`}
          </Paragraph>
        )}
        <DetailRows rows={data.fields} />
        <Paragraph>Alle inschrijvingen staan in de Google Sheet.</Paragraph>
      </EmailShell>
    ),
  }
}

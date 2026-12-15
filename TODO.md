# TODO

- [x] Create a dedicated email address for this organisation (team@insightseminars.be, with newsletter@ as alias)
- [ ] Ensure Mollie and Brevo are functional. Brevo is done (live NL newsletter sign-up tested 2026-12-15); Mollie is still untested
- [ ] Go through the payment flow together
- [ ] Link it to the Google Drive process
- [ ] Youtube kanaal aanmaken met nieuwe 
- [ ] vrijwilligers sectie op community pagina
- [ ] Homepage
  

## To confirm with the client

### Legal & company details
- [ ] Provide the legal company details for the footer (Studio → Instellingen): legal name, legal form, registered office, enterprise number (KBO) and RPR court. All are still empty.
- [ ] Supply the text for the **Privacy policy**, **Terms & conditions** and **Safeguarding / code of conduct** pages. All three are empty and the site shows "This text will be published soon".
- [ ] Review the parental consent text (Instellingen) against the final terms and safeguarding policy

### Programme content (Sanity)
- [ ] Official (international) names for Tiener Insight I, II and III
- [ ] Typical group size for each seminar (draft: "Meestal 20 tot 40 deelnemers"). It's empty on every programme.
- [ ] Confirm the duration and location of Insight III. It's currently "5 dagen", but the brief marked it [TE BEVESTIGEN].
- [ ] Addresses for the venues Stayokay Arnhem and 't Werkhuys
- [ ] Link to the international calendar: confirm whether `https://insightseminars.org` is the correct URL

### Accounts & access needed for go-live
- [ ] Mollie: account under the organisation, live API key and website profile approved
- [x] Brevo: account, verified sender domain, NL/EN/FR newsletter lists and double opt-in templates (IDs for `BREVO_LIST_ID_*` / `BREVO_DOI_TEMPLATE_ID_*`). Done 2026-12-15: account "Insight Seminars Belgium", domain insightseminars.be authenticated, senders team@ and newsletter@, lists NL=3/EN=4/FR=5, DOI templates NL=1/EN=2/FR=3
- [ ] Google: service account with access to the registrations sheet (`GOOGLE_SHEET_ID`). The three `GOOGLE_*` vars are set in Vercel production; still to prove with one test registration
- [ ] Confirm the addresses for notifications and invoices (`NOTIFY_EMAIL`, `INVOICE_EMAIL`). `EMAIL_FROM` is set to team@insightseminars.be; the other two still default to `info@insightseminars.be`, which is also shown in the footer and error messages. Check that info@ actually receives mail, or point them at team@
- [ ] Choose a payment mode for launch: `mollie` or `bank_transfer` (`PAYMENT_MODE`, already set in Vercel production). Also confirm the IBAN and account holder, and the 7-day payment deadline for bank transfers.
- [ ] Sanity plan: decide whether to upgrade so "Vertaal velden" (AI Assist) works, or have the client translate by hand

## Pre-launch checklist

### Code fixes
- [x] Fail loudly in production when Sheets, Mollie or Brevo keys are missing. Done: on the live deployment a missing Sheets config now throws (the visitor sees an error), missing keys log as errors, and row contents are no longer logged. Today a registration is silently dropped (the visitor still sees success) and the full row, including personal data, is written to the server log (`lib/integrations/sheets.ts`).
- [x] Surface Brevo send failures (`lib/integrations/brevo.ts`). Done: `sendEmail` returns whether Brevo accepted the email; the webhook only stamps after a successful send (else 500 so Mollie retries), the cron only clears the box after a successful send, and the contact form shows an error instead of a false success. They are only logged now, so:
  - the Mollie webhook stamps `bevestiging_verstuurd_op` before the confirmation is actually sent
  - the pay-link cron clears `stuur_betaallink` even when the email failed
- [x] Pay-link cron: one failing row aborts the whole run; continue with the remaining rows and report the failures
- [ ] (Low) Mollie webhook: guard against two concurrent "paid" callbacks sending the confirmation twice
- [x] Cleanup: remove stale "Prompt N" comments (e.g. `components/register/steps.tsx:193`) and the `[v0]` log prefixes

### Vercel / Sanity setup
- [x] Set all integration env vars in Vercel production (`MOLLIE_API_KEY`, `PAYMENT_LINK_SECRET`, `GOOGLE_*`, `BREVO_*`, `EMAIL_FROM`, `PAYMENT_MODE`, `NEXT_PUBLIC_SITE_URL`). On 2026-12-15 `PAYMENT_LINK_SECRET` was added and `NEXT_PUBLIC_SITE_URL` changed from the vercel.app address to `https://www.insightseminars.be`
- [x] Set `CRON_SECRET` in Vercel, otherwise the daily pay-link cron is always rejected (set 2026-12-15)
- [ ] Set `SANITY_REVALIDATE_SECRET` in Vercel and add the matching webhook in Sanity (→ `/api/revalidate`), so Studio changes show instantly instead of after up to 60 s. The secret is set in Vercel; the Sanity webhook is not checked yet
- [ ] Run one live Mollie test payment end to end. The webhook URL needs no registration in Mollie: the code sends it with every payment (`lib/integrations/mollie.ts`)
- [ ] Check that the registrations sheet has the expected header row (columns are mapped by header name)

## Found in the review of 2026-12-15

- [ ] Registrations sheet in the team@insightseminars.be Google account: the new sheet is live (`GOOGLE_SHEET_ID` updated and redeployed). Still to do: copy any existing registrations from the old sheet, and make one test registration to check that the row arrives
- [ ] Review the registration process again, end to end: form → payment (Mollie or bank transfer) → row in the sheet → confirmation and internal emails → pay-link cron
  Found in the first code review (2026-12-15), most urgent first:
  - [x] **Pay link says "already paid" when nothing was paid.** On registration `openstaand_eur` is set to 0 when someone picks the full amount, so the pay link shows "al betaald" for "pay later", after an abandoned Mollie payment (also the "try again" button) and in the cron's pay-link email. Set outstanding = price − earlier deposit − sponsoring when the row is created (`lib/registration/submit.ts`)
  - [x] **Abandoned Mollie payment sends no email.** Only the webhook's "paid" branch emails, so the registrant gets nothing. Send the pay link on failed / expired / canceled
  - [x] **A Mollie error aborts the whole registration.** The visitor sees a generic error and no row is written. Catch it and fall back to "waiting for payment" with a pay link
  - [x] **The webhook recalculates the balance and ignores volunteer edits.** The pay page charges `openstaand_eur`, but the webhook recomputes from the price, so a discount entered by a volunteer ends as "deposit paid" instead of "paid" and no confirmation goes out
  - [x] **Bank transfer: no confirmation when the money arrives.** Also the `stuur_betaallink` tick box does nothing for these rows, because they have no `betaallink`
  - [x] **The bank-transfer confirmation page shows the full price, not the deposit** (the email shows the right amount)
  - [x] **Terms / privacy links in the form open in the same tab**, so the visitor loses the filled-in form. Open them in a new tab
  - [x] **Error messages hard-code info@insightseminars.be**, which may not receive mail
  - [x] **No protection against double registration.** Pressing "back" after Mollie and submitting again creates a second row
  - [x] **Offer bank transfer next to Mollie.** The form's payment step now asks "online or bank transfer" when Studio → Instellingen has "Overschrijving toestaan" on and an IBAN filled in
  Volunteers: when a bank transfer arrives, set `status` to `betaald` (and fill `betaald_eur`); the next morning's run sends the confirmation and stamps `bevestiging_verstuurd_op`
- [ ] Move the logins of every service (Vercel, Sanity, Brevo, Mollie, Google, YouTube) to the team@insightseminars.be email address, and note in the new team Google Drive where the login details are kept. Never put passwords or keys in this repo
- [ ] Redirect the Dutch domain to the Belgian site. The code already 301s every `insightseminars.nl` / `www.insightseminars.nl` path to the matching `.be` page (`lib/legacy-redirects.ts`, `next.config.ts`), but neither .nl domain is on the Vercel project yet. Steps: Vercel → project → Settings → Domains → add `insightseminars.nl` and `www.insightseminars.nl` *without* a Vercel redirect (so the per-path map in the code is used), then set the DNS records Vercel shows at the .nl registrar (apex `A`, `www` `CNAME`). Check with an old URL that it lands on the right `.be` page

- [ ] Delete the old `BREVO_API_KEY` rows in Vercel (production, preview, development). The site now reads `BREVO_API_KEY_INSIGHT_SEMINARS` first
- [ ] Edit the French text that is already in Sanity Studio (the repo fixes in PR 30 only changed the seed)
- [ ] 36 seed fields in `lib/content/mock.ts` had no English, so the live English FAQ and programme pages showed Dutch. English is now in the seed; run `pnpm migrate:en` once (needs `SANITY_API_WRITE_TOKEN`) to copy it into Sanity
- [ ] Brevo rejects API calls from Vercel unless its authorised-IPs check stays off (Vercel IPs aren't static). Keep it off, or route through a fixed IP


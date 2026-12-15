# Juridische pagina's: wat de klant nog moet invullen of bevestigen

Er staan concepten klaar voor de **privacyverklaring**, de **algemene voorwaarden** en **veiligheid en gedragscode**, in het Nederlands, Engels en Frans (`lib/content/legal-drafts.ts`). Ze zijn geschreven voor wat de site echt doet: inschrijvingen in een Google Sheet, mails en nieuwsbrief via Brevo, betalen via Mollie of overschrijving, hosting bij Vercel, teksten in Sanity, en alleen een analytische cookie na toestemming.

De concepten zijn geen juridisch advies. Laat ze bij voorkeur nalezen door een jurist, zeker de annuleringsregels en het herroepingsrecht.

## A. In te vullen in Studio → Instellingen → Organisatie

Deze velden verschijnen in de footer én in de juridische teksten. Zolang een veld leeg is, toont de pagina een geel blokje "nog in te vullen".

| Veld | Voorbeeld |
| --- | --- |
| Juridische naam | Insight Seminars België |
| Rechtsvorm | vzw |
| Maatschappelijke zetel | Straat 1, 2000 Antwerpen |
| Ondernemingsnummer (KBO) | 0123.456.789 |
| RPR + rechtbank | Ondernemingsrechtbank Antwerpen, afdeling Antwerpen |
| Telefoon | +32 ... |
| Vertrouwenspersoon: naam | Voornaam Naam |
| Vertrouwenspersoon: e-mail | vertrouwenspersoon@insightseminars.be |
| Vertrouwenspersoon: telefoon | +32 ... |

## B. Te bevestigen keuzes (staan nu als voorstel in de tekst)

1. **Annuleringsregels** (voorwaarden §6): tot 30 dagen vooraf alles terug min € 50; 29 tot 8 dagen vooraf 50%; minder dan 8 dagen of niet komen: niets terug; één keer kosteloos verplaatsen tot 8 dagen vooraf; plaats doorgeven mag.
2. **Herroepingsrecht** (voorwaarden §5): we beroepen ons op de uitzondering voor vrijetijdsactiviteiten op een vaste datum (art. VI.53, 12° WER). Akkoord, of liever toch 14 dagen herroepingsrecht?
3. **Betaaltermijn**: overschrijving binnen 7 dagen, saldo van een voorschot vóór de start.
4. **Btw**: prijzen staan als totaalprijs. Is de organisatie btw-plichtig of vrijgesteld?
5. **Verzekering**: de voorwaarden zeggen dat jullie verzekerd zijn voor burgerlijke aansprakelijkheid. Klopt dat? Zo niet, schrappen.
6. **Bewaartermijnen** (privacy §5): deelnamegeschiedenis tot 10 jaar na de laatste deelname; noodcontact en intentie gewist binnen 3 maanden na het seminar; toestemmingsbewijzen 2 jaar; contactvragen 1 jaar. Wie wist die kolommen in de Sheet, en wanneer?
7. **Toegang tot gegevens**: wie heeft toegang tot de Sheet en de mailbox? Krijgen facilitators en vrijwilligers deelnemersgegevens? Gaan er gegevens naar Insight in het buitenland? (De tekst zegt nu: nee.)
8. **Tweestapsverificatie**: de privacytekst zegt dat die aanstaat op de accounts (Google, Brevo, Mollie, Vercel, Sanity). Aanzetten of de zin schrappen.
9. **Foto's**: waar worden sfeerfoto's gepubliceerd (site, Instagram, nieuwsbrief)?
10. **Team bij Tiener Insight** (veiligheid §3–4): vragen jullie een uittreksel uit het strafregister model 2? Ondertekent elk teamlid de gedragscode? Zijn er altijd minstens twee volwassenen bij de groep? Aparte kamers bij overnachting? Afspraken over gsm-gebruik?
11. **Leeftijd**: Tiener Insight is voor 14 tot 19 jaar. Klopt dat voor alle drie de niveaus?
12. **Toestemmingstekst ouders** (Instellingen → Toestemming tieners): verwijst naar de voorwaarden en het veiligheidsbeleid. Na goedkeuring de versie ophogen.

## C. Publiceren (na goedkeuring)

1. Pas eventuele wijzigingen eerst aan in `lib/content/legal-drafts.ts` (NL en EN zijn de bron, FR volgt), of later rechtstreeks in Studio.
2. Laad de teksten in Sanity met een schrijftoken (sanity.io/manage → API → Tokens, rol Editor), lokaal en nooit op Vercel:

   ```bash
   NEXT_PUBLIC_SANITY_PROJECT_ID=... SANITY_API_WRITE_TOKEN=... pnpm migrate:legal --dry-run
   NEXT_PUBLIC_SANITY_PROJECT_ID=... SANITY_API_WRITE_TOKEN=... pnpm migrate:legal
   ```

   Het script vult alleen pagina's die in Studio nog leeg zijn. `--force` overschrijft ook ingevulde pagina's.
3. Controleer `/nl/privacy`, `/nl/algemene-voorwaarden` en `/nl/veiligheid-en-gedragscode` (en EN, FR): er mag geen geel "nog in te vullen" meer staan.
4. Wijzig je later iets inhoudelijks, verhoog dan in Studio de **Versie** en de datum. De versie van de voorwaarden wordt bij elke inschrijving bewaard.

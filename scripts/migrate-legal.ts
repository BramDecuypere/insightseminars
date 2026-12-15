/**
 * Load the draft legal texts (privacy, terms, safeguarding) from
 * lib/content/legal-drafts.ts into Sanity, in NL, EN and FR.
 *
 * Safe by default: a page whose Dutch body was already filled in Studio is
 * skipped, so an editor's text is never overwritten. Pass --force to replace
 * the bodies anyway (for example after the client approved a new draft).
 * Headings ("## ") and bullets ("- ") become real Portable Text headings and
 * lists, so editors see normal formatting in Studio.
 *
 * Usage:
 *   npx tsx scripts/migrate-legal.ts --dry-run   # show what would change
 *   npx tsx scripts/migrate-legal.ts              # fill empty pages
 *   npx tsx scripts/migrate-legal.ts --force      # overwrite filled pages too
 *
 * Needs SANITY_API_WRITE_TOKEN (never set this on Vercel) plus the public
 * project id/dataset env vars, same as scripts/seed.ts.
 */
import { createClient } from 'next-sanity'

import { LEGAL_DRAFT_DATE, LEGAL_DRAFT_VERSION, legalDrafts } from '../lib/content/legal-drafts'
import { markupToBlock } from '../lib/content/legal-markup'
import { legalPages } from '../lib/content/mock'
import type { LegalKind } from '../lib/content/types'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const token = process.env.SANITY_API_WRITE_TOKEN
const dryRun = process.argv.includes('--dry-run')
const force = process.argv.includes('--force')

if (!projectId) throw new Error('NEXT_PUBLIC_SANITY_PROJECT_ID ontbreekt.')
if (!token) throw new Error('SANITY_API_WRITE_TOKEN ontbreekt (alleen lokaal instellen).')

const client = createClient({ projectId, dataset, token, apiVersion: '2024-10-01', useCdn: false })

let keyCounter = 0
const key = () => `lg${(keyCounter++).toString(36)}`
const toBlocks = (paragraphs: string[] | undefined) => (paragraphs ?? []).map((p) => markupToBlock(p, key))

type Existing = { _id: string; body?: { nl?: unknown[] } } | null

async function main() {
  const kinds = Object.keys(legalDrafts) as LegalKind[]
  let changed = 0

  for (const kind of kinds) {
    const draft = legalDrafts[kind]
    const seed = legalPages.find((p) => p.kind === kind)!
    const existing = await client.fetch<Existing>(
      `*[_type == "legalPage" && kind == $kind && !(_id in path("drafts.**"))][0]{ _id, body }`,
      { kind },
    )
    const filled = Array.isArray(existing?.body?.nl) && existing.body.nl.length > 0
    if (filled && !force) {
      console.log(`- ${kind}: al ingevuld in Studio, overgeslagen (gebruik --force om te overschrijven)`)
      continue
    }

    const body = { nl: toBlocks(draft.nl), en: toBlocks(draft.en), fr: toBlocks(draft.fr) }
    const id = existing?._id ?? `legal-${kind}`
    console.log(
      `- ${kind}: ${existing ? 'body vullen' : 'document aanmaken'} (${id}), ` +
        `${body.nl.length} NL / ${body.en.length} EN / ${body.fr.length} FR blokken, versie ${LEGAL_DRAFT_VERSION}`,
    )
    changed++
    if (dryRun) continue

    if (existing) {
      await client
        .patch(id)
        .set({ body, version: LEGAL_DRAFT_VERSION, updatedAt: LEGAL_DRAFT_DATE })
        .commit()
    } else {
      await client.create({
        _id: id,
        _type: 'legalPage',
        kind,
        title: seed.title,
        body,
        version: LEGAL_DRAFT_VERSION,
        updatedAt: LEGAL_DRAFT_DATE,
      })
    }
  }

  console.log(dryRun ? `\nDry run: ${changed} pagina('s) zouden wijzigen.` : `\nKlaar: ${changed} pagina('s) bijgewerkt.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})

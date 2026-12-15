/**
 * One-off migration: fill the body of the three legal pages (privacy, terms,
 * safeguarding) in Sanity with the reviewed texts from lib/content/legal-texts.ts.
 *
 * A locale is only written when its body in Sanity is still empty, so texts
 * edited in Studio are never overwritten and the script is safe to re-run.
 * Run it only after the texts have had a legal review.
 *
 * Usage:
 *   npx tsx scripts/migrate-legal.ts --dry-run   # review the plan, no writes
 *   npx tsx scripts/migrate-legal.ts              # apply
 *
 * Needs SANITY_API_WRITE_TOKEN (never set this on Vercel) plus the public
 * project id/dataset env vars, same as scripts/seed.ts.
 */
import { randomUUID } from 'node:crypto'
import { createClient } from 'next-sanity'

import { legalTexts } from '../lib/content/legal-texts'
import type { LegalKind, Locale } from '../lib/content/types'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const token = process.env.SANITY_API_WRITE_TOKEN
const dryRun = process.argv.includes('--dry-run')

if (!projectId) throw new Error('NEXT_PUBLIC_SANITY_PROJECT_ID ontbreekt.')
if (!token) throw new Error('SANITY_API_WRITE_TOKEN ontbreekt (alleen lokaal instellen).')

const client = createClient({ projectId, dataset, token, apiVersion: '2025-01-01', useCdn: false })

const key = () => randomUUID().replace(/-/g, '').slice(0, 12)

const toBlocks = (paragraphs: string[]) =>
  paragraphs.map((text) => ({
    _type: 'block',
    _key: key(),
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: key(), text, marks: [] }],
  }))

const LOCALES: Locale[] = ['nl', 'en', 'fr']

async function main() {
  const docs = await client.fetch<{ _id: string; kind: LegalKind; body?: Record<string, unknown[]> }[]>(
    `*[_type == "legalPage"]{ _id, kind, body }`,
  )

  let tx = client.transaction()
  let changes = 0

  for (const doc of docs) {
    const source = legalTexts[doc.kind]
    if (!source) continue
    const set: Record<string, unknown> = {}
    for (const locale of LOCALES) {
      const paragraphs = source[locale] ?? []
      if (paragraphs.length === 0) continue
      if ((doc.body?.[locale]?.length ?? 0) > 0) {
        console.log(`skip  ${doc.kind}.${locale}: already has text in Sanity`)
        continue
      }
      set[`body.${locale}`] = toBlocks(paragraphs)
      console.log(`fill  ${doc.kind}.${locale}: ${paragraphs.length} paragraphs`)
    }
    if (Object.keys(set).length > 0) {
      tx = tx.patch(doc._id, (p) => p.setIfMissing({ body: {} }).set(set))
      changes++
    }
  }

  if (changes === 0) return console.log('Nothing to update.')
  if (dryRun) return console.log(`Dry run: ${changes} document(s) would be updated.`)
  await tx.commit()
  console.log(`Updated ${changes} legal page(s).`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})

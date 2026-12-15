/**
 * One-off migration: fill the French (`fr`) fields of every Sanity document
 * (pages, programs, events, FAQ, team, settings, ...) with the reviewed
 * translations from the mock seed.
 *
 * Matching is done on the Dutch text: a field only gets French when its
 * current Dutch value is identical to the seed's Dutch value. Fields that were
 * edited in Studio since seeding are listed as "skipped" so an editor can
 * translate them by hand. Existing French values are never overwritten, so the
 * script is safe to re-run.
 *
 * Usage:
 *   npx tsx scripts/migrate-fr.ts --dry-run   # review the plan, no writes
 *   npx tsx scripts/migrate-fr.ts              # apply
 *
 * Needs SANITY_API_WRITE_TOKEN (never set this on Vercel) plus the public
 * project id/dataset env vars, same as scripts/seed.ts.
 */
import { createClient } from 'next-sanity'

import * as mock from '../lib/content/mock'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'
const token = process.env.SANITY_API_WRITE_TOKEN
const dryRun = process.argv.includes('--dry-run')

if (!projectId) throw new Error('NEXT_PUBLIC_SANITY_PROJECT_ID ontbreekt.')
if (!token) throw new Error('SANITY_API_WRITE_TOKEN ontbreekt (alleen lokaal instellen).')

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: '2024-10-01',
  useCdn: false,
})

type LocaleValue = string | string[]
type Node = Record<string, unknown>

const isRecord = (value: unknown): value is Node =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isLocaleValue = (value: unknown): value is LocaleValue =>
  typeof value === 'string' ||
  (Array.isArray(value) && value.every((item) => typeof item === 'string'))

const serialize = (value: LocaleValue) => JSON.stringify(value)

/** Dutch text -> French text, collected from every localized field in the seed. */
function collectTranslations(node: unknown, out: Map<string, LocaleValue>) {
  if (Array.isArray(node)) {
    node.forEach((item) => collectTranslations(item, out))
    return
  }
  if (!isRecord(node)) return
  if (isLocaleValue(node.nl) && isLocaleValue(node.fr)) out.set(serialize(node.nl), node.fr)
  Object.values(node).forEach((child) => collectTranslations(child, out))
}

type Plan = { set: Record<string, LocaleValue>; skipped: string[] }

function planPatches(node: unknown, path: string, translations: Map<string, LocaleValue>, plan: Plan) {
  if (Array.isArray(node)) {
    node.forEach((item, index) => {
      const segment = isRecord(item) && typeof item._key === 'string' ? `[_key=="${item._key}"]` : `[${index}]`
      planPatches(item, `${path}${segment}`, translations, plan)
    })
    return
  }
  if (!isRecord(node)) return

  if (isLocaleValue(node.nl)) {
    const hasFrench = Array.isArray(node.fr) ? node.fr.length > 0 : Boolean(node.fr)
    if (!hasFrench && (Array.isArray(node.nl) ? node.nl.length > 0 : node.nl.trim())) {
      const french = translations.get(serialize(node.nl))
      if (french) plan.set[`${path}.fr`] = french
      else plan.skipped.push(path)
    }
  }

  for (const [field, child] of Object.entries(node)) {
    if (field.startsWith('_') || field === 'nl' || field === 'en' || field === 'fr') continue
    planPatches(child, path ? `${path}.${field}` : field, translations, plan)
  }
}

async function run() {
  const translations = new Map<string, LocaleValue>()
  collectTranslations(Object.values(mock), translations)

  const ids: string[] = await client.fetch(`*[!(_type match "sanity.*") && !(_type match "system.*")]._id`)
  if (ids.length === 0) {
    console.log('Geen documenten gevonden.')
    return
  }
  let total = 0

  for (const id of ids) {
    const doc = await client.getDocument(id)
    const plan: Plan = { set: {}, skipped: [] }
    planPatches(doc, '', translations, plan)

    const count = Object.keys(plan.set).length
    if (count === 0 && plan.skipped.length === 0) continue
    total += count
    console.log(`\n${id}: ${count} Franse velden in te vullen`)
    for (const path of Object.keys(plan.set)) console.log(`  + ${path}`)
    if (plan.skipped.length) {
      console.log(`  ${plan.skipped.length} velden overgeslagen (Nederlandse tekst gewijzigd in Studio, vertaal handmatig):`)
      for (const path of plan.skipped) console.log(`  - ${path}`)
    }

    if (!dryRun && count > 0) {
      await client.patch(id).set(plan.set).commit()
      console.log(`  Opgeslagen.`)
    }
  }

  console.log(`\nTotaal: ${total} Franse velden.`)
  if (dryRun) console.log('\nDry run: er is niets weggeschreven.')
}

run().catch((error) => {
  console.error(error)
  process.exit(1)
})

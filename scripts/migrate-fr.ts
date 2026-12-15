/**
 * One-off migration: fill the French (`fr`) fields, or with `--locale=en` the
 * English (`en`) fields, of every Sanity document (pages, programs, events,
 * FAQ, team, settings, ...) with the reviewed translations from the mock seed.
 *
 * Matching is done on the Dutch text: a field only gets French when its
 * current Dutch value is identical to the seed's Dutch value. Fields that were
 * edited in Studio since seeding are listed as "skipped" so an editor can
 * translate them by hand. Existing values in the target language are never
 * overwritten, so the script is safe to re-run.
 *
 * Usage:
 *   npx tsx scripts/migrate-fr.ts --dry-run   # review the plan, no writes
 *   npx tsx scripts/migrate-fr.ts              # apply
 *   npx tsx scripts/migrate-fr.ts --locale=en  # same for English (pnpm migrate:en)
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
const localeArg = process.argv.find((arg) => arg.startsWith('--locale='))?.slice('--locale='.length)
const target: 'fr' | 'en' = localeArg === 'en' ? 'en' : 'fr'
const targetLabel = target === 'en' ? 'Engelse' : 'Franse'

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

/** Dutch text -> target-language text, collected from every localized field in the seed. */
function collectTranslations(node: unknown, out: Map<string, LocaleValue>) {
  if (Array.isArray(node)) {
    node.forEach((item) => collectTranslations(item, out))
    return
  }
  if (!isRecord(node)) return
  if (isLocaleValue(node.nl) && isLocaleValue(node[target])) out.set(serialize(node.nl), node[target] as LocaleValue)
  Object.values(node).forEach((child) => collectTranslations(child, out))
}

type Block = { _type: 'block'; children?: { text?: string }[] }

/** Portable Text (rich text fields such as FAQ answers) is stored as blocks. */
const isBlocks = (value: unknown): value is Block[] =>
  Array.isArray(value) &&
  value.length > 0 &&
  value.every((item) => isRecord(item) && item._type === 'block')

/** One plain-text paragraph per block, matching the seed's string[] shape. */
const blocksToText = (blocks: Block[]): string[] =>
  blocks.map((block) => (block.children ?? []).map((span) => span.text ?? '').join(''))

const randomKey = () => Math.random().toString(36).slice(2, 14)

/** Seed paragraphs -> Portable Text blocks, the same shape scripts/seed.ts writes. */
const textToBlocks = (paragraphs: LocaleValue) =>
  (Array.isArray(paragraphs) ? paragraphs : [paragraphs]).map((text) => ({
    _type: 'block',
    _key: randomKey(),
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: randomKey(), text, marks: [] }],
  }))

type Plan = { set: Record<string, unknown>; skipped: string[] }

function planPatches(node: unknown, path: string, translations: Map<string, LocaleValue>, plan: Plan) {
  if (Array.isArray(node)) {
    node.forEach((item, index) => {
      const segment = isRecord(item) && typeof item._key === 'string' ? `[_key=="${item._key}"]` : `[${index}]`
      planPatches(item, `${path}${segment}`, translations, plan)
    })
    return
  }
  if (!isRecord(node)) return

  const rich = isBlocks(node.nl)
  const dutch: LocaleValue | undefined = rich
    ? blocksToText(node.nl as Block[])
    : isLocaleValue(node.nl)
      ? node.nl
      : undefined
  if (dutch !== undefined) {
    const current = node[target]
    const hasTarget = Array.isArray(current) ? current.length > 0 : Boolean(current)
    if (!hasTarget && (Array.isArray(dutch) ? dutch.length > 0 : dutch.trim())) {
      const translated = translations.get(serialize(dutch))
      if (translated) plan.set[`${path}.${target}`] = rich ? textToBlocks(translated) : translated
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
    console.log(`\n${id}: ${count} ${targetLabel} velden in te vullen`)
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

  console.log(`\nTotaal: ${total} ${targetLabel} velden.`)
  if (dryRun) console.log('\nDry run: er is niets weggeschreven.')
}

run().catch((error) => {
  console.error(error)
  process.exit(1)
})

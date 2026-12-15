import { Fragment, type ReactNode } from 'react'
import { getFormatter, getTranslations } from 'next-intl/server'
import { getSettings, pick, pickRich } from '@/lib/content'
import { parseLegalParagraphs } from '@/lib/content/legal-markup'
import type { LegalPage, Locale, SiteSettings } from '@/lib/content/types'

/** Settings that legal texts may reference as {name}. */
const TOKENS = [
  'orgName',
  'legalName',
  'legalForm',
  'registeredOffice',
  'enterpriseNumber',
  'rprCourt',
  'email',
  'phone',
  'safeguardingName',
  'safeguardingEmail',
  'safeguardingPhone',
] as const satisfies readonly (keyof SiteSettings)[]
type Token = (typeof TOKENS)[number]
const TOKEN_RE = new RegExp(`\\{(${TOKENS.join('|')})\\}`, 'g')

/**
 * Replace {token} with the matching site setting. An empty setting becomes a
 * visible "to be completed" marker, so a missing company detail is obvious
 * instead of silently invented or dropped.
 */
function fillTokens(text: string, settings: SiteSettings, missing: string): ReactNode {
  const parts = text.split(TOKEN_RE)
  if (parts.length === 1) return text
  return parts.map((part, i) => {
    if (i % 2 === 0) return part ? <Fragment key={i}>{part}</Fragment> : null
    const value = settings[part as Token]
    if (typeof value === 'string' && value.trim()) return <Fragment key={i}>{value}</Fragment>
    return (
      <mark key={i} className="rounded bg-amber-100 px-1 text-inkt">
        [{missing}]
      </mark>
    )
  })
}

/**
 * Legal page renderer (brief §13.10): title, version and last-updated meta,
 * then the rich-text body. When the body is still empty, a single placeholder
 * sentence is shown instead of blank space — never invented legal text.
 * Paragraphs prefixed "## " / "- " render as headings and bullet lists, and
 * {token} placeholders are filled from the site settings.
 */
export async function LegalView({
  page,
  locale,
  placeholder,
}: {
  page: LegalPage
  locale: Locale
  placeholder: string
}) {
  const [t, tl, format, settings] = await Promise.all([
    getTranslations('footer'),
    getTranslations('legal'),
    getFormatter(),
    getSettings(),
  ])
  const body = pickRich(page.body, locale)
  const hasBody = body.length > 0
  const fill = (text: string) => fillTokens(text, settings, tl('missing'))

  const meta: string[] = []
  if (page.version) meta.push(t('version', { version: page.version }))
  if (page.updatedAt) {
    meta.push(t('updated', { date: format.dateTime(new Date(page.updatedAt), { dateStyle: 'long' }) }))
  }

  return (
    <article className="bg-papier">
      <div className="container-site section-y">
        <div className="mx-auto max-w-2xl">
          <h1 className="type-h1 text-inkt text-balance">{pick(page.title, locale)}</h1>
          {meta.length > 0 ? (
            <p className="type-small mt-4 text-leisteen">{meta.join(' \u00b7 ')}</p>
          ) : null}

          {hasBody ? (
            <div className="mt-8 space-y-4">
              {parseLegalParagraphs(body).map((node, i) => {
                if (node.type === 'heading') {
                  return (
                    <h2 key={i} className="type-h3 pt-6 text-inkt text-balance">
                      {fill(node.text)}
                    </h2>
                  )
                }
                if (node.type === 'list') {
                  return (
                    <ul key={i} className="type-body list-disc space-y-2 pl-6 text-inkt">
                      {node.items.map((item, j) => (
                        <li key={j}>{fill(item)}</li>
                      ))}
                    </ul>
                  )
                }
                return (
                  <p key={i} className="type-body text-inkt">
                    {fill(node.text)}
                  </p>
                )
              })}
            </div>
          ) : (
            <p className="type-body mt-8 rounded-panel bg-mist p-6 text-leisteen">{placeholder}</p>
          )}
        </div>
      </div>
    </article>
  )
}

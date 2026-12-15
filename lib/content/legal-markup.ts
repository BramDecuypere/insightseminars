/**
 * Light markup for legal pages, shared by the Sanity mapper, the renderer and
 * the seed/migration scripts. The app keeps rich text as an array of plain
 * paragraphs; for legal pages two prefixes carry structure:
 *   "## " → section heading (Portable Text style h2)
 *   "- "  → bullet list item (Portable Text listItem "bullet")
 */

export const HEADING_PREFIX = '## '
export const BULLET_PREFIX = '- '

export type LegalNode =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }

/** Group prefixed paragraphs into headings, paragraphs and bullet lists. */
export function parseLegalParagraphs(paragraphs: string[]): LegalNode[] {
  const nodes: LegalNode[] = []
  for (const p of paragraphs) {
    if (p.startsWith(HEADING_PREFIX)) {
      nodes.push({ type: 'heading', text: p.slice(HEADING_PREFIX.length).trim() })
    } else if (p.startsWith(BULLET_PREFIX)) {
      const text = p.slice(BULLET_PREFIX.length).trim()
      const last = nodes[nodes.length - 1]
      if (last?.type === 'list') last.items.push(text)
      else nodes.push({ type: 'list', items: [text] })
    } else {
      nodes.push({ type: 'paragraph', text: p })
    }
  }
  return nodes
}

type PortableBlock = {
  _type?: string
  style?: string
  listItem?: string
  children?: { text?: string }[]
}

/** Portable Text block → prefixed paragraph (headings h1–h4 and any list item). */
export function blockToMarkup(block: PortableBlock): string {
  const text = (block.children ?? []).map((c) => c.text ?? '').join('')
  if (block.listItem) return `${BULLET_PREFIX}${text}`
  if (block.style && /^h[1-4]$/.test(block.style)) return `${HEADING_PREFIX}${text}`
  return text
}

/** Prefixed paragraph → Portable Text block, for the seed and migration scripts. */
export function markupToBlock(paragraph: string, key: () => string) {
  const isHeading = paragraph.startsWith(HEADING_PREFIX)
  const isBullet = paragraph.startsWith(BULLET_PREFIX)
  const text = isHeading
    ? paragraph.slice(HEADING_PREFIX.length)
    : isBullet
      ? paragraph.slice(BULLET_PREFIX.length)
      : paragraph
  return {
    _type: 'block',
    _key: key(),
    style: isHeading ? 'h2' : 'normal',
    ...(isBullet ? { listItem: 'bullet', level: 1 } : {}),
    markDefs: [],
    children: [{ _type: 'span', _key: key(), text, marks: [] }],
  }
}

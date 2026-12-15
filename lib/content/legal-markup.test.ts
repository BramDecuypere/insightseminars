import { describe, expect, it } from 'vitest'
import { legalDrafts } from './legal-drafts'
import { blockToMarkup, markupToBlock, parseLegalParagraphs } from './legal-markup'

describe('legal markup', () => {
  it('groups headings, paragraphs and consecutive bullets', () => {
    expect(parseLegalParagraphs(['## Title', 'Intro', '- a', '- b', 'Outro', '- c'])).toEqual([
      { type: 'heading', text: 'Title' },
      { type: 'paragraph', text: 'Intro' },
      { type: 'list', items: ['a', 'b'] },
      { type: 'paragraph', text: 'Outro' },
      { type: 'list', items: ['c'] },
    ])
  })

  it('round-trips through Portable Text blocks', () => {
    let n = 0
    const key = () => `k${n++}`
    for (const p of ['## Heading', '- Item', 'Plain text']) {
      expect(blockToMarkup(markupToBlock(p, key))).toBe(p)
    }
  })

  it('has every draft in NL, EN and FR with the same structure', () => {
    for (const draft of Object.values(legalDrafts)) {
      const shape = (ps: string[] = []) => parseLegalParagraphs(ps).map((n) => n.type).join(',')
      expect(draft.en?.length).toBeGreaterThan(0)
      expect(draft.fr?.length).toBeGreaterThan(0)
      expect(shape(draft.en)).toBe(shape(draft.nl))
      expect(shape(draft.fr)).toBe(shape(draft.nl))
    }
  })
})

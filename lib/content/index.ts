import { hasSanity } from '@/sanity/env'
import { sortByStart } from '@/lib/domain/events'
import * as mock from './mock'
import * as sanity from './sanity'
import type {
  Locale,
  LocaleRichText,
  LocaleString,
  InternationalLink,
  LegalKind,
  VideoClip,
} from './types'
import { localized } from '@/lib/localized'

/**
 * Content getters (brief Prompt 1 §5, §8.1). Pages may only read content
 * through these. They serve Sanity when NEXT_PUBLIC_SANITY_PROJECT_ID is set
 * and fall back to the mock seed otherwise, so the v0 preview works before
 * Sanity is connected. Signatures never change, so pages don't care which.
 *
 * Singletons fall back to the mock when Sanity has nothing yet (fresh project),
 * which keeps pages rendering during the initial content migration.
 */

/**
 * Editorial placeholder marker used in Studio drafts to flag copy that still
 * needs sign-off. Any value containing it is treated as unset so it never
 * reaches the live site; existing `? :` render guards then hide the block.
 */
const PLACEHOLDER_MARKER = '[TE BEVESTIGEN]'

const UNCONFIRMED_MARKERS = [PLACEHOLDER_MARKER, 'TE BEVESTIGEN', 'TO CONFIRM', 'À CONFIRMER']

function isPlaceholder(value: string): boolean {
  return UNCONFIRMED_MARKERS.some((marker) => value.includes(marker))
}

/** Resolve a localized field, always falling back to Dutch (§5.1). */
export function pick(field: LocaleString | undefined, locale: Locale): string {
  if (!field) return ''
  const value = localized(field, locale) || ''
  return isPlaceholder(value) ? '' : value
}

/** Resolve localized rich text (paragraph array) with Dutch fallback. */
export function pickRich(field: LocaleRichText | undefined, locale: Locale): string[] {
  if (!field) return []
  const value = localized(field, locale) || []
  return value.filter((p) => !isPlaceholder(p))
}

/**
 * True when a clip can actually play. The Sanity mapper already drops clips
 * without a file or YouTube link; this guards content from any other source.
 */
export function hasVideo(clip: VideoClip | undefined): clip is VideoClip {
  return Boolean(clip && (clip.file || clip.youtubeUrl))
}

export async function getSettings() {
  if (hasSanity) return (await sanity.getSettings()) ?? mock.settings
  return mock.settings
}

/**
 * Deep-fill `value` from `fallback`: recurse into plain objects, and use the
 * fallback wherever the Sanity value is null/undefined, an empty string, or an
 * empty array. Keeps partially-populated Sanity documents rendering during the
 * initial content migration instead of crashing on missing sections.
 */
function withFallback<T>(value: unknown, fallback: T): T {
  if (value === null || value === undefined) return fallback
  if (typeof value === 'string') return (value.trim() === '' ? fallback : value) as T
  if (Array.isArray(value)) return (value.length === 0 ? fallback : value) as T
  if (
    typeof value === 'object' &&
    typeof fallback === 'object' &&
    fallback !== null &&
    !Array.isArray(fallback)
  ) {
    const out: Record<string, unknown> = { ...(value as Record<string, unknown>) }
    for (const key of Object.keys(fallback as Record<string, unknown>)) {
      out[key] = withFallback(
        (value as Record<string, unknown>)[key],
        (fallback as Record<string, unknown>)[key],
      )
    }
    return out as T
  }
  return value as T
}

/** An image as the content layer models it (`ImageAsset`). */
function isImage(value: unknown): boolean {
  return typeof value === 'object' && value !== null && typeof (value as { src?: unknown }).src === 'string'
}

/**
 * Copy of a mock document with every image removed. Once Sanity is connected,
 * the mock's stock photos must never show up silently: an image the client
 * left empty in Studio renders as "no image" (each section handles that), so
 * what they see on the site always matches what they can edit. Text still
 * falls back, so an unfinished document keeps rendering.
 */
function withoutImages<T>(value: T): T {
  if (Array.isArray(value)) {
    const kept = value.filter((v) => !isImage(v)).map((v) => withoutImages(v))
    return (kept.length === 0 && value.length > 0 ? undefined : kept) as T
  }
  if (typeof value === 'object' && value !== null) {
    const out: Record<string, unknown> = {}
    for (const [key, v] of Object.entries(value)) {
      if (!isImage(v)) out[key] = withoutImages(v)
    }
    return out as T
  }
  return value
}

export async function getHomePage() {
  if (hasSanity) {
    const page = await sanity.getHomePage()
    const fallback = withoutImages(mock.homePage)
    if (!page) return fallback
    return withFallback(page, fallback)
  }
  return mock.homePage
}

export async function getAboutPage() {
  if (hasSanity) return (await sanity.getAboutPage()) ?? withoutImages(mock.aboutPage)
  return mock.aboutPage
}

export async function getTeensPage() {
  if (hasSanity) return (await sanity.getTeensPage()) ?? withoutImages(mock.teensPage)
  return mock.teensPage
}

export async function getCommunityPage() {
  if (hasSanity) {
    const page = await sanity.getCommunityPage()
    if (!page) return mock.communityPage
    return withFallback(page, mock.communityPage)
  }
  return mock.communityPage
}

/**
 * International links, managed on the Community page. Falls back to the
 * deprecated Instellingen field until the Community page has links.
 */
export async function getInternationalLinks(): Promise<InternationalLink[]> {
  const [page, settings] = await Promise.all([getCommunityPage(), getSettings()])
  return page.internationalLinks.length > 0 ? page.internationalLinks : settings.internationalLinks
}

/**
 * International links for compact lists (footer, Seminars page): the
 * highlighted ones, or all of them while none is highlighted.
 */
export function highlightedLinks(links: InternationalLink[]): InternationalLink[] {
  const highlighted = links.filter((l) => l.highlight)
  return highlighted.length > 0 ? highlighted : links
}

export async function getContactPage() {
  if (hasSanity) return (await sanity.getContactPage()) ?? withoutImages(mock.contactPage)
  return mock.contactPage
}

export async function getPrograms() {
  if (hasSanity) return sanity.getPrograms()
  return [...mock.programs].sort((a, b) => {
    if (a.track !== b.track) return a.track === 'adults' ? -1 : 1
    return a.order - b.order
  })
}

export async function getProgramBySlug(slug: string) {
  if (hasSanity) return sanity.getProgramBySlug(slug)
  return mock.programs.find((p) => p.slug === slug) ?? null
}

/** Visible (future/ongoing) events, sorted by start (§6.1). */
export async function getUpcomingEvents(now: Date = new Date()) {
  if (hasSanity) return sanity.getUpcomingEvents(now)
  const visible = mock.events.filter((e) => new Date(e.end).getTime() >= now.getTime())
  return sortByStart(visible)
}

export async function getEventBySlug(slug: string) {
  if (hasSanity) return sanity.getEventBySlug(slug)
  return mock.events.find((e) => e.slug === slug) ?? null
}

/** Upcoming events for a single program, sorted by start. */
export async function getEventsForProgram(slug: string, now: Date = new Date()) {
  const events = await getUpcomingEvents(now)
  return events.filter((e) => e.programSlug === slug)
}

export async function getFaqs() {
  if (hasSanity) return sanity.getFaqs()
  return [...mock.faqs].sort((a, b) => a.order - b.order)
}

export async function getTeam() {
  if (hasSanity) return sanity.getTeam()
  return [...mock.team].sort((a, b) => a.order - b.order)
}

export async function getFacilitators() {
  if (hasSanity) return sanity.getFacilitators()
  return mock.facilitators
}

export async function getLegalPage(kind: LegalKind) {
  if (hasSanity) return (await sanity.getLegalPage(kind)) ?? mock.legalPages.find((l) => l.kind === kind) ?? null
  return mock.legalPages.find((l) => l.kind === kind) ?? null
}

export async function getTestimonials() {
  if (hasSanity) return sanity.getTestimonials()
  return mock.testimonials.filter((t) => t.consentConfirmed)
}

/** Visible international events, sorted by start (past ones drop off, §5.2). */
export async function getInternationalEvents(now: Date = new Date()) {
  if (hasSanity) return sanity.getInternationalEvents(now)
  const visible = mock.internationalEvents.filter(
    (e) => new Date(e.end).getTime() >= now.getTime(),
  )
  return sortByStart(visible)
}

export async function getVenues() {
  if (hasSanity) return sanity.getVenues()
  return mock.venues
}

export async function getVenueById(id: string) {
  if (hasSanity) return sanity.getVenueById(id)
  return mock.venues.find((v) => v._id === id) ?? null
}

export async function getFacilitatorById(id: string) {
  if (hasSanity) return sanity.getFacilitatorById(id)
  return mock.facilitators.find((f) => f._id === id) ?? null
}

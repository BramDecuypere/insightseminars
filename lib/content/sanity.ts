import { sanityFetch } from '@/sanity/lib/fetch'
import { imageUrl } from '@/sanity/lib/image'
import * as q from '@/sanity/lib/queries'
import { blockToMarkup } from './legal-markup'
import type {
  AboutPage,
  CaptionedPhoto,
  CommunityBlock,
  CommunityPage,
  ContactPage,
  Facilitator,
  Faq,
  HomePage,
  ImageAsset,
  InsightEvent,
  InternationalEvent,
  LegalKind,
  LegalPage,
  LocaleRichText,
  Program,
  SiteSettings,
  TeamMember,
  TeensPage,
  Testimonial,
  Venue,
  VideoClip,
} from './types'

/**
 * Sanity-backed content getters (brief §8.1). They return exactly the app
 * types from ./types, so pages don't know whether the data came from Sanity or
 * the mock seed. index.ts picks between the two based on NEXT_PUBLIC_SANITY_PROJECT_ID.
 *
 * Every read is tagged `sanity:<type>` so the revalidate webhook busts it.
 */

// --- Normalisers ------------------------------------------------------------

/** Sanity image (asset + hotspot + alt) -> {src, alt}, respecting hotspot. */
function img(value: unknown): ImageAsset | undefined {
  const v = value as { asset?: unknown; alt?: ImageAsset['alt']; caption?: ImageAsset['caption'] } | undefined
  if (!v || !v.asset) return undefined
  return { src: imageUrl(v as never), alt: v.alt ?? { nl: '' }, caption: v.caption }
}

/** Array of Sanity images -> ImageAsset[], dropping any entry without an asset. */
function gallery(value: unknown): ImageAsset[] | undefined {
  if (!Array.isArray(value)) return undefined
  const mapped = value.map((v) => img(v)).filter((v): v is ImageAsset => Boolean(v))
  return mapped.length ? mapped : undefined
}

/**
 * Portable Text blocks -> plain-text paragraphs (one string per block). With
 * `markup`, headings and list items keep a "## " / "- " prefix (legal pages).
 */
function blocks(value: unknown, markup = false): string[] {
  if (!Array.isArray(value)) return []
  return value
    .filter((b) => b && (b as { _type?: string })._type === 'block')
    .map((b) =>
      markup
        ? blockToMarkup(b)
        : ((b as { children?: { text?: string }[] }).children ?? [])
            .map((c) => c.text ?? '')
            .join(''),
    )
    .filter((s) => s.trim().length > 0)
}

function rich(value: unknown, markup = false): LocaleRichText | undefined {
  const v = value as { nl?: unknown; en?: unknown; fr?: unknown } | undefined
  if (!v) return undefined
  const nl = blocks(v.nl, markup)
  const en = v.en ? blocks(v.en, markup) : undefined
  const fr = v.fr ? blocks(v.fr, markup) : undefined
  return { nl, ...(en && en.length ? { en } : {}), ...(fr && fr.length ? { fr } : {}) }
}

/** Array of captionedPhoto objects, dropping any entry without an image asset. */
function captionedPhotos(value: unknown): CaptionedPhoto[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((v: { image?: unknown; title?: CaptionedPhoto['title']; text?: CaptionedPhoto['text'] }) => {
    const image = img(v?.image)
    return image ? [{ image, title: v.title, text: v.text }] : []
  })
}

/**
 * `source` has an initialValue, so Sanity stores a clip object even when no
 * video was entered. Treat that as no clip, so renderers never show a play
 * button (or video JSON-LD) for a video that doesn't exist.
 */
function video(value: unknown): VideoClip | undefined {
  const v = value as (VideoClip & { poster?: unknown }) | undefined
  if (!v || !(v.file || v.youtubeUrl)) return undefined
  return { ...v, poster: img(v.poster) as ImageAsset }
}

// Deep-map the well-known localeRichText / image / video fields per type.
function mapProgram<T extends Record<string, any>>(p: T | null): T | null {
  if (!p) return p
  return {
    ...p,
    heroImage: img(p.heroImage),
    gallery: gallery(p.gallery),
    howItWorks: rich(p.howItWorks),
    forWhom: rich(p.forWhom),
    videoClip: video(p.videoClip),
    testimonials: Array.isArray(p.testimonials) ? p.testimonials.map((t: any) => mapTestimonial(t)) : p.testimonials,
    videoTestimonials: Array.isArray(p.videoTestimonials)
      ? p.videoTestimonials.map((t: any) => mapTestimonial(t))
      : p.videoTestimonials,
  }
}

function mapEvent<T extends Record<string, any>>(e: T | null): T | null {
  if (!e) return e
  return {
    ...e,
    image: img(e.image),
    notes: rich(e.notes),
    emailInfo: rich(e.emailInfo),
    ...(Array.isArray(e.testimonials) ? { testimonials: e.testimonials.map((t: any) => mapTestimonial(t)) } : {}),
    ...(e.gallery ? { gallery: gallery(e.gallery) } : {}),
  }
}

function mapTestimonial<T extends Record<string, any>>(t: T): T {
  return { ...t, photo: img(t.photo), videoClip: video(t.videoClip) }
}

function mapFaq<T extends Record<string, any>>(f: T): T {
  return { ...f, answer: rich(f.answer) }
}

/** Person (team member or facilitator): bio is localeRichText (Portable Text) — normalise to paragraphs. */
function mapPerson<T extends Record<string, any>>(x: T): T {
  return { ...x, photo: img(x.photo), ...(x.bio ? { bio: rich(x.bio) } : {}) }
}

function mapVenue<T extends Record<string, any>>(v: T): T {
  return { ...v, image: img(v.image) }
}

// --- Getters ----------------------------------------------------------------

export async function getSettings(): Promise<SiteSettings | null> {
  const s = await sanityFetch<any>({ query: q.settingsQuery, tags: ['sanity:siteSettings'] })
  if (!s) return null
  return {
    ...s,
    defaultSeo: s.defaultSeo
      ? { ...s.defaultSeo, ogImage: s.defaultSeo.ogImage ? imageUrl(s.defaultSeo.ogImage, 1200) : undefined }
      : undefined,
  } as SiteSettings
}

export async function getHomePage(): Promise<HomePage | null> {
  const h = await sanityFetch<any>({ query: q.homePageQuery, tags: ['sanity:homePage', 'sanity:testimonial', 'sanity:program'] })
  if (!h) return null
  // Legacy: these two photos used to be gallery positions 0 and 1. Keep reading
  // them until the named fields are filled in Studio.
  const { gallery: legacyGallery, ...rest } = h
  const legacy = gallery(legacyGallery) ?? []
  return {
    ...rest,
    hero: h.hero ? { ...h.hero, image: img(h.hero.image) } : h.hero,
    recognise: { ...h.recognise, image: img(h.recognise?.image) ?? legacy[1] },
    path: { ...h.path, backgroundImage: img(h.path?.backgroundImage) ?? legacy[0] },
    testimonials: Array.isArray(h.testimonials) ? h.testimonials.map((t: any) => mapTestimonial(t)) : [],
    videoClip: video(h.videoClip),
    videoPoster: img(h.videoPoster),
  } as HomePage
}

export async function getAboutPage(): Promise<AboutPage | null> {
  const a = await sanityFetch<any>({ query: q.aboutPageQuery, tags: ['sanity:aboutPage', 'sanity:testimonial', 'sanity:person'] })
  if (!a) return null
  return {
    ...a,
    testimonials: Array.isArray(a.testimonials) ? a.testimonials.map((t: any) => mapTestimonial(t)) : [],
    teamPhotos: captionedPhotos(a.teamPhotos),
    featuredFacilitators: Array.isArray(a.featuredFacilitators)
      ? a.featuredFacilitators.filter(Boolean).map((f: any) => mapPerson(f))
      : [],
    facilitatorVideos: Array.isArray(a.facilitatorVideos)
      ? a.facilitatorVideos.map((v: unknown) => video(v)).filter(Boolean)
      : [],
    videoClip: video(a.videoClip),
    gallery: gallery(a.gallery),
  } as AboutPage
}

export async function getTeensPage(): Promise<TeensPage | null> {
  const t = await sanityFetch<any>({ query: q.teensPageQuery, tags: ['sanity:teensPage', 'sanity:testimonial'] })
  if (!t) return null
  return {
    ...t,
    media: t.media ? { image: img(t.media.image), videoClip: video(t.media.videoClip) } : undefined,
    gallery: gallery(t.gallery),
    videoTestimonials: Array.isArray(t.videoTestimonials)
      ? t.videoTestimonials.map((x: any) => mapTestimonial(x))
      : [],
  } as TeensPage
}

function mapCommunityBlock(b: any): CommunityBlock {
  return {
    ...b,
    photos: gallery(b?.photos) ?? [],
    testimonials: Array.isArray(b?.testimonials) ? b.testimonials.map((t: any) => mapTestimonial(t)) : [],
  }
}

export async function getCommunityPage(): Promise<CommunityPage | null> {
  const c = await sanityFetch<any>({ query: q.communityPageQuery, tags: ['sanity:communityPage', 'sanity:testimonial'] })
  if (!c) return null
  return {
    ...c,
    image: img(c.image),
    belgium: mapCommunityBlock(c.belgium),
    international: mapCommunityBlock(c.international) as CommunityPage['international'],
    internationalLinks: Array.isArray(c.internationalLinks) ? c.internationalLinks : [],
  }
}

export async function getContactPage(): Promise<ContactPage | null> {
  return (await sanityFetch<any>({ query: q.contactPageQuery, tags: ['sanity:contactPage'] })) as
    | ContactPage
    | null
}

export async function getPrograms(): Promise<Program[]> {
  const list = await sanityFetch<any[]>({ query: q.programsQuery, tags: ['sanity:program', 'sanity:testimonial'] })
  return (list ?? []).map((p) => mapProgram(p)) as Program[]
}

export async function getProgramBySlug(slug: string): Promise<Program | null> {
  const p = await sanityFetch<any>({
    query: q.programBySlugQuery,
    params: { slug },
    tags: ['sanity:program', 'sanity:testimonial'],
  })
  return mapProgram(p) as Program | null
}

export async function getUpcomingEvents(now: Date = new Date()): Promise<InsightEvent[]> {
  const list = await sanityFetch<any[]>({
    query: q.upcomingEventsQuery,
    params: { now: now.toISOString() },
    tags: ['sanity:event', 'sanity:program'],
  })
  return (list ?? []).map((e) => mapEvent(e)) as InsightEvent[]
}

export async function getEventBySlug(slug: string): Promise<InsightEvent | null> {
  const e = await sanityFetch<any>({
    query: q.eventBySlugQuery,
    params: { slug },
    tags: ['sanity:event', 'sanity:program', 'sanity:testimonial'],
  })
  return mapEvent(e) as InsightEvent | null
}

export async function getEventsForProgram(slug: string, now: Date = new Date()): Promise<InsightEvent[]> {
  const events = await getUpcomingEvents(now)
  return events.filter((e) => e.programSlug === slug)
}

export async function getFaqs(): Promise<Faq[]> {
  const list = await sanityFetch<any[]>({ query: q.faqsQuery, tags: ['sanity:faq'] })
  return (list ?? []).map((f) => mapFaq(f)) as Faq[]
}

export async function getTeam(): Promise<TeamMember[]> {
  const list = await sanityFetch<any[]>({ query: q.teamQuery, tags: ['sanity:person'] })
  return (list ?? []).map((m) => mapPerson(m)) as TeamMember[]
}

export async function getFacilitators(): Promise<Facilitator[]> {
  const list = await sanityFetch<any[]>({ query: q.facilitatorsQuery, tags: ['sanity:person'] })
  return (list ?? []).map((f) => mapPerson(f)) as Facilitator[]
}

export async function getFacilitatorById(id: string): Promise<Facilitator | null> {
  const all = await getFacilitators()
  return all.find((f) => f._id === id) ?? null
}

export async function getVenues(): Promise<Venue[]> {
  const list = await sanityFetch<any[]>({ query: q.venuesQuery, tags: ['sanity:venue'] })
  return (list ?? []).map((v) => mapVenue(v)) as Venue[]
}

export async function getVenueById(id: string): Promise<Venue | null> {
  const all = await getVenues()
  return all.find((v) => v._id === id) ?? null
}

export async function getLegalPage(kind: LegalKind): Promise<LegalPage | null> {
  const l = await sanityFetch<any>({
    query: q.legalPageQuery,
    params: { kind },
    tags: ['sanity:legalPage'],
  })
  if (!l) return null
  return { ...l, body: rich(l.body, true) } as LegalPage
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const list = await sanityFetch<any[]>({ query: q.testimonialsQuery, tags: ['sanity:testimonial'] })
  return (list ?? []).map((t) => mapTestimonial(t)) as Testimonial[]
}

export async function getInternationalEvents(now: Date = new Date()): Promise<InternationalEvent[]> {
  const list = await sanityFetch<any[]>({
    query: q.internationalEventsQuery,
    params: { now: now.toISOString().slice(0, 10) },
    tags: ['sanity:internationalEvent', 'sanity:program'],
  })
  return (list ?? []) as InternationalEvent[]
}

/**
 * Content model (brief §5.2). One document holds both languages side by side.
 * These are the shapes the app renders; `sanity/lib` maps them onto Sanity and
 * generates matching GROQ/TypeGen types. Personal data never appears here.
 */

export type Locale = 'nl' | 'en' | 'fr'

/** Field-level translation wrappers (§5.1). Dutch is required, English and French optional. */
export interface LocaleString {
  nl: string
  en?: string
  fr?: string
}
export type LocaleText = LocaleString
/** Simplified rich text: an array of paragraphs per language (Sanity uses Portable Text). */
export interface LocaleRichText {
  nl: string[]
  en?: string[]
  fr?: string[]
}

export interface ImageAsset {
  src: string
  alt?: LocaleString
  caption?: LocaleString
}

/** Photo with a title and explanatory text underneath (e.g. team photos). */
export interface CaptionedPhoto {
  image: ImageAsset
  title?: LocaleString
  text?: LocaleText
}

export type Accent = 'accent1' | 'accent2' | 'accent3' | 'accent4'
export type Track = 'adults' | 'teens'

export interface VideoClip {
  source: 'upload' | 'youtube'
  file?: string
  youtubeUrl?: string
  poster?: ImageAsset
  captions?: { nl?: string; en?: string; fr?: string }
  title?: LocaleString
  speaker?: string
  consentConfirmed: boolean
}

export type PriceKind = 'regular' | 'earlyBird' | 'audit' | 'option'

export interface PriceOption {
  kind: PriceKind
  label: LocaleString
  /** Euros with up to 2 decimals, >= 0. Converted to integer cents in code. */
  amount: number
  /** ISO date (YYYY-MM-DD). Required for earlyBird; valid through end of that day, Brussels. */
  validUntil?: string
  requiresGraduate?: boolean
}

export interface Program {
  _id: string
  title: LocaleString
  subtitle: LocaleString
  /** Official international name, English, never translated (§5.2). */
  officialName?: string
  slug: string
  track: Track
  order: number
  numeral: string
  accent: Accent
  lead: LocaleText
  /** Two-line summary shown in the "Het pad" block on Home (§13.2/§13.3). */
  pathText?: LocaleText
  outcomes: LocaleString[]
  howItWorks: LocaleRichText
  forWhom: LocaleRichText
  durationLabel?: LocaleString
  hoursLabel?: LocaleString
  groupSize?: LocaleString
  expectations?: { title: LocaleString; text: LocaleText }[]
  /** Curated for this program's page (brief: testimonials are picked, not just filtered). */
  testimonials?: Testimonial[]
  videoTestimonials?: Testimonial[]
  videoClip?: VideoClip
  ageMin?: number
  ageMax?: number
  /** Program slugs the registration form asks about (§6.4). */
  prerequisites?: string[]
  nextDateNote?: LocaleString
  heroImage?: ImageAsset
  gallery?: ImageAsset[]
  faqs?: string[]
  seo?: { title: LocaleString; description: LocaleString }
}

export type EventType = 'seminar' | 'teenSeminar' | 'infoSession' | 'workshop' | 'event'
export type EventLanguage = 'nl' | 'en' | 'fr' | 'en-nl' | 'nl-en' | 'fr-nl' | 'nl-fr'
export type RegistrationStatus = 'open' | 'almostFull' | 'full' | 'closed'
export type PaymentTiming = 'immediate' | 'later'

export interface InsightEvent {
  _id: string
  type: EventType
  programSlug?: string
  title?: LocaleString
  slug: string
  /** ISO datetime with Brussels offset. */
  start: string
  end: string
  scheduleNote?: LocaleString
  venueId?: string
  online?: boolean
  /** Private (§5.2): never exposed in page queries. Omitted from mock public data. */
  meetingUrl?: string
  facilitatorIds?: string[]
  language: EventLanguage
  priceOptions: PriceOption[]
  registrationStatus: RegistrationStatus
  waitlistEnabled?: boolean
  depositAmount?: number
  registrationDeadline?: string
  paymentTiming: PaymentTiming
  paymentDueDate?: string
  image?: ImageAsset
  notes?: LocaleRichText
  emailInfo?: LocaleRichText
  /** Info sessions, workshops & events only; fetched on the registration page. */
  testimonials?: Testimonial[]
  gallery?: ImageAsset[]
}

export interface Facilitator {
  _id: string
  name: string
  slug: string
  role: LocaleString
  bio?: LocaleRichText
  /** A few sentences for the About page; falls back to `bio`. */
  shortBio?: LocaleText
  photo?: ImageAsset
  website?: string
}

export interface TeamMember {
  _id: string
  name: string
  role: LocaleString
  bio?: LocaleRichText
  photo?: ImageAsset
  order: number
}

export interface Venue {
  _id: string
  name: string
  street?: string
  postalCode?: string
  city?: string
  country?: string
  mapsUrl?: string
  accessibility?: LocaleText
  image?: ImageAsset
}

export type FaqCategory = 'algemeen' | 'praktisch' | 'betalen' | 'tieners'

export interface Faq {
  _id: string
  question: LocaleString
  answer: LocaleRichText
  category: FaqCategory
  order: number
}

export type TestimonialAudience = 'adults' | 'teens' | 'parents'

export interface Testimonial {
  _id: string
  quote: LocaleText
  situation: LocaleString
  name: string
  context: LocaleString
  photo?: ImageAsset
  videoClip?: VideoClip
  programSlugs?: string[]
  audience: TestimonialAudience
  consentConfirmed: boolean
}

export interface InternationalEvent {
  _id: string
  programSlug: string
  country: string
  city: string
  start: string
  end: string
  language: string
  url: string
}

export interface Social {
  platform: string
  url: string
}
export interface LinkItem {
  label: LocaleString
  url: string
  highlight?: boolean
}

export interface SiteSettings {
  orgName: string
  legalName?: string
  legalForm?: string
  registeredOffice?: string
  enterpriseNumber?: string
  rprCourt?: string
  /** Safeguarding contact (vertrouwenspersoon), shown on the safeguarding page. */
  safeguardingName?: string
  safeguardingEmail?: string
  safeguardingPhone?: string
  email: string
  phone?: string
  iban?: string
  bic?: string
  accountHolder?: string
  allowBankTransfer: boolean
  invoiceEmail?: string
  transferDueDays: number
  consentText?: LocaleText
  consentVersion?: string
  socials: Social[]
  internationalLinks: InternationalLink[]
  internationalCalendarUrl?: string
  linksPage: LinkItem[]
  announcement?: { active: boolean; text: LocaleString; link?: string }
  defaultSeo?: { title?: LocaleString; description?: LocaleString; ogImage?: string }
}

export interface ReadMoreBlock {
  heading: LocaleString
  short: LocaleText
  more?: LocaleText
}

export interface HomePage {
  hero: {
  title: LocaleString
  lead: LocaleText
  question?: LocaleString
  primaryCta: LocaleString
  secondaryCta: LocaleString
  image?: ImageAsset
  }
  mission: { heading: LocaleString; body: LocaleText }
  recognise: {
    intro: LocaleText
    situations: {
      label: LocaleString
      testimonialId?: string
      target: 'infoSession' | 'program' | 'about' | 'teens'
      programSlug?: string
    }[]
    fallback: LocaleText
    /** Photo next to the "Herken je dit?" list. */
    image?: ImageAsset
  }
  whatIsInsight: { heading: LocaleString; body: LocaleText }
  howItWorks: { heading: LocaleString; points: { title: LocaleString; text: LocaleText }[] }
  benefits: { heading: LocaleString; items: LocaleString[] }
  testimonialsHeading: LocaleString
  /** Curated in Studio; the first one is shown (brief: testimonials are picked, not just filtered). */
  testimonials: Testimonial[]
  videoClip?: VideoClip
  /** Still shown in the "Wat is Insight?" slot when no clip is uploaded yet. */
  videoPoster?: ImageAsset
  /** trustLine is retained in Sanity for historical data but no longer rendered (tester feedback). */
  forWho: { heading: LocaleString; body: LocaleText; trustLine?: LocaleString }
  path: {
    heading: LocaleString
    intro: LocaleText
    nextInsight1Heading: LocaleString
    infoSessionLine: LocaleString
    teenLine: LocaleString
    /** Photo behind the navy "Het pad" section. */
    backgroundImage?: ImageAsset
  }
  upcomingHeading: LocaleString
  seo: { title: LocaleString; description: LocaleString }
}

export interface AboutPage {
  hero: { title: LocaleString; lead: LocaleText }
  sections: ReadMoreBlock[]
  benefits: { heading: LocaleString; items: LocaleString[] }
  forWho: { heading: LocaleString; body: LocaleText }
  story: { heading: LocaleString; paragraphs: LocaleText[] }
  teamIntro: LocaleText
  testimonialsHeading: LocaleString
  /** Curated in Studio (brief: testimonials are picked, not just the first N confirmed ones). */
  testimonials: Testimonial[]
  /** 'band' scrolls an unlimited number; 'grid' (default) shows up to 3. */
  testimonialsLayout?: 'grid' | 'band'
  /** Up to 2, e.g. core team and leadership team. */
  teamPhotos?: CaptionedPhoto[]
  facilitatorsIntro: LocaleText
  /** Up to 6 picked facilitators; empty means all facilitators. */
  featuredFacilitators?: Facilitator[]
  facilitatorVideos?: VideoClip[]
  support: { heading: LocaleString; body: LocaleText }
  closing: { heading: LocaleString }
  videoClip?: VideoClip
  gallery?: ImageAsset[]
  seo: { title: LocaleString; description: LocaleString }
}

export interface TeensPage {
  hero: { eyebrow: LocaleString; title: LocaleString; lead: LocaleText; points: LocaleString[] }
  media?: { image?: ImageAsset; videoClip?: VideoClip }
  gallery?: ImageAsset[]
  videoTestimonialsHeading?: LocaleString
  /** Up to 3 teen/parent testimonials with a video. */
  videoTestimonials?: Testimonial[]
  parents: {
    heading: LocaleString
    lead: LocaleText
    blocks: { title: LocaleString; text: LocaleText }[]
  }
  seo: { title: LocaleString; description: LocaleString }
}

export type Continent = 'europe' | 'northAmerica' | 'latinAmerica' | 'oceania' | 'asia' | 'africa'

export interface InternationalLink {
  label: string
  url?: string
  /** Groups the link on the Community page; unset links are listed first. */
  continent?: Continent
  /** Shown in the footer and on the Seminars page (all links when none is highlighted). */
  highlight?: boolean
}

export interface CommunityBlock {
  heading: LocaleString
  body: LocaleText
  photos: ImageAsset[]
  testimonials: Testimonial[]
}

/** "Become a volunteer" block on the Community page; the button opens the contact form. */
export interface CommunityVolunteers {
  heading: LocaleString
  body: LocaleText
  /** Ways to help, shown as short cards. */
  roles: { title: LocaleString; text: LocaleText }[]
  ctaLabel: LocaleString
}

export interface CommunityPage {
  hero: { title: LocaleString; lead: LocaleText }
  image?: ImageAsset
  belgium: CommunityBlock
  volunteers: CommunityVolunteers
  international: CommunityBlock & { calendarCta: LocaleString }
  internationalLinks: InternationalLink[]
  seo: { title: LocaleString; description: LocaleString }
}

export interface ContactPage {
  hero: { title: LocaleString; lead: LocaleText }
  sections: { direct: LocaleString; venue: LocaleString; follow: LocaleString }
  seo: { title: LocaleString; description: LocaleString }
}

export type LegalKind = 'privacy' | 'terms' | 'safeguarding'

export interface LegalPage {
  kind: LegalKind
  title: LocaleString
  body: LocaleRichText
  version?: string
  updatedAt?: string
}

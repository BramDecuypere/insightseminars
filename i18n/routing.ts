import { defineRouting } from 'next-intl/routing'

/**
 * next-intl routing (brief §2, §4).
 * - locales nl (default), en and fr
 * - localePrefix 'always' so every URL is prefixed (/nl, /en, /fr)
 * - localeDetection false so everyone lands in Dutch, even with an English browser
 * - localeCookie false so no cookie is ever set
 * - localized pathnames from the §4 table (folder names are the internal keys)
 */
export const routing = defineRouting({
  locales: ['nl', 'en', 'fr'],
  defaultLocale: 'nl',
  localePrefix: 'always',
  localeDetection: false,
  localeCookie: false,
  pathnames: {
    '/': '/',
    '/about': { nl: '/over-insight', en: '/about-insight', fr: '/a-propos-d-insight' },
    '/seminars': { nl: '/seminars', en: '/seminars', fr: '/seminaires' },
    '/seminars/[slug]': { nl: '/seminars/[slug]', en: '/seminars/[slug]', fr: '/seminaires/[slug]' },
    '/teens': { nl: '/tieners', en: '/teens', fr: '/adolescents' },
    '/agenda': { nl: '/agenda', en: '/calendar', fr: '/agenda' },
    '/community': { nl: '/gemeenschap', en: '/community', fr: '/communaute' },
    '/faq': { nl: '/veelgestelde-vragen', en: '/faq', fr: '/questions-frequentes' },
    '/contact': { nl: '/contact', en: '/contact', fr: '/contact' },
    '/links': { nl: '/links', en: '/links', fr: '/liens' },
    '/register/[event]': { nl: '/inschrijven/[event]', en: '/register/[event]', fr: '/inscription/[event]' },
    '/register/confirmation': {
      nl: '/inschrijven/bevestiging',
      en: '/register/confirmation',
      fr: '/inscription/confirmation',
    },
    '/pay/[registrationId]': {
      nl: '/betalen/[registrationId]',
      en: '/pay/[registrationId]',
      fr: '/payer/[registrationId]',
    },
    '/newsletter/confirmed': {
      nl: '/nieuwsbrief/bevestigd',
      en: '/newsletter/confirmed',
      fr: '/newsletter/confirmee',
    },
    '/privacy': { nl: '/privacy', en: '/privacy', fr: '/confidentialite' },
    '/terms': { nl: '/algemene-voorwaarden', en: '/terms-and-conditions', fr: '/conditions-generales' },
    '/safeguarding': {
      nl: '/veiligheid-en-gedragscode',
      en: '/safeguarding',
      fr: '/securite-et-code-de-conduite',
    },
  },
})

export type Locale = (typeof routing.locales)[number]
export type Pathname = keyof typeof routing.pathnames

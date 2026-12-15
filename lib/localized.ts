import type { Locale } from '@/lib/content/types'

/**
 * Resolve one language from a { nl, en?, fr? } field. Dutch is the source
 * language and the fallback for every untranslated English or French value.
 * Safe for client components (no server imports).
 */
export function localized<T>(
  field: Partial<Record<Locale, T>> | undefined | null,
  locale: Locale,
): T | undefined {
  if (!field) return undefined
  const value = field[locale]
  const filled = Array.isArray(value) ? value.length > 0 : Boolean(value)
  return filled ? value : field.nl
}

/** BCP 47 tag per site locale, for Intl formatters and the html lang attribute. */
export const INTL_LOCALE: Record<Locale, string> = {
  nl: 'nl-BE',
  en: 'en-IE',
  fr: 'fr-BE',
}

/** Open Graph locale per site locale. */
export const OG_LOCALE: Record<Locale, string> = {
  nl: 'nl_BE',
  en: 'en_GB',
  fr: 'fr_BE',
}

/** Narrow an arbitrary stored language code (e.g. the sheet's `taal`) to a site locale. */
export function toLocale(value: unknown): Locale {
  return value === 'en' || value === 'fr' ? value : 'nl'
}

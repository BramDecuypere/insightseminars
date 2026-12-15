'use client'

import { Menu } from '@base-ui/react/menu'
import { Check, ChevronDown, Globe } from 'lucide-react'
import { useParams, useSearchParams } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { Suspense } from 'react'
import { Link, usePathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'
import { cn } from '@/lib/utils'

type Variant = 'compact' | 'full' | 'footer'

type SwitcherProps = {
  className?: string
  /** Use dark-on-light colors, for placement on a papier surface (e.g. the header, footer). */
  onLight?: boolean
  /**
   * How the trigger shows the current language.
   * compact = globe + "NL" (header), full = globe + "Nederlands" (mobile sheet),
   * footer = "Nederlands" without the globe icon.
   */
  variant?: Variant
}

const localeLabels: Record<string, { short: string; full: string }> = {
  nl: { short: 'NL', full: 'Nederlands' },
  en: { short: 'EN', full: 'English' },
  fr: { short: 'FR', full: 'Français' },
}

/**
 * Language dropdown, no flags (brief §4). The trigger shows only the current
 * language; the menu lists all locales as real localized links, so the
 * target URL keeps the current page and query string and can be opened in a
 * new tab. Base UI's Menu handles focus, arrow keys, typeahead, Escape and
 * outside clicks. useSearchParams requires a Suspense boundary, so the outer
 * component wraps this with a query-less fallback.
 */
function LanguageMenu({
  className,
  onLight,
  variant = 'compact',
  query,
}: SwitcherProps & { query: Record<string, string> }) {
  const t = useTranslations('nav')
  const active = useLocale()
  const pathname = usePathname()
  const params = useParams()
  const current = localeLabels[active] ?? localeLabels[routing.defaultLocale]

  return (
    <Menu.Root modal={false}>
      <Menu.Trigger
        aria-label={`${t('language')}: ${current.full}`}
        className={cn(
          'group inline-flex min-h-11 w-fit items-center gap-1.5 self-start rounded-md px-2 font-semibold transition-colors outline-none',
          'focus-visible:ring-3 focus-visible:ring-ring/50',
          onLight
            ? 'text-inkt hover:bg-mist data-popup-open:bg-mist'
            : 'text-papier hover:bg-white/10 data-popup-open:bg-white/10',
          variant === 'footer' ? '-ml-2 text-base' : 'text-sm',
          className,
        )}
      >
        {variant !== 'footer' && (
          <Globe
            className={cn('size-4 shrink-0', onLight ? 'text-leisteen' : 'text-papier/70')}
            aria-hidden="true"
          />
        )}
        <span lang={active}>{variant === 'compact' ? current.short : current.full}</span>
        <ChevronDown
          className={cn(
            'size-4 shrink-0 transition-transform duration-200 group-data-popup-open:rotate-180',
            onLight ? 'text-leisteen' : 'text-papier/70',
          )}
          aria-hidden="true"
        />
      </Menu.Trigger>

      <Menu.Portal>
        <Menu.Positioner
          side={variant === 'footer' ? 'top' : 'bottom'}
          align={variant === 'compact' ? 'end' : 'start'}
          sideOffset={6}
          className="z-[60] outline-none"
        >
          <Menu.Popup
            className={cn(
              'min-w-44 origin-(--transform-origin) rounded-xl border border-lijn bg-papier p-1.5 text-inkt shadow-lg shadow-avondblauw/10 outline-none',
              'transition-[opacity,scale] duration-150 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0',
              'motion-reduce:transition-none',
            )}
          >
            {routing.locales.map((locale) => {
              const isActive = locale === active
              const label = localeLabels[locale]

              return (
                <Menu.LinkItem
                  key={locale}
                  closeOnClick
                  label={label.full}
                  render={
                    <Link
                      // @ts-expect-error -- params shape is route-specific but valid at runtime
                      href={{ pathname, params, query }}
                      locale={locale}
                    />
                  }
                  lang={locale}
                  hrefLang={locale}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'flex min-h-11 cursor-pointer items-center gap-3 rounded-md px-3 text-base outline-none select-none',
                    'data-highlighted:bg-mist',
                    isActive ? 'font-semibold text-avondblauw' : 'text-inkt',
                  )}
                >
                  <span
                    className="w-6 text-xs font-semibold tracking-wide text-leisteen"
                    aria-hidden="true"
                  >
                    {label.short}
                  </span>
                  <span className="flex-1">{label.full}</span>
                  {isActive && (
                    <Check className="size-4 shrink-0 text-accent-2-ink" aria-hidden="true" />
                  )}
                </Menu.LinkItem>
              )
            })}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}

function LanguageMenuWithQuery(props: SwitcherProps) {
  const searchParams = useSearchParams()
  return <LanguageMenu {...props} query={Object.fromEntries(searchParams.entries())} />
}

export function LanguageSwitcher(props: SwitcherProps) {
  return (
    <Suspense fallback={<LanguageMenu {...props} query={{}} />}>
      <LanguageMenuWithQuery {...props} />
    </Suspense>
  )
}

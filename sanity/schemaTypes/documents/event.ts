import { defineArrayMember, defineField, defineType } from 'sanity'

import { EventTypeInput } from '../components/EventTypeInput'
import { testimonialReference } from './editorial'

const STATUS_LABEL: Record<string, string> = {
  open: 'Open',
  almostFull: 'Bijna vol',
  full: 'Volzet',
  closed: 'Gesloten',
}

/** Seminar runs show the program's testimonials and photos instead of their own. */
const isSeminarType = (type: unknown) => type === 'seminar' || type === 'teenSeminar'

/** One dated occurrence: a seminar run, an info session or a workshop (§5.2). */
export const event = defineType({
  name: 'event',
  title: 'Activiteit',
  type: 'document',
  groups: [
    { name: 'main', title: 'Algemeen', default: true },
    { name: 'registration', title: 'Inschrijven' },
    { name: 'payment', title: 'Betaling' },
    { name: 'content', title: 'Extra info' },
  ],
  fields: [
    defineField({
      name: 'type',
      title: 'Soort activiteit',
      type: 'string',
      description:
        'Bij "Seminarie" wordt Volwassenen/Tieners automatisch bepaald door het hieronder gekozen seminarie.',
      components: { input: EventTypeInput },
      initialValue: 'seminar',
      group: 'main',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'program',
      title: 'Seminarie',
      type: 'reference',
      to: [{ type: 'program' }],
      group: 'main',
      hidden: ({ parent }) => parent?.type !== 'seminar' && parent?.type !== 'teenSeminar',
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as { type?: string } | undefined
          if ((parent?.type === 'seminar' || parent?.type === 'teenSeminar') && !value) {
            return 'Kies het bijbehorende seminarie.'
          }
          return true
        }),
    }),
    defineField({ name: 'title', title: 'Titel (optioneel)', type: 'localeString', group: 'main' }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      description: 'Bv. insight-1-2027-02-antwerpen. Automatisch voorgesteld, aanpasbaar.',
      options: { maxLength: 120 },
      group: 'main',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'start',
      title: 'Start',
      type: 'datetime',
      options: { timeStep: 15 },
      group: 'main',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'end',
      title: 'Einde',
      type: 'datetime',
      options: { timeStep: 15 },
      group: 'main',
      validation: (rule) =>
        rule.required().custom((value, context) => {
          const parent = context.parent as { start?: string } | undefined
          if (parent?.start && value && new Date(value) <= new Date(parent.start)) {
            return 'Het einde moet na de start liggen.'
          }
          return true
        }),
    }),
    defineField({ name: 'scheduleNote', title: 'Notitie over de uren', type: 'localeString', group: 'main' }),
    defineField({
      name: 'online',
      title: 'Online',
      type: 'boolean',
      initialValue: false,
      group: 'main',
    }),
    defineField({
      name: 'venue',
      title: 'Locatie',
      type: 'reference',
      to: [{ type: 'venue' }],
      group: 'main',
      hidden: ({ parent }) => parent?.online === true,
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as { online?: boolean } | undefined
          if (!parent?.online && !value) return 'Kies een locatie of vink "Online" aan.'
          return true
        }),
    }),
    defineField({
      name: 'meetingUrl',
      title: 'Vergaderlink (privé)',
      description:
        'PRIVÉ. Wordt nooit op de website getoond, alleen in de bevestigingsmail gebruikt. Zet online een wachtruimte aan.',
      type: 'url',
      group: 'main',
      hidden: ({ parent }) => parent?.online !== true,
    }),
    defineField({
      name: 'facilitators',
      title: 'Begeleiders',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'person' }],
          options: { filter: '"facilitator" in roles' },
        }),
      ],
      group: 'main',
    }),
    defineField({
      name: 'language',
      title: 'Taal',
      type: 'string',
      options: {
        list: [
          { title: 'Nederlands', value: 'nl' },
          { title: 'Engels', value: 'en' },
          { title: 'Engels, met Nederlandse vertaling', value: 'en-nl' },
          { title: 'Nederlands, met Engelse vertaling', value: 'nl-en' },
          { title: 'Frans', value: 'fr' },
          { title: 'Frans, met Nederlandse vertaling', value: 'fr-nl' },
          { title: 'Nederlands, met Franse vertaling', value: 'nl-fr' },
        ],
      },
      initialValue: 'nl',
      group: 'main',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'priceOptions',
      title: 'Prijsopties (leeg = gratis)',
      type: 'array',
      of: [defineArrayMember({ type: 'priceOption' })],
      group: 'payment',
    }),
    defineField({
      name: 'registrationStatus',
      title: 'Inschrijfstatus',
      type: 'string',
      options: {
        list: [
          { title: 'Open', value: 'open' },
          { title: 'Bijna vol', value: 'almostFull' },
          { title: 'Volzet', value: 'full' },
          { title: 'Gesloten', value: 'closed' },
        ],
      },
      initialValue: 'open',
      group: 'registration',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'waitlistEnabled',
      title: 'Wachtlijst tonen bij "Volzet"',
      type: 'boolean',
      initialValue: false,
      group: 'registration',
    }),
    defineField({
      name: 'registrationDeadline',
      title: 'Inschrijven kan tot',
      type: 'date',
      options: { dateFormat: 'DD-MM-YYYY' },
      group: 'registration',
    }),
    defineField({
      name: 'depositAmount',
      title: 'Voorschot (euro, optioneel)',
      description: 'Als ingevuld, kunnen deelnemers dit voorschot nu betalen en de rest later.',
      type: 'number',
      group: 'payment',
      validation: (rule) => rule.min(0).precision(2),
    }),
    defineField({
      name: 'paymentTiming',
      title: 'Wanneer betalen',
      type: 'string',
      options: {
        list: [
          { title: 'Meteen', value: 'immediate' },
          { title: 'Later', value: 'later' },
        ],
        layout: 'radio',
      },
      initialValue: 'immediate',
      group: 'payment',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'paymentDueDate',
      title: 'Betalen vóór',
      type: 'date',
      options: { dateFormat: 'DD-MM-YYYY' },
      group: 'payment',
      hidden: ({ parent }) => parent?.paymentTiming !== 'later',
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as { paymentTiming?: string } | undefined
          if (parent?.paymentTiming === 'later' && !value) return 'Vul een betaaldatum in.'
          return true
        }),
    }),
    defineField({
      name: 'image',
      title: 'Affiche of afbeelding',
      description:
        'Bij infosessies, workshops en events groot getoond op de inschrijfpagina (bv. de affiche uit Canva). Wordt niet bijgesneden; ideaal 1200 × 1500 px (4:5, staand). Wordt ook gebruikt bij delen op sociale media.',
      type: 'imageWithAlt',
      group: 'content',
    }),
    defineField({ name: 'notes', title: 'Extra info op de inschrijfpagina', type: 'localeRichText', group: 'content' }),
    defineField({
      name: 'testimonials',
      title: 'Getuigenissen',
      description: 'Maximaal 3, getoond onder het inschrijfformulier.',
      type: 'array',
      of: [testimonialReference()],
      validation: (r) => r.max(3),
      group: 'content',
      hidden: ({ parent }) => isSeminarType(parent?.type),
    }),
    defineField({
      name: 'gallery',
      title: "Foto's van vorige edities",
      description: "Maximaal 3, getoond onder het inschrijfformulier. Liggende foto's, ideaal 2000 × 1500 px (4:3). Ze worden bijgesneden tot 4:3; hou het onderwerp in het midden.",
      type: 'array',
      of: [defineArrayMember({ type: 'imageWithAlt' })],
      validation: (r) => r.max(3),
      group: 'content',
      hidden: ({ parent }) => isSeminarType(parent?.type),
    }),
    defineField({ name: 'emailInfo', title: 'Praktische info in de bevestigingsmail', type: 'localeRichText', group: 'content' }),
  ],
  orderings: [
    { title: 'Startdatum (oplopend)', name: 'startAsc', by: [{ field: 'start', direction: 'asc' }] },
    { title: 'Startdatum (aflopend)', name: 'startDesc', by: [{ field: 'start', direction: 'desc' }] },
  ],
  preview: {
    select: {
      programTitle: 'program.title.nl',
      title: 'title.nl',
      type: 'type',
      start: 'start',
      end: 'end',
      status: 'registrationStatus',
      media: 'image',
    },
    prepare({ programTitle, title, type, start, end, status, media }) {
      // Studio-only list format: "Insight I · 19–21 feb 2027 · Volzet" (§5.3).
      const fmt = new Intl.DateTimeFormat('nl-BE', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'Europe/Brussels',
      })
      let range = ''
      if (start) {
        const s = new Date(start)
        const e = end ? new Date(end) : null
        range =
          e && e.toDateString() !== s.toDateString()
            ? `${new Intl.DateTimeFormat('nl-BE', { day: 'numeric', timeZone: 'Europe/Brussels' }).format(s)}–${fmt.format(e)}`
            : fmt.format(s)
      }
      const name =
        programTitle ||
        title ||
        ({ infoSession: 'Infosessie', workshop: 'Workshop', event: 'Event' }[type as string] ?? 'Activiteit')
      // Past events show "Voorbij" instead of their (now irrelevant) registration status.
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const last = end || start
      const label = last && new Date(last) < today ? 'Voorbij' : (STATUS_LABEL[status] ?? status)
      return {
        title: name,
        subtitle: [range, label].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})

import { defineArrayMember, defineField, defineType } from 'sanity'
import { testimonialReference } from './editorial'

const arr = (type: string) => defineArrayMember({ type })

export const homePage = defineType({
  name: 'homePage',
  title: 'Startpagina',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'sections', title: 'Secties' },
    { name: 'testimonials', title: 'Getuigenissen' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      group: 'hero',
      fields: [
        defineField({ name: 'title', title: 'Titel', type: 'localeString' }),
        defineField({ name: 'lead', title: 'Intro', type: 'localeText' }),
        defineField({ name: 'question', title: 'Vraag', type: 'localeString' }),
        defineField({ name: 'primaryCta', title: 'Knop 1', type: 'localeString' }),
        defineField({ name: 'secondaryCta', title: 'Knop 2', type: 'localeString' }),
        defineField({
          name: 'image',
          title: 'Afbeelding',
          description:
            'Grote achtergrondfoto bovenaan de startpagina, achter de titel. Liggend, ideaal 2400 × 1350 px (16:9), met rustige ruimte links, waar de tekst staat. Zonder foto krijgt de hero een effen blauwe achtergrond.',
          type: 'imageWithAlt',
        }),
      ],
    }),
    defineField({
      name: 'mission',
      title: 'Missie',
      type: 'object',
      group: 'hero',
      fields: [
        defineField({ name: 'heading', title: 'Kop', type: 'localeString' }),
        defineField({ name: 'body', title: 'Tekst', type: 'localeText' }),
      ],
    }),
    defineField({
      name: 'recognise',
      title: '"Herken je dit?"',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({ name: 'intro', title: 'Intro', type: 'localeText' }),
        defineField({ name: 'situations', title: 'Situaties', type: 'array', of: [arr('situationItem')] }),
        defineField({ name: 'fallback', title: 'Afsluitende tekst', type: 'localeText' }),
        defineField({
          name: 'image',
          title: 'Afbeelding',
          description:
            'Foto naast de lijst "Herken je dit?". Liggend, ideaal 1600 × 1200 px (4:3). Zonder foto wordt alleen de tekst getoond.',
          type: 'imageWithAlt',
        }),
      ],
    }),
    defineField({
      name: 'whatIsInsight',
      title: '"Wat is Insight?"',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({ name: 'heading', title: 'Kop', type: 'localeString' }),
        defineField({ name: 'body', title: 'Tekst', type: 'localeText' }),
      ],
    }),
    defineField({
      name: 'howItWorks',
      title: '"Zo werkt het"',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({ name: 'heading', title: 'Kop', type: 'localeString' }),
        defineField({ name: 'points', title: 'Punten', type: 'array', of: [arr('titledText')] }),
      ],
    }),
    defineField({ name: 'benefits', title: '"Wat kan het je brengen?"', type: 'benefitsBlock', group: 'sections' }),
    defineField({ name: 'forWho', title: '"Voor wie?"', type: 'forWhoBlock', group: 'sections' }),
    defineField({
      name: 'path',
      title: '"Het pad"',
      type: 'object',
      group: 'sections',
      fields: [
        defineField({ name: 'heading', title: 'Kop', type: 'localeString' }),
        defineField({ name: 'intro', title: 'Intro', type: 'localeText' }),
        defineField({ name: 'nextInsight1Heading', title: 'Kop volgende Insight I', type: 'localeString' }),
        defineField({ name: 'infoSessionLine', title: 'Infosessie-regel', type: 'localeString' }),
        defineField({ name: 'teenLine', title: 'Tiener-regel', type: 'localeString' }),
        defineField({
          name: 'backgroundImage',
          title: 'Achtergrondfoto',
          description:
            'Foto achter de blauwe sectie "Het pad". Ze wordt sterk donkerblauw overkleurd, dus een rustige, liggende foto werkt het best, ideaal 2000 × 1125 px (16:9). Zonder foto blijft de sectie effen blauw.',
          type: 'imageWithAlt',
        }),
      ],
    }),
    defineField({ name: 'upcomingHeading', title: 'Kop "Komende activiteiten"', type: 'localeString', group: 'sections' }),
    defineField({ name: 'testimonialsHeading', title: 'Kop getuigenissen', type: 'localeString', group: 'testimonials' }),
    defineField({
      name: 'testimonials',
      title: 'Getuigenissen op deze pagina',
      description: 'De eerste getuigenis in de lijst wordt getoond.',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'testimonial' }] })],
      group: 'testimonials',
    }),
    defineField({ name: 'videoClip', title: 'Videofragment', type: 'videoClip', group: 'testimonials' }),
    defineField({
      name: 'videoPoster',
      title: 'Poster (zonder clip)',
      description: 'Wordt momenteel nergens op de startpagina getoond.',
      type: 'imageWithAlt',
      group: 'testimonials',
      hidden: ({ value }) => !(value as { asset?: unknown } | undefined)?.asset,
    }),
    defineField({
      name: 'gallery',
      title: 'Fotogalerij (verouderd)',
      description:
        'Niet meer gebruiken. Zet de foto\'s in "Herken je dit?" → Afbeelding en "Het pad" → Achtergrondfoto. Zolang die leeg zijn, wordt foto 1 hier nog als achtergrond van "Het pad" getoond en foto 2 bij "Herken je dit?". Dit veld verdwijnt zodra het leeg is.',
      type: 'array',
      of: [arr('imageWithAlt')],
      group: 'sections',
      deprecated: { reason: 'Vervangen door de afbeeldingsvelden in "Herken je dit?" en "Het pad".' },
      hidden: ({ value }) => !Array.isArray(value) || value.length === 0,
    }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Startpagina' }) },
})

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'Over Insight',
  type: 'document',
  fields: [
    defineField({ name: 'hero', title: 'Hero', type: 'heroBasic' }),
    defineField({ name: 'sections', title: 'Secties', type: 'array', of: [arr('readMoreBlock')] }),
    defineField({ name: 'benefits', title: '"Wat kan het je brengen?"', type: 'benefitsBlock' }),
    defineField({ name: 'forWho', title: '"Voor wie?"', type: 'forWhoBlock' }),
    defineField({
      name: 'story',
      title: 'Het verhaal',
      type: 'object',
      fields: [
        defineField({ name: 'heading', title: 'Kop', type: 'localeString' }),
        defineField({ name: 'paragraphs', title: 'Alinea\'s', type: 'array', of: [arr('localeText')] }),
      ],
    }),
    defineField({ name: 'teamIntro', title: 'Intro team', type: 'localeText' }),
    defineField({
      name: 'teamPhotos',
      title: "Teamfoto's",
      description: 'Maximaal 2 (bv. kernteam en leadership team), elk met een titel en uitleg eronder.',
      type: 'array',
      of: [arr('captionedPhoto')],
      validation: (r) => r.max(2),
    }),
    defineField({ name: 'testimonialsHeading', title: 'Kop getuigenissen', type: 'localeString' }),
    defineField({
      name: 'testimonialsLayout',
      title: 'Weergave getuigenissen',
      type: 'string',
      options: {
        list: [
          { title: 'Raster (maximaal 3)', value: 'grid' },
          { title: 'Rollende band (onbeperkt, vanaf 4 getuigenissen)', value: 'band' },
        ],
        layout: 'radio',
      },
      initialValue: 'grid',
    }),
    defineField({
      name: 'testimonials',
      title: 'Getuigenissen op deze pagina',
      description: 'Getoond boven "Wat kan het je brengen?".',
      type: 'array',
      of: [testimonialReference()],
      validation: (rule) =>
        rule.custom((value, context) => {
          const layout = (context.document as { testimonialsLayout?: string } | undefined)?.testimonialsLayout
          if (layout !== 'band' && Array.isArray(value) && value.length > 3) {
            return 'Kies maximaal 3 getuigenissen, of zet de weergave op "Rollende band".'
          }
          return true
        }),
    }),
    defineField({ name: 'facilitatorsIntro', title: 'Intro begeleiders', type: 'localeText' }),
    defineField({
      name: 'featuredFacilitators',
      title: 'Uitgelichte begeleiders',
      description:
        'Maximaal 6, met foto en korte tekst. Leeg = alle begeleiders worden getoond (alfabetisch).',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'person' }],
          options: { filter: '"facilitator" in roles' },
        }),
      ],
      validation: (r) => r.max(6),
    }),
    defineField({
      name: 'facilitatorVideos',
      title: "Video's van begeleiders",
      description: "Maximaal 2, bv. begeleiders die uitleggen wat Insight is. Langere video's zet je best op YouTube.",
      type: 'array',
      of: [arr('videoClip')],
      validation: (r) => r.max(2),
    }),
    defineField({
      name: 'support',
      title: 'Ondersteuning',
      type: 'object',
      fields: [
        defineField({ name: 'heading', title: 'Kop', type: 'localeString' }),
        defineField({ name: 'body', title: 'Tekst', type: 'localeText' }),
      ],
    }),
    defineField({
      name: 'closing',
      title: 'Afsluiter',
      type: 'object',
      fields: [defineField({ name: 'heading', title: 'Kop', type: 'localeString' })],
    }),
    defineField({ name: 'videoClip', title: 'Videofragment', type: 'videoClip' }),
    defineField({
      name: 'gallery',
      title: 'Fotogalerij',
      description: "Liggende foto's, ideaal 2000 × 1500 px (4:3). Ze worden bijgesneden tot 4:3; hou het onderwerp in het midden.",
      type: 'array',
      of: [arr('imageWithAlt')],
    }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Over Insight' }) },
})

export const teensPage = defineType({
  name: 'teensPage',
  title: 'Tieners',
  type: 'document',
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Badge boven de titel',
          description: 'Klein label boven de hero-titel, bv. "Tiener Insight · 14–19".',
          type: 'localeString',
        }),
        defineField({ name: 'title', title: 'Titel', type: 'localeString' }),
        defineField({ name: 'lead', title: 'Intro', type: 'localeText' }),
        defineField({ name: 'points', title: 'Punten', type: 'array', of: [arr('localeString')] }),
      ],
    }),
    defineField({
      name: 'media',
      title: 'Media',
      type: 'object',
      fields: [
        defineField({
          name: 'image',
          title: 'Afbeelding',
          description:
            'Grote achtergrondfoto bovenaan de tienerpagina. Liggend, ideaal 2400 × 1350 px (16:9), met het onderwerp in de bovenste helft. Stel het focuspunt in op het belangrijkste deel.',
          type: 'imageWithAlt',
        }),
        defineField({ name: 'videoClip', title: 'Videofragment', type: 'videoClip' }),
      ],
    }),
    defineField({
      name: 'gallery',
      title: 'Fotogalerij',
      description: "Liggende foto's, ideaal 2000 × 1500 px (4:3). Ze worden bijgesneden tot 4:3; hou het onderwerp in het midden.",
      type: 'array',
      of: [arr('imageWithAlt')],
    }),
    defineField({
      name: 'videoTestimonialsHeading',
      title: 'Kop videogetuigenissen',
      description: 'Leeg = "Wat tieners en ouders vertellen".',
      type: 'localeString',
    }),
    defineField({
      name: 'videoTestimonials',
      title: 'Videogetuigenissen',
      description:
        'Maximaal 3, getoond onder de seminaries en boven "Voor ouders". Je kunt enkel getuigenissen van tieners of ouders kiezen met een video en bevestigde toestemming.',
      type: 'array',
      of: [testimonialReference({ withVideo: true, audiences: ['teens', 'parents'] })],
      validation: (r) => r.max(3),
    }),
    defineField({
      name: 'parents',
      title: 'Voor ouders',
      type: 'object',
      fields: [
        defineField({ name: 'heading', title: 'Kop', type: 'localeString' }),
        defineField({ name: 'lead', title: 'Intro', type: 'localeText' }),
        defineField({ name: 'blocks', title: 'Blokken', type: 'array', of: [arr('titledText')] }),
      ],
    }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Tieners' }) },
})

/** Heading, text, photos and testimonials per community. */
const communityBlock = (
  name: string,
  title: string,
  max: number,
  options: { description?: string; extraFields?: ReturnType<typeof defineField>[] } = {},
) =>
  defineField({
    name,
    title,
    description: options.description,
    type: 'object',
    fields: [
      defineField({ name: 'heading', title: 'Kop', type: 'localeString' }),
      defineField({ name: 'body', title: 'Tekst', type: 'localeText' }),
      ...(options.extraFields ?? []),
      defineField({
        name: 'photos',
        title: "Foto's",
        description: `Maximaal ${max}.`,
        type: 'array',
        of: [arr('imageWithAlt')],
        validation: (r) => r.max(max),
      }),
      defineField({
        name: 'testimonials',
        title: 'Getuigenissen',
        description: `Maximaal ${max}.`,
        type: 'array',
        of: [testimonialReference()],
        validation: (r) => r.max(max),
      }),
    ],
  })

export const communityPage = defineType({
  name: 'communityPage',
  title: 'Community',
  type: 'document',
  fields: [
    defineField({ name: 'hero', title: 'Hero', type: 'heroBasic' }),
    defineField({
      name: 'image',
      title: 'Afbeelding',
      description: 'Optioneel. Wordt naast de titel bovenaan de pagina getoond.',
      type: 'imageWithAlt',
    }),
    communityBlock('belgium', 'België', 5, {
      description: 'De sociale kanalen onder dit blok beheer je in Instellingen → Links → "Sociale kanalen".',
    }),
    defineField({
      name: 'volunteers',
      title: 'Vrijwilligers',
      description:
        'Blok onder België dat mensen uitnodigt om mee te werken. De knop opent het contactformulier met onderwerp "Meewerken als vrijwilliger". Lege velden tonen de standaardtekst.',
      type: 'object',
      fields: [
        defineField({ name: 'heading', title: 'Kop', type: 'localeString' }),
        defineField({ name: 'body', title: 'Tekst', type: 'localeText' }),
        defineField({
          name: 'roles',
          title: 'Manieren om te helpen',
          description: 'Korte blokken, bijvoorbeeld "Tijdens een seminar" of "Achter de schermen". Ideaal 2 tot 4.',
          type: 'array',
          of: [arr('titledText')],
          validation: (r) => r.max(6),
        }),
        defineField({ name: 'ctaLabel', title: 'Knoptekst', type: 'localeString' }),
      ],
    }),
    communityBlock('international', 'Wereldwijd', 3, {
      description: 'De link van de internationale kalender beheer je in Instellingen → Links.',
      extraFields: [
        defineField({ name: 'calendarCta', title: 'Knop internationale kalender', type: 'localeString' }),
      ],
    }),
    defineField({
      name: 'internationalLinks',
      title: 'Internationale links',
      description:
        'Links naar Insight in andere landen. Gegroepeerd per continent op deze pagina; de uitgelichte links verschijnen ook in de footer en op de Seminars-pagina.',
      type: 'array',
      of: [arr('internationalLink')],
    }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Community' }) },
})

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact',
  type: 'document',
  fields: [
    defineField({ name: 'hero', title: 'Hero', type: 'heroBasic' }),
    defineField({
      name: 'sections',
      title: 'Secties',
      type: 'object',
      fields: [
        defineField({ name: 'direct', title: 'Direct contact', type: 'localeString' }),
        defineField({
          name: 'venue',
          title: 'Locatie',
          type: 'localeString',
          hidden: true,
          description: 'Verwijderd uit de Contact-pagina (tester feedback); data blijft bewaard.',
        }),
        defineField({ name: 'follow', title: 'Volg ons', type: 'localeString' }),
      ],
    }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Contact' }) },
})

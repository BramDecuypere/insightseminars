import type {
  AboutPage,
  CommunityPage,
  ContactPage,
  Facilitator,
  Faq,
  HomePage,
  InsightEvent,
  InternationalEvent,
  LegalPage,
  Program,
  SiteSettings,
  TeamMember,
  TeensPage,
  Testimonial,
  Venue,
} from './types'
import { LEGAL_DRAFT_DATE, LEGAL_DRAFT_VERSION, legalDrafts } from './legal-drafts'

/**
 * Seed content (brief §13), Flemish Dutch with English translations for the
 * key display fields (§13.11). Values marked [TE BEVESTIGEN] are left empty,
 * never shown as literal text (§13). No invented testimonials, no stock imagery.
 */

export const settings: SiteSettings = {
  orgName: 'Insight Seminars België',
  // legalName/legalForm/registeredOffice/enterpriseNumber/rprCourt: [TE BEVESTIGEN]
  email: 'info@insightseminars.be',
  iban: 'BE94 7785 9380 0814',
  accountHolder: 'Insight Seminars Belgium',
  allowBankTransfer: true,
  transferDueDays: 7,
  consentText: {
    nl: 'Ik geef als ouder of wettelijke voogd toestemming dat mijn kind deelneemt aan het hierboven vermelde seminar van Insight Seminars België. Ik heb de algemene voorwaarden en het beleid rond veiligheid en gedragscode gelezen.',
    en: 'As a parent or legal guardian, I give consent for my child to take part in the seminar of Insight Seminars België mentioned above. I have read the terms and conditions and the safeguarding and code of conduct policy.',
    fr: 'En tant que parent ou tuteur légal, je donne mon accord pour que mon enfant participe au séminaire d’Insight Seminars België mentionné ci-dessus. J’ai lu les conditions générales ainsi que la politique de sécurité et le code de conduite.',
  },
  consentVersion: '2026-09',
  socials: [
    { platform: 'Facebook', url: 'https://www.facebook.com/Insightseminarsbelgium' },
    { platform: 'Instagram', url: 'https://www.instagram.com/insightseminarsbelgium' },
  ],
  internationalLinks: [
    { label: 'Insight Seminars (internationaal)', url: 'https://insightseminars.org' },
    { label: 'Insight UK' },
    { label: 'Insight Bulgarije' },
    { label: 'Insight Cyprus' },
    { label: 'Insight Boston', url: 'https://insightboston.org' },
  ],
  internationalCalendarUrl: 'https://insightseminars.org',
  linksPage: [
    { label: { nl: 'Gratis infosessie', en: 'Free info session', fr: 'Séance d’info gratuite' }, url: '/agenda?type=infoSessions', highlight: true },
    { label: { nl: 'Volgende Insight I', en: 'Next Insight I', fr: 'Prochain Insight I' }, url: '/agenda?type=seminars', highlight: true },
    { label: { nl: 'Instagram', en: 'Instagram', fr: 'Instagram' }, url: 'https://www.instagram.com/insightseminarsbelgium' },
    { label: { nl: 'Facebook', en: 'Facebook', fr: 'Facebook' }, url: 'https://www.facebook.com/Insightseminarsbelgium' },
    { label: { nl: 'Nieuwsbrief', en: 'Newsletter', fr: 'Newsletter' }, url: '/#nieuwsbrief' },
    { label: { nl: 'Contact', en: 'Contact', fr: 'Contact' }, url: '/contact' },
  ],
}

export const venues: Venue[] = [
  {
    _id: 'venue-werkhuys',
    name: "'t Werkhuys",
    street: 'Zegelstraat 13',
    postalCode: '2140',
    city: 'Antwerpen',
    country: 'België',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=%27t+Werkhuys+Zegelstraat+13+2140+Antwerpen',
  },
  {
    _id: 'venue-stayokay-arnhem',
    name: 'Stayokay Arnhem',
    city: 'Arnhem',
    country: 'Nederland',
    // address: [TE BEVESTIGEN]
  },
]

export const facilitators: Facilitator[] = [
  { _id: 'fac-ruth', name: 'Ruth Rochelle', slug: 'ruth-rochelle', role: { nl: 'Facilitator', en: 'Facilitator', fr: 'Animatrice' } },
  { _id: 'fac-mike', name: 'Mike Connor', slug: 'mike-connor', role: { nl: 'Facilitator', en: 'Facilitator', fr: 'Animateur' } },
  { _id: 'fac-david', name: 'David Raynr', slug: 'david-raynr', role: { nl: 'Facilitator', en: 'Facilitator', fr: 'Animateur' } },
]

export const team: TeamMember[] = [
  {
    _id: 'team-isabel',
    name: 'Isabel Leybaert',
    order: 1,
    role: { nl: 'Actrice, dramadocent en theatercoach', en: 'Actress, drama teacher and theatre coach', fr: 'Actrice, professeure d’art dramatique et coach de théâtre' },
    photo: {
      src: '/images/team/isabel-leybaert.jpg',
      alt: { nl: 'Portret van Isabel Leybaert', en: 'Portrait of Isabel Leybaert', fr: 'Portrait d’Isabel Leybaert' },
    },
    bio: {
      nl: ['In mijn professionele leven hou ik me bezig als actrice, dramadocent en theatercoach. Tot op de dag van vandaag word ik warm en vrolijk bij de herinnering aan mijn allereerste Insight in 1994. Ik ben ervan overtuigd dat de talrijke inzichten die Insight mij bood in mijn eigen patronen, mijn valkuilen, maar ook in mijn persoonlijke waardes en kwaliteiten, mijn leven ontzettend veel rijker en bewuster heeft gemaakt. Zulke leerrijke en hartverwarmende ervaring wil ik iedereen toewensen. Het is dan ook daarom dat ik niet heb getwijfeld om als vrijwilliger mee te werken aan een herstart voor vzw Insight in België.'],
      en: ['In my professional life I work as an actress, drama teacher and theatre coach. To this day I feel warm and happy remembering my very first Insight in 1994. I am convinced that the many insights Insight gave me into my own patterns and pitfalls, but also into my personal values and qualities, have made my life so much richer and more conscious. I wish everyone such an enriching, heartwarming experience. That is why I didn’t hesitate to volunteer for the relaunch of vzw Insight in Belgium.'],
      fr: ['Dans ma vie professionnelle, je suis actrice, professeure d’art dramatique et coach de théâtre. Aujourd’hui encore, le souvenir de mon tout premier Insight, en 1994, me remplit de chaleur et de joie. Je suis convaincue que les nombreuses prises de conscience qu’Insight m’a apportées sur mes propres schémas, mes pièges, mais aussi sur mes valeurs et mes qualités, ont rendu ma vie infiniment plus riche et plus consciente. Je souhaite à tout le monde de vivre une expérience aussi riche et aussi chaleureuse. C’est pourquoi je n’ai pas hésité à m’engager comme bénévole dans la relance de l’asbl Insight en Belgique.'],
    },
  },
  {
    _id: 'team-lulu',
    name: 'Lulu Aertgeerts',
    order: 2,
    role: {
      nl: 'Dramaturge en opleidingshoofd Musical, Koninklijk Conservatorium Brussel',
      en: 'Dramaturge and head of the Musical Theatre department, Royal Conservatory Brussels',
      fr: 'Dramaturge et responsable de la section Comédie musicale, Conservatoire royal de Bruxelles',
    },
    photo: {
      src: '/images/team/lulu-aertgeerts.jpg',
      alt: { nl: 'Portret van Lulu Aertgeerts', en: 'Portrait of Lulu Aertgeerts', fr: 'Portrait de Lulu Aertgeerts' },
    },
    bio: {
      nl: ['Ik ben opgeleid als dramaturg (KUL 1986), maar was naast mijn tv-werk als actrice (o.a. Wittekerke, Familie, coach voor Idool en X-factor) voornamelijk werkzaam in de musicalsector (Koninklijk Ballet van Vlaanderen, Stage Entertainment, Music Hall, …). Sinds 2013 ben ik opleidingshoofd van de Musicalafdeling van het Koninklijk Conservatorium Brussel, en pik ik sporadisch nog een rolletje mee, omdat het leven op, voor, achter en naast het podium een waar feest is. Ik ben een Insight 1, 2 en 3 – grad en assisteerde bij meerdere seminaries. Insight heeft me geleerd om thuis te komen bij mezelf. De inzichten die ik tijdens de seminaries verworven heb, helpen me nog dagelijks om prioriteiten te stellen, in het ‘nu’ te leven, en met focus en daadkracht te werken aan het realiseren van mijn dromen. Ook genieten en niks doen is dik oké.'],
      en: ['I trained as a dramaturge (KU Leuven, 1986), but alongside TV work as an actress (including Wittekerke, Familie, coaching Idool and X Factor) I mainly worked in musical theatre (Royal Ballet of Flanders, Stage Entertainment, Music Hall, …). Since 2013 I’ve headed the Musical Theatre department at the Royal Conservatory of Brussels, and I still take the odd role, because life on, in front of, behind and beside the stage is a true celebration. I’m an Insight 1, 2 and 3 graduate and have assisted at several seminars. Insight taught me to come home to myself. What I learned there still helps me daily to set priorities, live in the ‘now’, and work with focus and drive toward my dreams. Enjoying life and doing nothing is perfectly fine too.'],
      fr: ['J’ai une formation de dramaturge (KU Leuven, 1986), mais à côté de mon travail d’actrice à la télévision (notamment Wittekerke, Familie, coach pour Idool et X Factor), j’ai surtout travaillé dans le secteur de la comédie musicale (Ballet royal de Flandre, Stage Entertainment, Music Hall…). Depuis 2013, je dirige la section Comédie musicale du Conservatoire royal de Bruxelles, et j’accepte encore de temps en temps un petit rôle, parce que la vie sur, devant, derrière et à côté de la scène est une vraie fête. J’ai suivi Insight 1, 2 et 3, et j’ai fait partie de l’équipe d’assistance de plusieurs séminaires. Insight m’a appris à revenir à moi-même. Ce que j’ai découvert pendant les séminaires m’aide encore chaque jour à fixer mes priorités, à vivre dans le « maintenant » et à réaliser mes rêves avec concentration et détermination. Profiter de la vie et ne rien faire, c’est tout à fait permis aussi.'],
    },
  },
  {
    _id: 'team-jerko',
    name: 'Jerko Božiković',
    order: 3,
    role: { nl: 'Voormalig professioneel danser, trainer, coach en keynote speaker', en: 'Former professional dancer, trainer, coach and keynote speaker', fr: 'Ancien danseur professionnel, formateur, coach et conférencier' },
    photo: {
      src: '/images/team/jerko-bozikovic.jpg',
      alt: { nl: 'Portret van Jerko Božiković', en: 'Portrait of Jerko Božiković', fr: 'Portrait de Jerko Božiković' },
    },
    bio: {
      nl: ['Ik heb 2 grote carrières/dromen mogen hebben, eerst 16 jaar als professioneel danser in vele musicals, tv-shows en revues in binnen- en buitenland. Sinds 2001 werk ik als trainer – coach – keynote speaker in de bedrijfswereld, waar ik elke dag mensen mag inspireren, uitdagen, bewust maken en laten groeien, en dit op 4 continenten. Insight heeft daar een grote rol in gespeeld om deze beide dromen toe te laten, uit te bouwen en van te genieten. Ik heb Insight 1, 2, 3, 4, Gift of the Heart en Leadership gedaan. Tussen 1995 en 2000 was ik ook city director voor Insight Benelux en organiseerde ik samen met een team jaarlijks verschillende Insight seminars. Het is met heel veel dankbaarheid en passie dat ik mee Insight in België op de kaart help zetten, om hier mensen terug naar hun hart, hun dromen en hun passie te helpen evolueren.'],
      en: ['I’ve been lucky enough to have 2 big careers/dreams: first 16 years as a professional dancer in many musicals, TV shows and revues at home and abroad. Since 2001 I’ve worked as a trainer – coach – keynote speaker in the corporate world, where every day, on 4 continents, I get to inspire, challenge and grow people. Insight played a big role in allowing, building and enjoying both of those dreams. I’ve done Insight 1, 2, 3, 4, Gift of the Heart and Leadership. Between 1995 and 2000 I was also city director for Insight Benelux, organising several Insight seminars a year together with a team. It’s with great gratitude and passion that I help put Insight Belgium back on the map, helping people here evolve back toward their heart, their dreams and their passion.'],
      fr: ['J’ai eu la chance de vivre deux grandes carrières, deux grands rêves : d’abord 16 ans comme danseur professionnel dans de nombreuses comédies musicales, émissions de télévision et revues, en Belgique et à l’étranger. Depuis 2001, je travaille comme formateur – coach – conférencier dans le monde de l’entreprise, où chaque jour, sur 4 continents, j’ai le privilège d’inspirer les gens, de les mettre au défi, de les éveiller et de les faire grandir. Insight a joué un grand rôle pour me permettre de vivre ces deux rêves, de les développer et d’en profiter. J’ai suivi Insight 1, 2, 3, 4, Gift of the Heart et Leadership. Entre 1995 et 2000, j’ai aussi été city director pour Insight Benelux et j’organisais chaque année, avec une équipe, plusieurs séminaires Insight. C’est avec beaucoup de gratitude et de passion que j’aide à faire revivre Insight en Belgique, pour aider les gens d’ici à revenir à leur cœur, à leurs rêves et à leur passion.'],
    },
  },
]

const adultGallery = [
  {
    src: '/images/gallery/program-1.png',
    alt: { nl: 'Deelnemers die samen oefenen in de seminarruimte', en: 'Participants practising together in the seminar room', fr: 'Participants qui s’exercent ensemble dans la salle de séminaire' },
    caption: { nl: 'Oefenen in de grote groep', en: 'Practising in the large group', fr: 'S’exercer en grand groupe' },
  },
  {
    src: '/images/gallery/program-2.png',
    alt: { nl: 'Twee deelnemers in een persoonlijk gesprek', en: 'Two participants in a personal conversation', fr: 'Deux participants en conversation personnelle' },
    caption: { nl: 'Ruimte voor een gesprek onder vier ogen', en: 'Room for a one-to-one conversation', fr: 'De la place pour un échange en tête-à-tête' },
  },
]

const teenGallery = [
  {
    src: '/images/gallery/teens-1.png',
    alt: { nl: 'Jongeren in een kleine groep tijdens een oefening', en: 'Teenagers in a small group during an exercise', fr: 'Jeunes en petit groupe pendant un exercice' },
    caption: { nl: 'Samen oefenen in een kleine groep', en: 'Practising together in a small group', fr: 'S’exercer ensemble en petit groupe' },
  },
  {
    src: '/images/gallery/teens-2.png',
    alt: { nl: 'Jongeren die lachen tijdens een pauze buiten', en: 'Teenagers laughing during an outdoor break', fr: 'Jeunes qui rient pendant une pause à l’extérieur' },
    caption: { nl: 'Nieuwe vrienden, ook tijdens de pauzes', en: 'New friends, during breaks too', fr: 'De nouvelles amitiés, même pendant les pauses' },
  },
]

export const programs: Program[] = [
  {
    _id: 'program-insight-1',
    slug: 'insight-1',
    track: 'adults',
    order: 1,
    numeral: 'I',
    accent: 'accent1',
    title: { nl: 'Insight I', en: 'Insight I', fr: 'Insight I' },
    subtitle: { nl: 'Ontdek wat je echt wil', en: 'Awakening the Power of Your Heart', fr: 'Découvre ce que tu veux vraiment' },
    officialName: 'Awakening the Power of Your Heart',
    durationLabel: { nl: '3 dagen', en: '3 days', fr: '3 jours' },
    hoursLabel: { nl: 'Doorgaans van 9 tot 22 uur', en: 'Usually from 9am to 10pm', fr: 'Généralement de 9 h à 22 h' },
    groupSize: { nl: '', en: '' }, // "Meestal 20 tot 40 deelnemers" [TE BEVESTIGEN]
    lead: {
      nl: 'Een interactief seminar van drie dagen waarin je ontdekt wat je écht wil, en wat je nodig hebt om het ook te leven.',
      en: 'An interactive three-day seminar in which you discover what you really want, and what you need to live it.',
      fr: 'Un séminaire interactif de trois jours pour découvrir ce que tu veux vraiment, et ce dont tu as besoin pour le vivre.',
    },
    pathText: {
      nl: 'Drie dagen om helder te krijgen wat je wil en jezelf meer te vertrouwen.',
      en: 'Three days to get clear on what you want and to trust yourself more.',
      fr: 'Trois jours pour y voir clair dans ce que tu veux et te faire davantage confiance.',
    },
    outcomes: [
      { nl: 'Helder krijgen wat je wil, en hoe je intenties je daarbij helpen', en: 'Getting clear on what you want, and how your intentions help you', fr: 'Y voir clair dans ce que tu veux, et voir comment tes intentions t’y aident' },
      { nl: 'Jezelf meer vertrouwen, waarderen en steunen', en: 'Trusting, valuing and supporting yourself more', fr: 'Te faire davantage confiance, t’apprécier et te soutenir' },
      { nl: 'Feedback geven en ontvangen zonder in de verdediging te gaan', en: 'Giving and receiving feedback without getting defensive', fr: 'Donner et recevoir du feedback sans te mettre sur la défensive' },
      { nl: 'Vergeving gebruiken om oude pijn los te laten', en: 'Using forgiveness to let go of old pain', fr: 'Te servir du pardon pour te libérer d’anciennes blessures' },
      { nl: 'Keuzes maken die kloppen met wat je diep vanbinnen weet', en: 'Making choices that match what you know deep down', fr: 'Faire des choix en accord avec ce que tu sais au plus profond de toi' },
    ],
    howItWorks: {
      nl: [
        'Je werkt in de grote groep, in kleine groepjes en met een partner. De facilitator geeft korte inleidingen, daarna ga je zelf aan de slag.',
        'Een team van ervaren vrijwilligers zorgt ervoor dat alles vlot en veilig verloopt.',
      ], en: ['You work in the large group, in small groups and with a partner. The facilitator gives short introductions, then you get to work yourself.', 'A team of experienced volunteers makes sure everything runs smoothly and safely.'],
      fr: [
        'Tu travailles en grand groupe, en petits groupes et avec un partenaire. L’animateur ou l’animatrice fait de courtes introductions, puis c’est à toi de jouer.',
        'Une équipe de bénévoles expérimentés veille à ce que tout se passe bien, en toute sécurité.',
      ],
    },
    forWhom: {
      nl: ['Voor iedereen vanaf 18 jaar. Je hebt geen voorkennis nodig. Ben je jonger? Bekijk dan Tiener Insight.'], en: ['For everyone aged 18 and over. No prior knowledge needed. Younger? Then take a look at Teen Insight.'],
      fr: ['Pour tout le monde à partir de 18 ans. Pas besoin de connaissances préalables. Tu es plus jeune ? Découvre alors Teen Insight.'],
    },
    expectations: [
      { title: { nl: 'Intensief', en: 'Intensive', fr: 'Intensif' }, text: { nl: 'Drie lange dagen, met voldoende pauzes.', en: 'Three long days, with plenty of breaks.', fr: 'Trois longues journées, avec suffisamment de pauses.' } },
      { title: { nl: 'In groep en met een partner', en: 'In a group and with a partner', fr: 'En groupe et avec un partenaire' }, text: { nl: 'Je werkt afwisselend in de grote groep, in kleine groepjes en met één andere deelnemer.', en: 'You work in turns in the large group, in small groups and with one other participant.', fr: 'Tu travailles tour à tour en grand groupe, en petits groupes et avec un autre participant.' } },
      { title: { nl: 'Begeleid', en: 'Guided', fr: 'Accompagné' }, text: { nl: 'Een ervaren facilitator en een team van vrijwilligers zorgen voor een veilige sfeer.', en: 'An experienced facilitator and a team of volunteers create a safe atmosphere.', fr: 'Un animateur ou une animatrice d’expérience et une équipe de bénévoles créent un climat de confiance et de sécurité.' } },
      { title: { nl: 'Geen voorkennis nodig', en: 'No prior experience needed', fr: 'Pas de prérequis' }, text: { nl: 'Je komt zoals je bent.', en: 'You come as you are.', fr: 'Tu viens comme tu es.' } },
    ],
    heroImage: {
      src: '/images/seminar-room.png',
      alt: { nl: 'Deelnemers in gesprek tijdens Insight I', en: 'Participants in conversation during Insight I', fr: 'Participants en conversation pendant Insight I' },
    },
    gallery: adultGallery,
    seo: {
      title: { nl: 'Insight I — training voor persoonlijke groei in Antwerpen', en: 'Insight I — personal growth training in Antwerp', fr: 'Insight I — formation en développement personnel à Anvers' },
      description: { nl: 'Een interactief seminar van drie dagen om te ontdekken wat je echt wil.', en: 'An interactive three-day seminar to discover what you really want.', fr: 'Un séminaire interactif de trois jours pour découvrir ce que tu veux vraiment.' },
    },
  },
  {
    _id: 'program-insight-2',
    slug: 'insight-2',
    track: 'adults',
    order: 2,
    numeral: 'II',
    accent: 'accent2',
    title: { nl: 'Insight II', en: 'Insight II', fr: 'Insight II' },
    subtitle: { nl: 'Laat los wat je tegenhoudt', en: 'Committing to the Power of Your Heart', fr: 'Lâche ce qui te retient' },
    officialName: 'Committing to the Power of Your Heart',
    durationLabel: { nl: '5 dagen', en: '5 days', fr: '5 jours' },
    hoursLabel: { nl: 'Doorgaans van 9 tot 22 uur', en: 'Usually from 9am to 10pm', fr: 'Généralement de 9 h à 22 h' },
    groupSize: { nl: '', en: '' },
    prerequisites: ['insight-1'],
    lead: {
      nl: 'Vijf dagen om dieper te gaan. Je kijkt naar wat je nog tegenhoudt en kiest voluit voor wie je bent.',
      en: 'Five days to go deeper. You look at what still holds you back and fully choose who you are.',
      fr: 'Cinq jours pour aller plus en profondeur. Tu regardes ce qui te retient encore et tu choisis pleinement qui tu es.',
    },
    pathText: {
      nl: 'Vijf dagen om los te laten wat je tegenhoudt en voluit te kiezen voor wie je bent.',
      en: 'Five days to let go of what holds you back and fully choose who you are.',
      fr: 'Cinq jours pour lâcher ce qui te retient et choisir pleinement qui tu es.',
    },
    outcomes: [
      { nl: 'Zien wat je beperkt, en het loslaten', en: 'Seeing what limits you, and letting it go', fr: 'Voir ce qui te limite, et le lâcher' },
      { nl: 'Eerlijker en liefdevoller communiceren', en: 'Communicating more honestly and lovingly', fr: 'Communiquer avec plus d’honnêteté et d’amour' },
      { nl: 'Buiten je comfortzone stappen, op jouw manier', en: 'Stepping outside your comfort zone, your way', fr: 'Sortir de ta zone de confort, à ta manière' },
      { nl: 'Je intuïtie en je innerlijk weten vertrouwen', en: 'Trusting your intuition and inner knowing', fr: 'Faire confiance à ton intuition et à ta sagesse intérieure' },
      { nl: 'Je talenten en gaven ten volle opnemen', en: 'Fully taking up your talents and gifts', fr: 'Assumer pleinement tes talents et tes dons' },
    ],
    howItWorks: {
      nl: [
        'Insight II bouwt verder op wat je in Insight I ontdekte. In vijf dagen is er ruimte om dieper te gaan en nieuw gedrag echt te oefenen.',
        'Je krijgt praktische tools mee die je ook na het seminar blijft gebruiken.',
      ], en: ['Insight II builds on what you discovered in Insight I. Over five days there is room to go deeper and really practise new behaviour.', 'You take home practical tools that you keep using after the seminar.'],
      fr: [
        'Insight II s’appuie sur ce que tu as découvert pendant Insight I. En cinq jours, tu as le temps d’aller plus en profondeur et de t’exercer vraiment à de nouveaux comportements.',
        'Tu repars avec des outils pratiques que tu continueras à utiliser après le séminaire.',
      ],
    },
    forWhom: { nl: ['Voor wie Insight I volgde, in België of elders.'], en: ['For those who took Insight I, in Belgium or elsewhere.'], fr: ['Pour celles et ceux qui ont suivi Insight I, en Belgique ou ailleurs.'] },
    gallery: adultGallery,
    seo: {
      title: { nl: 'Insight II — persoonlijke ontwikkeling training in Antwerpen', en: 'Insight II — personal development training in Antwerp', fr: 'Insight II — formation en développement personnel à Anvers' },
      description: { nl: 'Vijf dagen om los te laten wat je tegenhoudt en voluit te kiezen voor wie je bent.', en: 'Five days to let go of what holds you back and fully choose who you are.', fr: 'Cinq jours pour lâcher ce qui te retient et choisir pleinement qui tu es.' },
    },
  },
  {
    _id: 'program-insight-3',
    slug: 'insight-3',
    track: 'adults',
    order: 3,
    numeral: 'III',
    accent: 'accent3',
    title: { nl: 'Insight III', en: 'Insight III', fr: 'Insight III' },
    subtitle: { nl: 'Vind rust in jezelf, ook als het druk is', en: 'Living Peacefully in the Power of Your Heart', fr: 'Trouve la paix en toi, même quand tout s’accélère' },
    officialName: 'Living Peacefully in the Power of Your Heart',
    // durationLabel, groupSize, locatie: [TE BEVESTIGEN]
    prerequisites: ['insight-2'],
    lead: {
      nl: 'Een seminar in retraitevorm dat voortbouwt op Insight I en II. Je leert telkens terug te keren naar je eigen centrum, ook als het leven druk wordt.',
      en: 'A retreat-style seminar that builds on Insight I and II. You learn to keep returning to your own centre, even when life gets busy.',
      fr: 'Un séminaire sous forme de retraite qui s’appuie sur Insight I et II. Tu apprends à revenir chaque fois à ton propre centre, même quand la vie s’emballe.',
    },
    pathText: {
      nl: 'Een retraite om te verankeren wat je in Insight I en II ontdekte.',
      en: 'A retreat to anchor what you discovered in Insight I and II.',
      fr: 'Une retraite pour ancrer ce que tu as découvert dans Insight I et II.',
    },
    outcomes: [
      { nl: 'Verankeren wat je in Insight I en II ontdekte', en: 'Anchoring what you discovered in Insight I and II', fr: 'Ancrer ce que tu as découvert dans Insight I et II' },
      { nl: 'Stilte en reflectie een vaste plek geven', en: 'Giving silence and reflection a lasting place', fr: 'Donner au silence et à la réflexion une place durable' },
      { nl: 'In je kracht blijven, ook onder druk', en: 'Staying in your strength, even under pressure', fr: 'Garder ta force intérieure, même sous pression' },
      { nl: 'Met meer mildheid naar jezelf en anderen kijken', en: 'Looking at yourself and others with more gentleness', fr: 'Poser un regard plus doux sur toi-même et sur les autres' },
    ],
    howItWorks: {
      nl: ['Insight III vindt plaats in een rustige omgeving, weg van de dagelijkse drukte. Oefeningen, stilte en ontmoeting wisselen elkaar af.'], en: ['Insight III takes place in a quiet setting, away from the daily rush. Exercises, silence and connection alternate.'],
      fr: ['Insight III se déroule dans un cadre calme, loin de l’agitation quotidienne. Exercices, moments de silence et rencontres y alternent.'],
    },
    forWhom: { nl: ['Voor wie Insight II volgde.'], en: ['For those who took Insight II.'], fr: ['Pour celles et ceux qui ont suivi Insight II.'] },
    nextDateNote: { nl: 'Nieuwe data volgen binnenkort.', en: 'New dates will follow soon.', fr: 'De nouvelles dates suivront bientôt.' },
    gallery: adultGallery,
    seo: {
      title: { nl: 'Insight III — retraite voor persoonlijke groei', en: 'Insight III — retreat for personal growth', fr: 'Insight III — retraite de développement personnel' },
      description: { nl: 'Een seminar in retraitevorm dat voortbouwt op Insight I en II.', en: 'A retreat-style seminar that builds on Insight I and II.', fr: 'Un séminaire sous forme de retraite qui s’appuie sur Insight I et II.' },
    },
  },
  {
    _id: 'program-tiener-insight-1',
    slug: 'tiener-insight-1',
    track: 'teens',
    order: 1,
    numeral: 'I',
    accent: 'accent4',
    ageMin: 14,
    ageMax: 19,
    title: { nl: 'Tiener Insight I', en: 'Teen Insight I', fr: 'Teen Insight I' },
    subtitle: { nl: 'Ontdek je eigen kracht', en: 'Discover your own strength', fr: 'Découvre ta propre force' },
    // officialName: [TE BEVESTIGEN]
    durationLabel: { nl: '3,5 dagen', en: '3.5 days', fr: '3,5 jours' },
    lead: {
      nl: 'Drie en een halve dag waarin jongeren van 14 tot 19 jaar bouwen aan zelfvertrouwen, beter leren communiceren en hun talenten ontdekken, in een veilige en begeleide groep.',
      en: 'Three and a half days in which young people aged 14 to 19 build self-confidence, learn to communicate better and discover their talents, in a safe and guided group.',
      fr: 'Trois jours et demi pendant lesquels des jeunes de 14 à 19 ans renforcent leur confiance en eux, apprennent à mieux communiquer et découvrent leurs talents, dans un groupe sûr et encadré.',
    },
    outcomes: [
      { nl: 'Meer zelfvertrouwen en zelfwaardering', en: 'More self-confidence and self-worth', fr: 'Plus de confiance et d’estime de soi' },
      { nl: 'Zeggen wat je denkt en voelt, op een respectvolle manier', en: 'Saying what you think and feel, respectfully', fr: 'Dire ce que tu penses et ressens, avec respect' },
      { nl: 'Je eigen talenten en sterktes herkennen', en: 'Recognising your own talents and strengths', fr: 'Reconnaître tes propres talents et points forts' },
      { nl: 'Omgaan met druk van buitenaf', en: 'Dealing with outside pressure', fr: 'Gérer la pression extérieure' },
    ],
    howItWorks: { nl: [] },
    forWhom: { nl: ['Voor jongeren van 14 tot 19 jaar. Geen voorkennis nodig. Een ouder of voogd schrijft in en geeft toestemming.'], en: ['For young people aged 14 to 19. No prior knowledge needed. A parent or guardian registers and gives consent.'], fr: ['Pour les jeunes de 14 à 19 ans. Pas besoin de connaissances préalables. Un parent ou tuteur fait l’inscription et donne son autorisation.'] },
    gallery: teenGallery,
    seo: {
      title: { nl: 'Tiener Insight I — voor jongeren van 14 tot 19 jaar', en: 'Teen Insight I — for young people aged 14 to 19', fr: 'Teen Insight I — pour les jeunes de 14 à 19 ans' },
      description: { nl: 'Bouwen aan zelfvertrouwen en beter communiceren, in een veilige groep.', en: 'Building self-confidence and better communication, in a safe group.', fr: 'Renforcer la confiance en soi et mieux communiquer, dans un groupe sûr.' },
    },
  },
  {
    _id: 'program-tiener-insight-2',
    slug: 'tiener-insight-2',
    track: 'teens',
    order: 2,
    numeral: 'II',
    accent: 'accent4',
    ageMin: 14,
    ageMax: 19,
    title: { nl: 'Tiener Insight II', en: 'Teen Insight II', fr: 'Teen Insight II' },
    subtitle: { nl: 'Kies voor jezelf', en: 'Choose yourself', fr: 'Ose te choisir' },
    durationLabel: { nl: '5 dagen', en: '5 days', fr: '5 jours' },
    prerequisites: ['tiener-insight-1'],
    lead: {
      nl: 'Vijf dagen om los te laten wat niet werkt in je leven en te oefenen met nieuwe, betere keuzes, in een veilige en ondersteunende groep.',
      en: 'Five days to let go of what is not working in your life and practise new, better choices, in a safe and supportive group.',
      fr: 'Cinq jours pour lâcher ce qui ne fonctionne pas dans ta vie et t’exercer à faire des choix nouveaux et meilleurs, dans un groupe sûr et bienveillant.',
    },
    outcomes: [
      { nl: 'Oude gewoontes herkennen en loslaten', en: 'Recognising and letting go of old habits', fr: 'Reconnaître et lâcher les vieilles habitudes' },
      { nl: 'Bewust kiezen in plaats van meegaan', en: 'Choosing consciously instead of going along', fr: 'Choisir consciemment au lieu de suivre le mouvement' },
      { nl: 'Verantwoordelijkheid nemen voor je eigen geluk', en: 'Taking responsibility for your own happiness', fr: 'Prendre la responsabilité de ton propre bonheur' },
    ],
    howItWorks: { nl: [] },
    forWhom: { nl: ['Voor wie Tiener Insight I volgde.'], en: ['For those who took Teen Insight I.'], fr: ['Pour celles et ceux qui ont suivi Teen Insight I.'] },
    nextDateNote: { nl: 'Verwacht in de zomer van 2028.', en: 'Expected in the summer of 2028.', fr: 'Prévu pour l’été 2028.' },
    gallery: teenGallery,
    seo: {
      title: { nl: 'Tiener Insight II — kies voor jezelf', en: 'Teen Insight II — choose yourself', fr: 'Teen Insight II — ose te choisir' },
      description: { nl: 'Vijf dagen om te oefenen met nieuwe, betere keuzes.', en: 'Five days to practise new, better choices.', fr: 'Cinq jours pour t’exercer à faire des choix nouveaux et meilleurs.' },
    },
  },
  {
    _id: 'program-tiener-insight-3',
    slug: 'tiener-insight-3',
    track: 'teens',
    order: 3,
    numeral: 'III',
    accent: 'accent4',
    ageMin: 14,
    ageMax: 19,
    title: { nl: 'Tiener Insight III', en: 'Teen Insight III', fr: 'Teen Insight III' },
    subtitle: { nl: 'Thuiskomen bij jezelf', en: 'Coming home to yourself', fr: 'Revenir à toi' },
    durationLabel: { nl: '5 dagen', en: '5 days', fr: '5 jours' },
    prerequisites: ['tiener-insight-1', 'tiener-insight-2'],
    lead: {
      nl: 'Vijf dagen om even helemaal los te koppelen van de dagelijkse drukte, naar binnen te keren en te verankeren wat je in Tiener Insight I en II leerde.',
      en: 'Five days to fully unplug from daily busyness, turn inward and anchor what you learned in Teen Insight I and II.',
      fr: 'Cinq jours pour décrocher complètement de l’agitation quotidienne, te tourner vers l’intérieur et ancrer ce que tu as appris dans Teen Insight I et II.',
    },
    outcomes: [
      { nl: 'Rust vinden, weg van prikkels en verwachtingen', en: 'Finding calm, away from stimuli and expectations', fr: 'Trouver le calme, loin des stimulations et des attentes' },
      { nl: 'Contact maken met wat je echt belangrijk vindt', en: 'Connecting with what really matters to you', fr: 'Entrer en contact avec ce qui compte vraiment pour toi' },
      { nl: 'Meenemen wat je leerde naar school, thuis en je vrienden', en: 'Taking what you learned to school, home and friends', fr: 'Mettre en pratique ce que tu as appris, à l’école, à la maison et avec tes amis' },
    ],
    howItWorks: { nl: [] },
    forWhom: { nl: ['Voor wie Tiener Insight I en II volgde.'], en: ['For those who took Teen Insight I and II.'], fr: ['Pour celles et ceux qui ont suivi Teen Insight I et II.'] },
    gallery: teenGallery,
    seo: {
      title: { nl: 'Tiener Insight III — thuiskomen bij jezelf', en: 'Teen Insight III — coming home to yourself', fr: 'Teen Insight III — revenir à toi' },
      description: { nl: 'Vijf dagen om naar binnen te keren en te verankeren wat je leerde.', en: 'Five days to turn inward and anchor what you learned.', fr: 'Cinq jours pour te tourner vers l’intérieur et ancrer ce que tu as appris.' },
    },
  },
]

const scheduleNote = {
  nl: 'Doorgaans van 9 tot 22 uur, uren kunnen afwijken.',
  en: 'Usually from 9am to 10pm, hours may vary.',
  fr: 'Généralement de 9 h à 22 h, les horaires peuvent varier.',
}

export const events: InsightEvent[] = [
  {
    _id: 'event-insight-2-2026-11',
    type: 'seminar',
    programSlug: 'insight-2',
    slug: 'insight-2-2026-11-antwerpen',
    start: '2026-11-04T09:00:00+01:00',
    end: '2026-11-08T22:00:00+01:00',
    scheduleNote,
    venueId: 'venue-werkhuys',
    facilitatorIds: ['fac-ruth'],
    language: 'en-nl',
    registrationStatus: 'open',
    paymentTiming: 'immediate',
    priceOptions: [
      { kind: 'earlyBird', label: { nl: 'Vroegboekprijs', en: 'Early-bird price', fr: 'Tarif early bird' }, amount: 775, validUntil: '2026-10-04' },
      { kind: 'regular', label: { nl: 'Standaardprijs', en: 'Standard price', fr: 'Tarif standard' }, amount: 850 },
      { kind: 'audit', label: { nl: 'Herhaalprijs (audit)', en: 'Audit price (for graduates)', fr: 'Tarif audit (anciens participants)' }, amount: 695, requiresGraduate: true },
    ],
  },
  {
    _id: 'event-insight-1-2027-02',
    type: 'seminar',
    programSlug: 'insight-1',
    slug: 'insight-1-2027-02-antwerpen',
    start: '2027-02-19T09:00:00+01:00',
    end: '2027-02-21T22:00:00+01:00',
    scheduleNote,
    venueId: 'venue-werkhuys',
    facilitatorIds: ['fac-ruth'],
    language: 'en-nl',
    registrationStatus: 'open',
    paymentTiming: 'immediate',
    priceOptions: [
      { kind: 'earlyBird', label: { nl: 'Vroegboekprijs', en: 'Early-bird price', fr: 'Tarif early bird' }, amount: 475, validUntil: '2027-01-19' },
      { kind: 'regular', label: { nl: 'Standaardprijs', en: 'Standard price', fr: 'Tarif standard' }, amount: 525 },
      { kind: 'audit', label: { nl: 'Herhaalprijs (audit)', en: 'Audit price (for graduates)', fr: 'Tarif audit (anciens participants)' }, amount: 250, requiresGraduate: true },
    ],
  },
  {
    _id: 'event-insight-1-2027-05',
    type: 'seminar',
    programSlug: 'insight-1',
    slug: 'insight-1-2027-05-antwerpen',
    start: '2027-05-14T09:00:00+02:00',
    end: '2027-05-16T22:00:00+02:00',
    scheduleNote,
    venueId: 'venue-werkhuys',
    facilitatorIds: ['fac-mike'],
    language: 'en-nl',
    registrationStatus: 'open',
    paymentTiming: 'immediate',
    priceOptions: [
      { kind: 'earlyBird', label: { nl: 'Vroegboekprijs', en: 'Early-bird price', fr: 'Tarif early bird' }, amount: 475, validUntil: '2027-04-14' },
      { kind: 'regular', label: { nl: 'Standaardprijs', en: 'Standard price', fr: 'Tarif standard' }, amount: 525 },
      { kind: 'audit', label: { nl: 'Herhaalprijs (audit)', en: 'Audit price (for graduates)', fr: 'Tarif audit (anciens participants)' }, amount: 250, requiresGraduate: true },
    ],
  },
  {
    _id: 'event-tiener-insight-1-2027-05',
    type: 'teenSeminar',
    programSlug: 'tiener-insight-1',
    slug: 'tiener-insight-1-2027-05',
    start: '2027-05-06T09:00:00+02:00',
    end: '2027-05-09T22:00:00+02:00',
    language: 'nl',
    registrationStatus: 'open',
    paymentTiming: 'immediate',
    priceOptions: [
      { kind: 'option', label: { nl: 'Met overnachting', en: 'With overnight stay', fr: 'Avec nuitée' }, amount: 600 },
      { kind: 'option', label: { nl: 'Zonder overnachting', en: 'Without overnight stay', fr: 'Sans nuitée' }, amount: 400 },
    ],
  },
  {
    _id: 'event-tiener-insight-3-2027-08',
    type: 'teenSeminar',
    programSlug: 'tiener-insight-3',
    slug: 'tiener-insight-3-2027-08',
    start: '2027-08-16T09:00:00+02:00',
    end: '2027-08-20T22:00:00+02:00',
    language: 'nl',
    registrationStatus: 'open',
    paymentTiming: 'later',
    paymentDueDate: '2027-01-01',
    priceOptions: [
      { kind: 'earlyBird', label: { nl: 'Vroegboekprijs', en: 'Early-bird price', fr: 'Tarif early bird' }, amount: 900, validUntil: '2026-09-20' },
      { kind: 'regular', label: { nl: 'Standaardprijs', en: 'Standard price', fr: 'Tarif standard' }, amount: 1000 },
    ],
  },
  {
    _id: 'event-infosessie-2026-11',
    type: 'infoSession',
    title: { nl: 'Gratis infosessie', en: 'Free info session', fr: 'Séance d’info gratuite' },
    slug: 'infosessie-2026-11-online',
    start: '2026-11-12T19:30:00+01:00',
    end: '2026-11-12T20:30:00+01:00',
    online: true,
    language: 'nl',
    registrationStatus: 'open',
    paymentTiming: 'immediate',
    priceOptions: [],
  },
  {
    _id: 'event-workshop-grenzen-2026-12',
    type: 'workshop',
    title: { nl: 'Workshop: Grenzen stellen', en: 'Workshop: Setting boundaries', fr: 'Atelier : poser ses limites' },
    slug: 'workshop-grenzen-2026-12-antwerpen',
    start: '2026-12-05T19:00:00+01:00',
    end: '2026-12-05T21:30:00+01:00',
    venueId: 'venue-werkhuys',
    language: 'nl',
    registrationStatus: 'open',
    paymentTiming: 'immediate',
    priceOptions: [
      { kind: 'regular', label: { nl: 'Deelnameprijs', en: 'Participation fee', fr: 'Tarif de participation' }, amount: 35 },
    ],
  },
  {
    _id: 'event-alumni-avond-2027-03',
    type: 'event',
    title: { nl: 'Alumni-avond', en: 'Alumni evening', fr: 'Soirée alumni' },
    slug: 'alumni-avond-2027-03',
    start: '2027-03-20T19:00:00+01:00',
    end: '2027-03-20T22:00:00+01:00',
    venueId: 'venue-werkhuys',
    language: 'nl',
    registrationStatus: 'open',
    paymentTiming: 'immediate',
    priceOptions: [],
  },
]

export const internationalEvents: InternationalEvent[] = []

/**
 * No invented testimonials (§13). Real, consented testimonials are added in
 * Sanity; until then this list stays empty and the testimonial sections on
 * Home/About hide themselves.
 */
export const testimonials: Testimonial[] = []

export const faqs: Faq[] = [
  { _id: 'faq-1', category: 'algemeen', order: 1, question: { nl: 'Wat is Insight precies?', en: 'What exactly is Insight?', fr: 'Qu’est-ce qu’Insight exactement ?' }, answer: { nl: ['Insight is een reeks ervaringsgerichte seminars rond persoonlijke groei, georganiseerd door een educatieve organisatie zonder winstoogmerk. Je leert niet alleen uit presentaties, maar vooral door te doen: oefeningen, gesprekken en reflectie.'], en: ['Insight is a series of experiential seminars on personal growth, organised by a non-profit educational organisation. You don\'t just learn from presentations, but above all by doing: exercises, conversations and reflection.'], fr: ['Insight est une série de séminaires expérientiels de développement personnel, organisés par une organisation éducative sans but lucratif. Tu n’apprends pas seulement grâce à des présentations, mais surtout en faisant : exercices, échanges et réflexion.'] } },
  { _id: 'faq-2', category: 'algemeen', order: 2, question: { nl: 'Is Insight een vorm van therapie?', en: 'Is Insight a form of therapy?', fr: 'Insight, est-ce une forme de thérapie ?' }, answer: { nl: ['Nee. Insight is een educatief programma en vervangt geen professionele hulp. Ben je in behandeling, of twijfel je of een seminar nu goed voor je is? Overleg dan eerst met je arts of therapeut, en neem gerust contact met ons op.'], en: ['No. Insight is an educational programme and does not replace professional help. Are you in treatment, or unsure whether a seminar is right for you now? Talk to your doctor or therapist first, and feel free to get in touch with us.'], fr: ['Non. Insight est un programme éducatif et ne remplace pas une aide professionnelle. Tu suis un traitement, ou tu te demandes si un séminaire te convient en ce moment ? Parles-en d’abord à ton médecin ou à ton thérapeute, et n’hésite pas à nous contacter.'] } },
  { _id: 'faq-3', category: 'algemeen', order: 3, question: { nl: 'Heeft Insight een religieuze achtergrond?', en: 'Does Insight have a religious background?', fr: 'Insight a-t-il une dimension religieuse ?' }, answer: { nl: ['Nee. Insight onderwijst geen geloof of levensbeschouwing. Je test zelf wat voor jou werkt en neemt mee wat bij je past.'], en: ['No. Insight does not teach any faith or philosophy of life. You test for yourself what works for you and take away what suits you.'], fr: ['Non. Insight n’enseigne aucune croyance ni conviction philosophique. Tu testes toi-même ce qui fonctionne pour toi et tu gardes ce qui te convient.'] } },
  { _id: 'faq-4', category: 'algemeen', order: 4, question: { nl: 'Voor wie is Insight I bedoeld?', en: 'Who is Insight I for?', fr: 'À qui s’adresse Insight I ?' }, answer: { nl: ['Voor iedereen vanaf 18 jaar die zichzelf beter wil leren kennen en bewuster wil leven. Je hebt geen voorkennis nodig. Voor jongeren van 14 tot 19 jaar is er Tiener Insight.'], en: ['For everyone aged 18 and over who wants to get to know themselves better and live more consciously. No prior knowledge needed. For young people aged 14 to 19 there is Teen Insight.'], fr: ['À toute personne à partir de 18 ans qui veut mieux se connaître et vivre plus consciemment. Aucune connaissance préalable n’est nécessaire. Pour les jeunes de 14 à 19 ans, il y a Teen Insight.'] } },
  { _id: 'faq-5', category: 'algemeen', order: 5, question: { nl: 'Wat betekent "the Power of Your Heart"?', en: 'What does "the Power of Your Heart" mean?', fr: 'Que signifie « the Power of Your Heart » ?' }, answer: { nl: ['Zo heten de seminars internationaal. Met "je hart" bedoelen we niet iets zweverigs, maar het deel van jezelf dat weet wat je echt belangrijk vindt. Deelnemers vertellen het vaak het best zelf: lees hun ervaringen bij elk seminar.'], en: ['That is what the seminars are called internationally. By "your heart" we don\'t mean anything vague or airy, but the part of you that knows what really matters to you. Participants often explain it best themselves: read their experiences on each seminar page.'], fr: ['C’est le nom international des séminaires. Par « ton cœur », nous ne voulons pas dire quelque chose de flou ou d’ésotérique, mais la partie de toi qui sait ce qui compte vraiment pour toi. Les participants l’expliquent souvent le mieux eux-mêmes : lis leurs témoignages sur la page de chaque séminaire.'] } },
  { _id: 'faq-6', category: 'algemeen', order: 6, question: { nl: 'Moet ik veel over mezelf vertellen?', en: 'Do I have to share a lot about myself?', fr: 'Dois-je beaucoup parler de moi ?' }, answer: { nl: ['Nee. Je bepaalt zelf wat en hoeveel je deelt. Niemand wordt verplicht om iets te vertellen.'], en: ['No. You decide what and how much you share. Nobody is obliged to tell anything.'], fr: ['Non. Tu décides toi-même de ce que tu partages, et dans quelle mesure. Personne n’est obligé de raconter quoi que ce soit.'] } },
  { _id: 'faq-7', category: 'praktisch', order: 7, question: { nl: 'Hoe ziet een seminardag eruit?', en: 'What does a seminar day look like?', fr: 'À quoi ressemble une journée de séminaire ?' }, answer: { nl: ['Een seminardag is lang: doorgaans van 9 tot 22 uur, met voldoende pauzes. De exacte uren vind je bij elke datum in de agenda.'], en: ['A seminar day is long: usually from 9 am to 10 pm, with plenty of breaks. You\'ll find the exact hours with each date in the calendar.'], fr: ['Une journée de séminaire est longue : généralement de 9 h à 22 h, avec suffisamment de pauses. Les horaires exacts sont indiqués pour chaque date dans l’agenda.'] } },
  { _id: 'faq-8', category: 'praktisch', order: 8, question: { nl: 'Met hoeveel mensen zit je in een seminar?', en: 'How many people are in a seminar?', fr: 'Combien de personnes participent à un séminaire ?' }, answer: { nl: ['Meestal met 20 tot 40 deelnemers, begeleid door een facilitator en een team van vrijwilligers. Je werkt ook vaak in kleine groepjes of met één partner.'], en: ['Usually 20 to 40 participants, guided by a facilitator and a team of volunteers. You also often work in small groups or with one partner.'], fr: ['Généralement entre 20 et 40 participants, accompagnés par un animateur ou une animatrice et une équipe de bénévoles. Tu travailles aussi souvent en petits groupes ou avec un partenaire.'] } },
  { _id: 'faq-9', category: 'praktisch', order: 9, question: { nl: 'In welke taal gaat een seminar door?', en: 'In which language is a seminar held?', fr: 'Dans quelle langue se déroule un séminaire ?' }, answer: { nl: ['Dat staat bij elke datum in de agenda. Sommige seminars worden in het Engels gegeven, met vertaling naar het Nederlands.'], en: ['That is shown with each date in the calendar. Some seminars are given in English, with translation into Dutch.'], fr: ['C’est indiqué pour chaque date dans l’agenda. Certains séminaires sont donnés en anglais, avec traduction en néerlandais.'] } },
  { _id: 'faq-10', category: 'praktisch', order: 10, question: { nl: 'Waar vinden de seminars plaats?', en: 'Where do the seminars take place?', fr: 'Où ont lieu les séminaires ?' }, answer: { nl: ['De seminars voor volwassenen vinden plaats in Antwerpen. Het exacte adres staat bij elke datum. Tiener Insight kan op een andere locatie doorgaan.'], en: ['The adult seminars take place in Antwerp. The exact address is shown with each date. Teen Insight may take place at a different location.'], fr: ['Les séminaires pour adultes ont lieu à Anvers. L’adresse exacte est indiquée pour chaque date. Teen Insight peut avoir lieu ailleurs.'] } },
  { _id: 'faq-11', category: 'praktisch', order: 11, question: { nl: "Worden er foto's genomen?", en: 'Are photos taken?', fr: 'Des photos sont-elles prises ?' }, answer: { nl: ['Soms nemen we sfeerfoto\u2019s van de groep, nooit van individuele oefeningen. Bij je inschrijving kies je zelf of je daarop mag staan.'], en: ['We sometimes take photos of the group, never of individual exercises. When you register, you choose whether you may appear in them.'], fr: ['Nous prenons parfois des photos d’ambiance du groupe, jamais pendant les exercices individuels. Lors de ton inscription, tu choisis toi-même si tu acceptes d’y figurer.'] } },
  { _id: 'faq-12', category: 'praktisch', order: 12, question: { nl: 'Wat moet ik meebrengen?', en: 'What should I bring?', fr: 'Que dois-je apporter ?' }, answer: { nl: ['Alle praktische informatie krijg je in je bevestigingsmail.'], en: ['You\'ll receive all the practical information in your confirmation email.'], fr: ['Tu reçois toutes les informations pratiques dans ton e-mail de confirmation.'] } },
  { _id: 'faq-13', category: 'betalen', order: 13, question: { nl: 'Wat kost een seminar?', en: 'What does a seminar cost?', fr: 'Combien coûte un séminaire ?' }, answer: { nl: ['De prijs staat bij elke datum in de agenda. Wie vroeg inschrijft, betaalt vaak een lagere vroegboekprijs. Volgde je het seminar al eerder? Dan kan je het opnieuw volgen aan een verlaagd herhaaltarief (audit).'], en: ['The price is shown with each date in the calendar. If you register early, you often pay a lower early-bird price. Have you taken the seminar before? Then you can retake it at a reduced repeat rate (audit).'], fr: ['Le prix est indiqué pour chaque date dans l’agenda. Si tu t’inscris tôt, tu paies souvent un tarif early bird plus avantageux. Tu as déjà suivi le séminaire ? Tu peux alors le refaire au tarif audit, qui est réduit.'] } },
  { _id: 'faq-14', category: 'betalen', order: 14, question: { nl: 'Hoe kan ik betalen?', en: 'How can I pay?', fr: 'Comment puis-je payer ?' }, answer: { nl: ['Je betaalt online met Bancontact, iDEAL of kaart. Je kan ook overschrijven; je krijgt dan een gestructureerde mededeling. Je inschrijving is definitief zodra je betaling binnen is.'], en: ['You pay online with Bancontact, iDEAL or card. You can also pay by bank transfer; you\'ll then get a structured payment reference. Your registration is final as soon as your payment has arrived.'], fr: ['Tu paies en ligne par Bancontact, iDEAL ou carte. Tu peux aussi payer par virement ; tu reçois alors une communication structurée. Ton inscription est définitive dès réception de ton paiement.'] } },
  { _id: 'faq-15', category: 'betalen', order: 15, question: { nl: 'Kan ik een voorschot betalen?', en: 'Can I pay a deposit?', fr: 'Puis-je payer un acompte ?' }, answer: { nl: ['Bij sommige seminars kan je eerst een voorschot betalen en de rest later, via de persoonlijke betaallink in je e-mail.'], en: ['For some seminars you can pay a deposit first and the rest later, via the personal payment link in your email.'], fr: ['Pour certains séminaires, tu peux d’abord payer un acompte et le solde plus tard, via le lien de paiement personnel dans ton e-mail.'] } },
  { _id: 'faq-16', category: 'betalen', order: 16, question: { nl: 'Ik betaalde al een voorschot of word gesponsord. Hoe gaat dat?', en: 'I already paid a deposit or am sponsored. How does that work?', fr: 'J’ai déjà payé un acompte ou je bénéficie d’un sponsoring. Comment ça se passe ?' }, answer: { nl: ['Vink het aan bij je inschrijving en vul het bedrag in. Wij controleren het en sturen je daarna een betaallink voor het resterende bedrag.'], en: ['Tick it when you register and fill in the amount. We check it and then send you a payment link for the remaining amount.'], fr: ['Coche la case correspondante lors de ton inscription et indique le montant. Nous vérifions, puis nous t’envoyons un lien de paiement pour le solde.'] } },
  { _id: 'faq-17', category: 'betalen', order: 17, question: { nl: 'Kan ik een factuur krijgen?', en: 'Can I get an invoice?', fr: 'Puis-je recevoir une facture ?' }, answer: { nl: ['Ja. Duid bij je inschrijving aan dat je een factuur nodig hebt en vul de gegevens van je bedrijf of organisatie in, en laat ons weten of je met Peppol werkt.'], en: ['Yes. Indicate when you register that you need an invoice, fill in the details of your company or organisation, and let us know whether you use Peppol.'], fr: ['Oui. Indique lors de ton inscription que tu as besoin d’une facture, remplis les coordonnées de ton entreprise ou de ton organisation, et dis-nous si tu travailles avec Peppol.'] } },
  { _id: 'faq-18', category: 'betalen', order: 18, question: { nl: 'Wat als ik niet kan komen?', en: 'What if I cannot attend?', fr: 'Et si je ne peux pas venir ?' }, answer: { nl: ['Laat het ons zo snel mogelijk weten via info@insightseminars.be. Wat er met je betaling gebeurt, lees je in onze algemene voorwaarden.'], en: ['Let us know as soon as possible at info@insightseminars.be. What happens to your payment is set out in our terms and conditions.'], fr: ['Préviens-nous le plus vite possible à l’adresse info@insightseminars.be. Tu trouveras dans nos conditions générales ce qu’il advient de ton paiement.'] } },
  { _id: 'faq-19', category: 'tieners', order: 19, question: { nl: 'Hoe schrijf ik mijn tiener in?', en: 'How do I register my teenager?', fr: 'Comment inscrire mon ado ?' }, answer: { nl: ['Een ouder of voogd vult het inschrijvingsformulier in. Is je tiener jonger dan 18? Dan geef je in de laatste stap toestemming: je ondertekent online of je uploadt een ondertekend formulier.'], en: ['A parent or guardian fills in the registration form. Is your teen under 18? Then you give consent in the last step: you sign online or upload a signed form.'], fr: ['Un parent ou tuteur remplit le formulaire d’inscription. Ton ado a moins de 18 ans ? Tu donnes alors ton autorisation à la dernière étape : tu signes en ligne ou tu envoies un formulaire signé.'] } },
  { _id: 'faq-20', category: 'tieners', order: 20, question: { nl: 'Mag mijn tiener zichzelf inschrijven?', en: 'Can my teenager register themselves?', fr: 'Mon ado peut-il s’inscrire lui-même ?' }, answer: { nl: ['Jongeren vanaf 18 jaar kunnen zichzelf inschrijven. Voor jongere tieners schrijft een ouder of voogd in.'], en: ['Young people aged 18 and over can register themselves. For younger teens, a parent or guardian registers.'], fr: ['Les jeunes à partir de 18 ans peuvent s’inscrire eux-mêmes. Pour les ados plus jeunes, c’est un parent ou tuteur qui les inscrit.'] } },
  { _id: 'faq-21', category: 'tieners', order: 21, question: { nl: 'Wie begeleidt de tieners?', en: 'Who supervises the teenagers?', fr: 'Qui accompagne les ados ?' }, answer: { nl: ['Een ervaren facilitator en een team van volwassen vrijwilligers.'], en: ['An experienced facilitator and a team of adult volunteers.'], fr: ['Un animateur ou une animatrice d’expérience et une équipe de bénévoles adultes.'] } },
  { _id: 'faq-22', category: 'tieners', order: 22, question: { nl: 'Ik ken Insight zelf niet. Kan ik eerst meer te weten komen?', en: "I don't know Insight myself. Can I learn more first?", fr: 'Je ne connais pas Insight. Puis-je d’abord en savoir plus ?' }, answer: { nl: ['Zeker. Kom naar een gratis infosessie of neem contact op, dan vertellen we je graag meer.'], en: ['Of course. Come to a free info session or get in touch, and we\'ll be happy to tell you more.'], fr: ['Bien sûr. Viens à une séance d’info gratuite ou contacte-nous : nous t’en dirons volontiers plus.'] } },
  { _id: 'faq-23', category: 'tieners', order: 23, question: { nl: 'Blijven de tieners overnachten?', en: 'Do the teenagers stay overnight?', fr: 'Les ados passent-ils la nuit sur place ?' }, answer: { nl: ['Dat hangt af van het seminar en de gekozen formule. Bij elke datum zie je of er een formule met overnachting is.'], en: ['That depends on the seminar and the option you choose. With each date you can see whether there is an option with an overnight stay.'], fr: ['Cela dépend du séminaire et de la formule choisie. Pour chaque date, tu vois s’il existe une formule avec nuitée.'] } },
]

export const homePage: HomePage = {
  hero: {
    title: {
      nl: 'Insight: seminars om bewuster in het leven te staan',
      en: 'Insight: seminars to live more consciously', fr: 'Insight : des séminaires pour vivre plus consciemment',
    },
    lead: {
      nl: 'Een ervaringsgerichte seminar in een kleine groep, geen therapie. Voor volwassenen vanaf 18 jaar en tieners van 14 tot 19 jaar, in Antwerpen.',
      en: 'An experiential seminar in a small group, not therapy. For adults aged 18 and over and teens aged 14 to 19, in Antwerp.', fr: 'Un séminaire expérientiel en petit groupe, pas une thérapie. Pour les adultes à partir de 18 ans et les adolescents de 14 à 19 ans, à Anvers.',
    },
    primaryCta: { nl: 'Ontdek de seminars', en: 'Discover the seminars', fr: 'Découvre les séminaires' },
    secondaryCta: { nl: 'Of kom eerst naar een gratis infosessie', en: 'Or join a free info session first', fr: 'Ou viens d’abord à une séance d’info gratuite' },
    image: {
      src: '/images/home-hero.png',
      alt: {
        nl: 'Deelnemers in gesprek tijdens een Insight-seminar in een lichte ruimte',
        en: 'Participants in conversation during an Insight seminar in a bright room', fr: 'Participants en conversation pendant un séminaire Insight dans une salle lumineuse',
      },
    },
  },
  mission: {
    heading: { nl: 'Waar we voor staan', en: 'What we stand for', fr: 'Ce que nous défendons' },
    body: {
      nl: 'Insight Seminars België is een organisatie zonder winstoogmerk die sinds 1978 wereldwijd mensen helpt om bewuster, opener en vanuit hun hart te leven. Met vrijwilligers en ervaren facilitators maken we die ervaring ook in België en Nederland mogelijk.',
      en: 'Insight Seminars België is a non-profit organisation that has helped people worldwide live more consciously, openly and from the heart since 1978. With volunteers and experienced facilitators, we make that experience possible in Belgium and the Netherlands too.', fr: 'Insight Seminars België est une organisation sans but lucratif qui aide, depuis 1978 et dans le monde entier, des personnes à vivre de façon plus consciente, plus ouverte et à partir du cœur. Avec des bénévoles et des animateurs et animatrices d’expérience, nous rendons cette expérience possible en Belgique et aux Pays-Bas.',
    },
  },
  recognise: {
    intro: {
      nl: 'Je hoeft niet precies te weten wat er aan de hand is. Misschien herken je jezelf in een van deze zinnen.',
      en: "You don't have to know exactly what's going on. Maybe you recognise yourself in one of these sentences.", fr: 'Tu n’as pas besoin de savoir exactement ce qui se passe. Peut-être te reconnais-tu dans l’une de ces phrases.',
    },
    situations: [
      { label: { nl: 'Je vindt het moeilijk om je grenzen aan te geven.', en: 'You find it hard to set your boundaries.', fr: 'Tu as du mal à poser tes limites.' }, target: 'infoSession' },
      { label: { nl: 'Je loopt steeds vast in dezelfde reacties, thuis of op het werk.', en: 'You keep getting stuck in the same reactions, at home or at work.', fr: 'Tu retombes sans cesse dans les mêmes réactions, à la maison ou au travail.' }, target: 'infoSession' },
      { label: { nl: 'Je wil de tijd nemen om je eigen keuzes te onderzoeken.', en: 'You want to take the time to examine your own choices.', fr: 'Tu veux prendre le temps d’examiner tes propres choix.' }, target: 'infoSession' },
      { label: { nl: 'Je wil dieper op dingen ingaan, maar in je omgeving is dat niet echt de gewoonte.', en: "You want to go deeper into things, but that's not really the habit in your environment.", fr: 'Tu veux aller plus en profondeur, mais ce n’est pas vraiment l’habitude autour de toi.' }, target: 'infoSession' },
      { label: { nl: 'Sommige gebeurtenissen blijven langer aan je hangen dan je zou willen.', en: "Some events stick with you longer than you'd like.", fr: 'Certains événements te restent en tête plus longtemps que tu ne le voudrais.' }, target: 'infoSession' },
    ],
    fallback: {
      nl: 'Veel deelnemers kwamen met net deze vraag binnen. Op de gratis infosessie vertellen ze hoe het voor hen was.',
      en: 'Many participants came in with exactly this question. At the free info session they tell you how it was for them.', fr: 'Beaucoup de participants sont arrivés avec exactement cette question. À la séance d’info gratuite, ils te racontent comment ils l’ont vécu.',
    },
    image: {
      src: '/images/gallery/home-2.png',
      alt: { nl: 'Twee deelnemers in gesprek tijdens een pauze', en: 'Two participants talking during a break', fr: 'Deux participants en conversation pendant une pause' },
      caption: { nl: 'Ook tijdens de pauzes gaat het gesprek verder', en: 'The conversation continues during breaks too', fr: 'La conversation continue aussi pendant les pauses' },
    },
  },
  whatIsInsight: {
    heading: { nl: 'Wat is Insight?', en: 'What is Insight?', fr: 'Qu’est-ce qu’Insight ?' },
    body: {
      nl: 'Insight is een intensieve, ervaringsgerichte training. Je onderzoekt je patronen, je keuzes, je relaties en je grenzen. Niet alleen met je hoofd: je ervaart het, in contact met jezelf en met anderen.',
      en: 'Insight is an intensive, experiential training. You explore your patterns, your choices, your relationships and your boundaries. Not only with your head: you experience it, in contact with yourself and others.', fr: 'Insight est une formation intensive et expérientielle. Tu explores tes schémas, tes choix, tes relations et tes limites. Pas seulement avec ta tête : tu le vis, en contact avec toi-même et avec les autres.',
    },
  },
  howItWorks: {
    heading: { nl: 'Zo werkt het', en: 'How it works', fr: 'Comment ça marche' },
    points: [
      { title: { nl: 'Ervaren, niet alleen praten', en: 'Experience, not just talk', fr: 'Vivre, pas seulement parler' }, text: { nl: 'Oefeningen, gesprekken en interactie laten je zien wat er echt gebeurt, en je oefent meteen met nieuwe keuzes.', en: 'Exercises, conversations and interaction show you what really happens, and you practise new choices right away.', fr: 'Des exercices, des échanges et des interactions te montrent ce qui se passe vraiment, et tu t’exerces tout de suite à faire de nouveaux choix.' } },
      { title: { nl: 'Intensief en praktisch', en: 'Intensive and practical', fr: 'Intensif et concret' }, text: { nl: 'Een seminar duurt maar een paar dagen, maar met lange dagen. Waar andere trajecten maanden vragen, beleef je hier in korte tijd heel veel.', en: 'A seminar lasts only a few days, but with long days. Where other paths take months, here you experience a great deal in a short time.', fr: 'Un séminaire ne dure que quelques jours, mais ce sont de longues journées. Là où d’autres parcours demandent des mois, tu vis ici énormément de choses en peu de temps.' } },
      { title: { nl: 'Jouw tempo, jouw conclusies', en: 'Your pace, your conclusions', fr: 'Ton rythme, tes conclusions' }, text: { nl: 'Je deelt wat je zelf wil. Insight vraagt je niet om iets te geloven: je ontdekt zelf wat voor jou werkt.', en: "You share what you want. Insight doesn't ask you to believe anything: you discover for yourself what works for you.", fr: 'Tu partages ce que tu veux. Insight ne te demande de croire en rien : tu découvres toi-même ce qui fonctionne pour toi.' } },
    ],
  },
  benefits: {
    heading: { nl: 'Wat kan het je brengen?', en: 'What can it bring you?', fr: 'Qu’est-ce que cela peut t’apporter ?' },
    items: [
      { nl: 'Beter zien wat er echt in je speelt', en: 'Seeing more clearly what is really going on in you', fr: 'Mieux voir ce qui se joue vraiment en toi' },
      { nl: 'Inzicht in patronen die steeds terugkomen', en: 'Insight into patterns that keep returning', fr: 'Comprendre les schémas qui reviennent sans cesse' },
      { nl: 'Duidelijker voelen wat je wel en niet wil', en: 'Feeling more clearly what you do and do not want', fr: 'Sentir plus clairement ce que tu veux et ce que tu ne veux pas' },
      { nl: 'Je grenzen herkennen en uitspreken', en: 'Recognising and voicing your boundaries', fr: 'Reconnaître et exprimer tes limites' },
      { nl: 'Meer verbinding met jezelf en anderen', en: 'More connection with yourself and others', fr: 'Plus de lien avec toi-même et avec les autres' },
      { nl: 'Meer vrijheid in hoe je reageert', en: 'More freedom in how you respond', fr: 'Plus de liberté dans ta façon de réagir' },
    ],
  },
  testimonialsHeading: { nl: 'Wat deelnemers zeggen', en: 'What participants say', fr: 'Ce qu’en disent les participants' },
  testimonials: [],
  // No clip is uploaded yet (§17). The "Wat is Insight?" section falls back to a
  // still poster; no play button is shown until a real clip exists.
  videoPoster: {
    src: '/images/seminar-room.png',
    alt: {
      nl: 'Twee deelnemers in een een-op-een gesprek tijdens een seminar',
      en: 'Two participants in a one-to-one conversation during a seminar', fr: 'Deux participants en conversation en tête-à-tête pendant un séminaire',
    },
  },
  forWho: {
    heading: { nl: 'Voor wie?', en: 'Who is it for?', fr: 'Pour qui ?' },
    body: {
      nl: 'Voor iedereen vanaf 18 jaar. Je hoeft niet al met persoonlijke ontwikkeling bezig te zijn. Het volstaat dat je voelt: er mag iets veranderen, ook al weet je nog niet precies wat.',
      en: "For everyone aged 18 and over. You don't need to already be working on personal development. It's enough that you feel: something may change, even if you don't yet know exactly what.", fr: 'Pour toute personne à partir de 18 ans. Pas besoin d’avoir déjà une expérience du développement personnel. Il suffit de sentir que quelque chose peut changer, même si tu ne sais pas encore exactement quoi.',
    },
  },
  path: {
    heading: { nl: 'Het pad', en: 'The path', fr: 'Le parcours' },
    intro: { nl: 'Je begint met Insight I. Daarna kies je zelf of en wanneer je verdergaat.', en: 'You start with Insight I. After that you decide whether and when to continue.', fr: 'Tu commences par Insight I. Ensuite, tu choisis toi-même si et quand tu continues.' },
    nextInsight1Heading: { nl: 'Volgende Insight I', en: 'Next Insight I', fr: 'Prochain Insight I' },
    infoSessionLine: { nl: 'Eerst kennismaken?', en: 'Want to get to know us first?', fr: 'Envie de faire connaissance d’abord ?' },
    teenLine: { nl: 'Voor jongeren van 14 tot 19 jaar is er Tiener Insight.', en: 'For young people aged 14 to 19 there is Teen Insight.', fr: 'Pour les jeunes de 14 à 19 ans, il y a Teen Insight.' },
    backgroundImage: {
      src: '/images/gallery/home-1.png',
      alt: { nl: 'Kleine groep in gesprek tijdens een seminar', en: 'Small group in conversation during a seminar', fr: 'Petit groupe en conversation pendant un séminaire' },
      caption: { nl: 'Samen in gesprek, in een veilige groep', en: 'In conversation together, in a safe group', fr: 'Ensemble en conversation, dans un groupe sûr' },
    },
  },
  upcomingHeading: { nl: 'Binnenkort', en: 'Coming up', fr: 'Prochainement' },
  seo: {
    title: { nl: 'Insight Seminars België | Training voor persoonlijke groei in Antwerpen', en: 'Insight Seminars België | Personal growth training in Antwerp', fr: 'Insight Seminars België | Formation en développement personnel à Anvers' },
    description: { nl: 'Intensieve, ervaringsgerichte training voor persoonlijke groei. Ontdek je patronen, maak bewustere keuzes en ervaar meer verbinding. Kom naar een gratis infosessie.', en: 'Intensive, experiential training for personal growth. Discover your patterns, make more conscious choices and experience more connection. Come to a free info session.', fr: 'Formation intensive et expérientielle pour le développement personnel. Découvre tes schémas, fais des choix plus conscients et vis plus de lien. Viens à une séance d’info gratuite.' },
  },
}

export const aboutPage: AboutPage = {
  hero: { title: { nl: 'Over Insight', en: 'About Insight', fr: 'À propos d’Insight' }, lead: { nl: 'Wat Insight is, hoe het werkt, en wie het in België mogelijk maakt.', en: 'What Insight is, how it works, and who makes it possible in Belgium.', fr: 'Ce qu’est Insight, comment ça fonctionne, et qui le rend possible en Belgique.' } },
  sections: [
    { heading: { nl: 'Herken je dit?', en: 'Does this sound like you?', fr: 'Tu te reconnais ?' }, short: { nl: 'Heb je soms het gevoel dat er meer in je leven zit, maar weet je niet precies wat? Loop je steeds tegen dezelfde dingen aan?', en: 'Do you sometimes feel there is more to your life, but not quite know what? Do you keep running into the same things?', fr: 'As-tu parfois le sentiment que ta vie pourrait t’offrir davantage, sans savoir exactement quoi ? Te heurtes-tu toujours aux mêmes choses ?' }, more: { nl: 'Misschien wil je meer verbinding, beter begrijpen waarom je doet wat je doet, of ontdekken wat je zelf wil, los van de verwachtingen van anderen. Je hoeft daarvoor niet precies te weten wat er aan de hand is, en je hoeft ook nog niet bezig te zijn met persoonlijke ontwikkeling. Nieuwsgierigheid is genoeg.', en: 'Maybe you want more connection, to understand better why you do what you do, or to discover what you yourself want, apart from other people\'s expectations. You don\'t need to know exactly what is going on, and you don\'t need to be into personal development yet. Curiosity is enough.', fr: 'Peut-être veux-tu plus de lien, mieux comprendre pourquoi tu fais ce que tu fais, ou découvrir ce que tu veux toi-même, indépendamment des attentes des autres. Pour cela, tu n’as pas besoin de savoir exactement ce qui se passe, ni d’avoir déjà une expérience du développement personnel. La curiosité suffit.' } },
    { heading: { nl: 'Wat is Insight?', en: 'What is Insight?', fr: 'Qu’est-ce qu’Insight ?' }, short: { nl: 'Insight is een intensieve, ervaringsgerichte training waarin je onderzoekt hoe jij in het leven staat: je patronen, je keuzes, je relaties en je grenzen.', en: 'Insight is an intensive, experiential training in which you explore how you relate to life: your patterns, choices, relationships and boundaries.', fr: 'Insight est une formation intensive et expérientielle dans laquelle tu explores ta manière d’être dans la vie : tes schémas, tes choix, tes relations et tes limites.' }, more: { nl: 'Je ontdekt waar je jezelf tegenhoudt, waar je meer vrijheid kan ervaren en wat voor jou echt belangrijk is. Dat doe je niet alleen met je hoofd. Je ervaart het, in contact met jezelf en met anderen. Insight is geen therapie en geen religie: het is een educatief programma waarin je zelf ervaart wat voor jou werkt.', en: 'You discover where you hold yourself back, where you can experience more freedom and what really matters to you. You don\'t do that only with your head. You experience it, in contact with yourself and with others. Insight is not therapy and not a religion: it is an educational programme in which you experience for yourself what works for you.', fr: 'Tu découvres où tu te freines toi-même, où tu peux vivre plus de liberté et ce qui compte vraiment pour toi. Tu ne le fais pas seulement avec ta tête. Tu le vis, en contact avec toi-même et avec les autres. Insight n’est ni une thérapie ni une religion : c’est un programme éducatif dans lequel tu expérimentes toi-même ce qui fonctionne pour toi.' } },
    { heading: { nl: 'Hoe werkt de training?', en: 'How does the training work?', fr: 'Comment fonctionne la formation ?' }, short: { nl: 'Je praat niet alleen over wat je wil veranderen, je gaat ermee aan de slag: met oefeningen, gesprekken en interactie.', en: 'You not only talk about what you want to change, you work with it: through exercises, conversations and interaction.', fr: 'Tu ne fais pas que parler de ce que tu veux changer, tu t’y mets concrètement : avec des exercices, des échanges et des interactions.' }, more: { nl: 'Soms is dat confronterend, soms verrassend, soms net heel licht en speels. Je kijkt naar wat er echt gebeurt, in plaats van naar het verhaal dat je erover vertelt. Je oefent om aanwezig te blijven als iets ongemakkelijk wordt, en je ontdekt je automatische reacties, zodat je ruimte krijgt voor nieuwe keuzes.', en: 'Sometimes that is confronting, sometimes surprising, sometimes very light and playful. You look at what is really happening, instead of the story you tell about it. You practise staying present when something gets uncomfortable, and you discover your automatic reactions, so you make room for new choices.', fr: 'Parfois c’est confrontant, parfois surprenant, parfois au contraire très léger et ludique. Tu regardes ce qui se passe vraiment, plutôt que l’histoire que tu te racontes à ce sujet. Tu t’exerces à rester pleinement là quand quelque chose devient inconfortable, et tu découvres tes réactions automatiques, pour faire de la place à de nouveaux choix.' } },
    { heading: { nl: 'Intensief, maar praktisch', en: 'Intensive, but practical', fr: 'Intensif, mais pratique' }, short: { nl: 'Een seminar duurt maar een paar dagen, maar de dagen zijn lang. Waar andere vormen van persoonlijke ontwikkeling soms maandenlang één gesprek per week vragen, beleef je bij Insight in korte tijd heel veel.', en: 'A seminar lasts only a few days, but the days are long. Where other forms of personal development sometimes take months of one conversation a week, at Insight you experience a great deal in a short time.', fr: 'Un séminaire ne dure que quelques jours, mais ce sont de longues journées. Là où d’autres formes de développement personnel demandent parfois un entretien par semaine pendant des mois, chez Insight tu vis énormément de choses en peu de temps.' }, more: { nl: 'Niet omdat je na een paar dagen "klaar" bent, maar omdat een intensieve ervaring soms zichtbaar en voelbaar maakt waar je anders maanden omheen blijft lopen.', en: 'Not because you are "done" after a few days, but because an intensive experience can make visible and tangible what you might otherwise keep circling around for months.', fr: 'Non pas parce que tout serait « réglé » après quelques jours, mais parce qu’une expérience intensive rend parfois visible et palpable ce que tu contournes sinon pendant des mois.' } },
  ],
  benefits: {
    heading: { nl: 'Wat kan Insight je brengen?', en: 'What can Insight bring you?', fr: 'Que peut t’apporter Insight ?' },
    items: [
      { nl: 'Beter zien wat er echt in je speelt', en: 'Seeing more clearly what is really going on in you', fr: 'Mieux voir ce qui se joue vraiment en toi' },
      { nl: 'Inzicht in patronen die steeds terugkomen', en: 'Insight into patterns that keep returning', fr: 'Comprendre les schémas qui reviennent sans cesse' },
      { nl: 'Duidelijker voelen wat je wel en niet wil', en: 'Feeling more clearly what you do and do not want', fr: 'Sentir plus clairement ce que tu veux et ce que tu ne veux pas' },
      { nl: 'Je grenzen herkennen en uitspreken', en: 'Recognising and voicing your boundaries', fr: 'Reconnaître et exprimer tes limites' },
      { nl: 'Meer verbinding met jezelf en anderen', en: 'More connection with yourself and others', fr: 'Plus de lien avec toi-même et avec les autres' },
      { nl: 'Meer vrijheid in hoe je reageert', en: 'More freedom in how you respond', fr: 'Plus de liberté dans ta façon de réagir' },
      { nl: 'Je begrijpt niet alleen wat je anders wil, je ervaart en oefent het ook.', en: 'You not only understand what you want differently, you also experience and practise it.', fr: 'Tu ne comprends pas seulement ce que tu veux changer, tu le vis et tu t’y exerces aussi.' },
    ],
  },
  forWho: { heading: { nl: 'Voor wie?', en: 'Who is it for?', fr: 'Pour qui ?' }, body: { nl: 'Niet alleen voor mensen die al bewust met persoonlijke ontwikkeling bezig zijn, maar juist ook voor wie voelt: er moet iets veranderen, al weet ik nog niet precies wat. Vanaf 18 jaar; voor jongeren is er Tiener Insight.', en: 'Not only for people already consciously working on personal development, but especially for those who feel: something has to change, even if I don\u2019t yet know exactly what. From 18 years; for young people there is Teen Insight.', fr: 'Pas seulement pour les personnes déjà engagées consciemment dans le développement personnel, mais justement aussi pour celles et ceux qui sentent qu’il faut que quelque chose change, sans savoir encore exactement quoi. À partir de 18 ans ; pour les jeunes, il y a Teen Insight.' } },
  story: {
    heading: { nl: 'Ons verhaal', en: 'Our story', fr: 'Notre histoire' },
    paragraphs: [
      { nl: 'Insight werd in 1978 opgericht door John-Roger en Russell Bishop, om mensen praktische tools te geven om bewuster en vanuit hun hart te leven. Wereldwijd namen al meer dan een miljoen mensen deel.', en: 'Insight was founded in 1978 by John-Roger and Russell Bishop, to give people practical tools to live more consciously and from the heart. More than a million people worldwide have taken part.', fr: 'Insight a été fondé en 1978 par John-Roger et Russell Bishop, pour offrir aux gens des outils pratiques afin de vivre plus consciemment et à partir de leur cœur. Dans le monde, plus d’un million de personnes y ont déjà participé.' },
      { nl: 'Tussen 1993 en 2001 vonden er al Insight-seminars plaats in België, met honderden deelnemers. Jaren later namen enkele van hen de draad weer op, samen met mensen die Insight in het buitenland hadden leren kennen.', en: 'Between 1993 and 2001 Insight seminars already took place in Belgium, with hundreds of participants. Years later some of them picked up the thread again, together with people who had come to know Insight abroad.', fr: 'Entre 1993 et 2001, des séminaires Insight ont déjà eu lieu en Belgique, avec des centaines de participants. Des années plus tard, certains d’entre eux ont repris le flambeau, avec des personnes qui avaient découvert Insight à l’étranger.' },
      { nl: 'Intussen bundelen de Belgische en Nederlandse teams hun krachten. De seminars vinden plaats in België, en deelnemers uit Nederland zijn van harte welkom.', en: 'Meanwhile the Belgian and Dutch teams are joining forces. The seminars take place in Belgium, and participants from the Netherlands are very welcome.', fr: 'Entre-temps, les équipes belge et néerlandaise unissent leurs forces. Les séminaires ont lieu en Belgique, et les participants venant des Pays-Bas sont les bienvenus.' },
    ],
  },
  teamIntro: { nl: 'Ons team bestaat uit vrijwilligers die zelf ervaren hebben wat Insight in beweging kan zetten.', en: 'Our team consists of volunteers who have themselves experienced what Insight can set in motion.', fr: 'Notre équipe est composée de bénévoles qui ont eux-mêmes vécu ce qu’Insight peut mettre en mouvement.' },
  testimonialsHeading: { nl: 'Wat deelnemers zeggen', en: 'What participants say', fr: 'Ce qu’en disent les participants' },
  testimonials: [],
  facilitatorsIntro: { nl: 'De seminars worden geleid door ervaren Insight-facilitators.', en: 'The seminars are led by experienced Insight facilitators.', fr: 'Les séminaires sont animés par des animateurs et animatrices Insight expérimentés.' },
  support: { heading: { nl: 'Steun Insight', en: 'Support Insight', fr: 'Soutenir Insight' }, body: { nl: 'Insight Seminars België werkt zonder winstoogmerk. Met een gift help je om seminars in België mogelijk te maken. Je kan een bedrag overschrijven naar {iban} op naam van {accountHolder}, met als mededeling "gift". Dank je wel!', en: 'Insight Seminars België is a non-profit. With a gift you help make seminars in Belgium possible. You can transfer an amount to {iban} in the name of {accountHolder}, with "gift" as the reference. Thank you!', fr: 'Insight Seminars België est une organisation sans but lucratif. Par un don, tu aides à rendre possibles les séminaires en Belgique. Tu peux virer un montant sur le compte {iban} au nom de {accountHolder}, avec la communication « don ». Merci beaucoup !' } },
  closing: { heading: { nl: 'Klaar om te beginnen?', en: 'Ready to begin?', fr: 'On commence ?' } },
  gallery: [
    {
      src: '/images/gallery/about-1.png',
      alt: { nl: 'Vrijwilligers en facilitators voor aanvang van een seminar', en: 'Volunteers and facilitators before the start of a seminar', fr: 'Bénévoles et animateurs avant le début d’un séminaire' },
      caption: { nl: 'Het team dat elk seminar mogelijk maakt', en: 'The team that makes every seminar possible', fr: 'L’équipe qui rend chaque séminaire possible' },
    },
    {
      src: '/images/gallery/about-2.png',
      alt: { nl: 'Deelnemers die elkaar begroeten bij aankomst', en: 'Participants greeting each other on arrival', fr: 'Participants qui se saluent à l’arrivée' },
      caption: { nl: 'Aankomst: iedereen is welkom, zoals je bent', en: 'Arrival: everyone is welcome, just as you are', fr: 'Arrivée : chacun est le bienvenu, tel qu’il est' },
    },
  ],
  seo: {
    title: { nl: 'Over Insight | Persoonlijke groei en zelfkennis', en: 'About Insight | Personal growth and self-knowledge', fr: 'À propos d’Insight | Développement personnel et connaissance de soi' },
    description: { nl: 'Wat Insight is, hoe de training werkt en wie het in België mogelijk maakt.', en: 'What Insight is, how the training works and who makes it possible in Belgium.', fr: 'Ce qu’est Insight, comment fonctionne la formation et qui la rend possible en Belgique.' },
  },
}

export const teensPage: TeensPage = {
  hero: {
    eyebrow: { nl: 'Tiener Insight · 14–19', en: 'Teen Insight · 14–19', fr: 'Teen Insight · 14–19' },
    title: { nl: 'Jouw leven, jouw keuzes', en: 'Your life, your choices', fr: 'Ta vie, tes choix' },
    lead: { nl: 'Tiener Insight is een paar dagen samen met andere jongeren van 14 tot 19. Je leert jezelf beter kennen, zeggen wat je denkt, en kiezen wat bij jou past. Zonder preken, met veel doen.', en: 'Teen Insight is a few days together with other young people aged 14 to 19. You get to know yourself better, say what you think, and choose what suits you. No preaching, lots of doing.', fr: 'Teen Insight, ce sont quelques jours avec d’autres jeunes de 14 à 19 ans. Tu apprends à mieux te connaître, à dire ce que tu penses et à choisir ce qui te correspond. Sans sermons, avec beaucoup de pratique.' },
    points: [
      { nl: 'Meer zelfvertrouwen', en: 'More self-confidence', fr: 'Plus de confiance en toi' },
      { nl: 'Beter omgaan met druk van buitenaf', en: 'Better at handling outside pressure', fr: 'Mieux gérer la pression extérieure' },
      { nl: 'Nieuwe vrienden die je echt snappen', en: 'New friends who really get you', fr: 'De nouveaux amis qui te comprennent vraiment' },
    ],
  },
  media: {
    image: {
      src: '/images/teens-hero.png',
      alt: {
        nl: 'Jongeren lachen samen tijdens een Tiener Insight-workshop',
        en: 'Teenagers laughing together during a Teen Insight workshop',
        fr: 'Des jeunes rient ensemble pendant un atelier Teen Insight',
      },
    },
  },
  parents: {
    heading: { nl: 'Voor ouders en voogden', en: 'For parents and guardians', fr: 'Pour les parents et tuteurs' },
    lead: { nl: 'Je tiener kiest voor een intensieve ervaring. We vertellen je graag precies wat er gebeurt.', en: 'Your teenager is choosing an intensive experience. We are happy to tell you exactly what happens.', fr: 'Ton ado choisit une expérience intensive. Nous t’expliquons volontiers en détail ce qui s’y passe.' },
    blocks: [
      { title: { nl: 'Wat gebeurt er?', en: 'What happens?', fr: 'Que se passe-t-il ?' }, text: { nl: 'Oefeningen, gesprekken in kleine groepen en momenten van reflectie, aangepast aan de leeftijd.', en: 'Exercises, small-group conversations and moments of reflection, adapted to their age.', fr: 'Des exercices, des échanges en petits groupes et des moments de réflexion, adaptés à l’âge.' } },
      { title: { nl: 'Wie begeleidt?', en: 'Who supervises?', fr: 'Qui accompagne ?' }, text: { nl: 'Een ervaren facilitator en een team van volwassen vrijwilligers.', en: 'An experienced facilitator and a team of adult volunteers.', fr: 'Un animateur ou une animatrice d’expérience et une équipe de bénévoles adultes.' } },
      { title: { nl: 'Overnachting', en: 'Overnight stay', fr: 'Nuitée' }, text: { nl: 'Per seminar is er een formule met of zonder overnachting.', en: 'Each seminar offers an option with or without an overnight stay.', fr: 'Selon le séminaire, il existe une formule avec ou sans nuitée.' } },
      { title: { nl: 'Kosten', en: 'Costs', fr: 'Coût' }, text: { nl: 'De prijs staat bij elke datum. Vraag gerust naar de mogelijkheden als de kostprijs een drempel is.', en: 'The price is listed with each date. Do ask about the options if the cost is a barrier.', fr: 'Le prix figure à chaque date. N’hésite pas à nous parler des possibilités si le coût est un frein.' } },
      { title: { nl: 'Inschrijven', en: 'Registering', fr: 'S’inscrire' }, text: { nl: 'Je vult het formulier in en geeft online toestemming, of je uploadt een ondertekend formulier.', en: 'You fill in the form and give consent online, or you upload a signed form.', fr: 'Tu remplis le formulaire et tu donnes ton accord en ligne, ou tu envoies un formulaire signé.' } },
    ],
  },
  gallery: [
    {
      src: '/images/gallery/teens-1.png',
      alt: { nl: 'Jongeren in een kleine groep tijdens een oefening', en: 'Teenagers in a small group during an exercise', fr: 'Jeunes en petit groupe pendant un exercice' },
      caption: { nl: 'Samen oefenen in een kleine groep', en: 'Practising together in a small group', fr: 'S’exercer ensemble en petit groupe' },
    },
    {
      src: '/images/gallery/teens-2.png',
      alt: { nl: 'Jongeren die lachen tijdens een pauze buiten', en: 'Teenagers laughing during an outdoor break', fr: 'Jeunes qui rient pendant une pause à l’extérieur' },
      caption: { nl: 'Nieuwe vrienden, ook tijdens de pauzes', en: 'New friends, during breaks too', fr: 'De nouvelles amitiés, même pendant les pauses' },
    },
  ],
  seo: {
    title: { nl: 'Tiener Insight | Voor jongeren van 14 tot 19 jaar', en: 'Teen Insight | For young people aged 14 to 19', fr: 'Teen Insight | Pour les jeunes de 14 à 19 ans' },
    description: { nl: 'Een paar dagen om jezelf beter te leren kennen, in een veilige en begeleide groep. Voor tieners en hun ouders.', en: 'A few days to get to know yourself better, in a safe and guided group. For teens and their parents.', fr: 'Quelques jours pour apprendre à mieux te connaître, dans un groupe sûr et accompagné. Pour les ados et leurs parents.' },
  },
}

/** No invented photos or testimonials (§13): the blocks stay empty until filled in Studio. */
export const communityPage: CommunityPage = {
  hero: {
    title: { nl: 'Community', en: 'Community', fr: 'Communauté' },
    lead: {
      nl: 'Insight is een wereldwijde beweging. Ontdek de lokale gemeenschap in België en de bredere internationale community.',
      en: 'Insight is a worldwide movement. Discover the local community in Belgium and the wider international community.',
      fr: 'Insight est un mouvement mondial. Découvre la communauté locale en Belgique et la communauté internationale plus large.',
    },
  },
  belgium: {
    heading: { nl: 'België', en: 'Belgium', fr: 'Belgique' },
    body: {
      nl: 'Blijf tussen de seminars door in contact met de Belgische Insight-gemeenschap: volg ons op sociale media, kom langs op een gratis infosessie of neem contact met ons op.',
      en: 'Stay in touch with the Belgian Insight community between seminars: follow us on social media, drop by a free info session, or get in touch.',
      fr: 'Entre les séminaires, reste en contact avec la communauté Insight belge : suis-nous sur les réseaux sociaux, viens à une séance d’info gratuite ou contacte-nous.',
    },
    photos: [],
    testimonials: [],
  },
  volunteers: {
    heading: { nl: 'Word vrijwilliger', en: 'Become a volunteer', fr: 'Deviens bénévole' },
    body: {
      nl: 'Insight in België draait op vrijwilligers. Wie zelf een seminar volgde, weet hoeveel een warm en goed voorbereid team betekent. Heb je een seminar gevolgd en wil je iets teruggeven? Dan ben je van harte welkom, ook als je maar af en toe tijd hebt.',
      en: 'Insight in Belgium runs on volunteers. Anyone who has done a seminar knows how much a warm, well-prepared team matters. Have you done a seminar and would you like to give something back? You are very welcome, even if you only have time now and then.',
      fr: 'En Belgique, Insight fonctionne grâce aux bénévoles. Si tu as suivi un séminaire, tu sais à quel point une équipe chaleureuse et bien préparée fait la différence. Tu as suivi un séminaire et tu as envie de donner quelque chose en retour ? Tu es le ou la bienvenue, même si tu n’as du temps que de temps en temps.',
    },
    roles: [
      {
        title: { nl: 'Tijdens een seminar', en: 'During a seminar', fr: 'Pendant un séminaire' },
        text: {
          nl: 'Je ondersteunt de facilitator in de zaal, onthaalt deelnemers en zorgt mee voor een veilige sfeer.',
          en: 'You support the facilitator in the room, welcome participants and help create a safe atmosphere.',
          fr: 'Tu soutiens l’animateur ou l’animatrice dans la salle, tu accueilles les participants et tu contribues à un climat de confiance et de sécurité.',
        },
      },
      {
        title: { nl: 'Bij Tiener Insight', en: 'At Teen Insight', fr: 'À Teen Insight' },
        text: {
          nl: 'Als volwassen vrijwilliger begeleid je mee de tieners tijdens hun seminar.',
          en: 'As an adult volunteer, you help supervise the teenagers during their seminar.',
          fr: 'En tant que bénévole adulte, tu aides à accompagner les ados pendant leur séminaire.',
        },
      },
      {
        title: { nl: 'Achter de schermen', en: 'Behind the scenes', fr: 'En coulisses' },
        text: {
          nl: 'Je helpt met de praktische organisatie, infosessies, administratie of communicatie.',
          en: 'You help with the practical organisation, info sessions, administration or communication.',
          fr: 'Tu donnes un coup de main pour l’organisation pratique, les séances d’info, l’administration ou la communication.',
        },
      },
    ],
    ctaLabel: { nl: 'Ik wil meehelpen', en: 'I’d like to help', fr: 'Je veux aider' },
  },
  international: {
    heading: { nl: 'Internationaal', en: 'International', fr: 'International' },
    body: {
      nl: 'Insight Seminars bestaat wereldwijd. Via onderstaande links vind je de internationale organisatie en seminars in andere landen.',
      en: 'Insight Seminars exists worldwide. The links below point to the international organisation and to seminars in other countries.',
      fr: 'Insight Seminars existe dans le monde entier. Grâce aux liens ci-dessous, tu trouveras l’organisation internationale et les séminaires dans d’autres pays.',
    },
    calendarCta: { nl: 'Internationale kalender', en: 'International calendar', fr: 'Calendrier international' },
    photos: [],
    testimonials: [],
  },
  // Empty: getInternationalLinks() then falls back to settings.internationalLinks.
  internationalLinks: [],
  seo: {
    title: { nl: 'Community', en: 'Community', fr: 'Communauté' },
    description: {
      nl: 'Insight is een wereldwijde beweging. Ontdek de lokale gemeenschap in België en de bredere internationale community.',
      en: 'Insight is a worldwide movement. Discover the local community in Belgium and the wider international community.',
      fr: 'Insight est un mouvement mondial. Découvre la communauté locale en Belgique et la communauté internationale plus large.',
    },
  },
}

export const contactPage: ContactPage = {
  hero: { title: { nl: 'Contact', en: 'Contact', fr: 'Contact' }, lead: { nl: 'Heb je een vraag over een seminar, een inschrijving of Tiener Insight? Stuur ons een bericht, we helpen je graag verder.', en: 'Do you have a question about a seminar, a registration or Teen Insight? Send us a message, we are happy to help.', fr: 'Tu as une question sur un séminaire, une inscription ou Teen Insight ? Envoie-nous un message, nous t’aiderons volontiers.' } },
  sections: {
    direct: { nl: 'Rechtstreeks contact', en: 'Direct contact', fr: 'Contact direct' },
    venue: { nl: 'Waar de seminars plaatsvinden', en: 'Where the seminars take place', fr: 'Où ont lieu les séminaires' },
    follow: { nl: 'Volg ons', en: 'Follow us', fr: 'Suis-nous' },
  },
  seo: {
    title: { nl: 'Contact', en: 'Contact', fr: 'Contact' },
    description: { nl: 'Stel je vraag over seminars, inschrijvingen of Tiener Insight.', en: 'Ask your question about seminars, registrations or Teen Insight.', fr: 'Pose ta question sur les séminaires, les inscriptions ou Teen Insight.' },
  },
}

export const legalPages: LegalPage[] = [
  { kind: 'privacy', title: { nl: 'Privacyverklaring', en: 'Privacy statement', fr: 'Déclaration de confidentialité' }, version: LEGAL_DRAFT_VERSION, updatedAt: LEGAL_DRAFT_DATE, body: legalDrafts.privacy },
  { kind: 'terms', title: { nl: 'Algemene voorwaarden', en: 'Terms and conditions', fr: 'Conditions générales' }, version: LEGAL_DRAFT_VERSION, updatedAt: LEGAL_DRAFT_DATE, body: legalDrafts.terms },
  { kind: 'safeguarding', title: { nl: 'Veiligheid en gedragscode', en: 'Safeguarding and code of conduct', fr: 'Sécurité et code de conduite' }, version: LEGAL_DRAFT_VERSION, updatedAt: LEGAL_DRAFT_DATE, body: legalDrafts.safeguarding },
]

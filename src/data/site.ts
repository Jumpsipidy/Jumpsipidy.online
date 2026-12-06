import type { Lang } from '../i18n/routes';

export const SITE = {
  domain: 'https://jumpsipidy.online',
  name: 'Elijas Damarodas',
  givenName: 'Elijas',
  familyName: 'Damarodas',
  handle: 'Jumpsipidy',
  country: 'Lithuania',
  countryLt: 'Lietuva',
  githubUrl: 'https://github.com/Jumpsipidy',
  githubHandle: '@Jumpsipidy',
  tiktokUrl: 'https://tiktok.com/@jumpsipidy',
  youtubeUrl: 'https://www.youtube.com/@Jumpsipidy',
  twitchUrl: 'https://twitch.tv/jumpsipidy',
  steamUrl: 'https://steamcommunity.com/id/Jumpsipidy',
  publicEmail: 'Jumpsipidy.business@gmail.com',
  personId: 'https://jumpsipidy.online/#person',
  websiteId: 'https://jumpsipidy.online/#website',
  defaultOgImage: '/og-card.png',
} as const;

export function buildPersonSchema(lang: Lang) {
  return {
    '@type': 'Person',
    '@id': SITE.personId,
    name: SITE.name,
    givenName: SITE.givenName,
    familyName: SITE.familyName,
    alternateName: [SITE.handle, `${SITE.name} (${SITE.handle})`, 'jumpsipidy.online'],
    url: `${SITE.domain}/${lang}/`,
    mainEntityOfPage: `${SITE.domain}/${lang}/${lang === 'lt' ? 'apie' : 'about'}/`,
    email: `mailto:${SITE.publicEmail}`,
    image: `${SITE.domain}${SITE.defaultOgImage}`,
    sameAs: [
      SITE.githubUrl,
      SITE.tiktokUrl,
      SITE.youtubeUrl,
      SITE.twitchUrl,
      SITE.steamUrl,
      'https://socialinesvalandos.dev',
      'https://github.com/Jumpsipidy/jumpsipidy-tools',
      'https://aidecisionmirrortool.vercel.app',
    ],
    nationality: {
      '@type': 'Country',
      name: SITE.country,
    },
    homeLocation: {
      '@type': 'Country',
      name: lang === 'lt' ? SITE.countryLt : SITE.country,
    },
    knowsLanguage: ['lt', 'en'],
    knowsAbout: [
      'Software Development',
      'Web Applications',
      'TypeScript',
      'React',
      'TanStack Start',
      'Astro',
      'Go',
      'Terminal User Interfaces',
      'Supabase',
      'PostgreSQL Row-Level Security',
      'AI-Assisted Engineering',
    ],
    description:
      lang === 'lt'
        ? 'Elijas Damarodas (Jumpsipidy) — nepriklausomas skaitmeninių produktų kūrėjas iš Lietuvos, kuriantis žiniatinklio platformas (Socialinės Valandos), Go terminalo įrankius (jumpsipidy tools) ir DI padedamus eksperimentus.'
        : 'Elijas Damarodas (Jumpsipidy) — independent digital creator from Lithuania building web platforms (Socialinės Valandos), Go terminal tools (jumpsipidy tools), and AI-assisted software experiments.',
  };
}

export function buildWebsiteSchema(lang: Lang) {
  return {
    '@type': 'WebSite',
    '@id': SITE.websiteId,
    url: SITE.domain,
    name: `${SITE.name} (${SITE.handle})`,
    alternateName: [SITE.handle, 'jumpsipidy.online'],
    inLanguage: ['lt', 'en'],
    author: { '@id': SITE.personId },
    publisher: { '@id': SITE.personId },
    description:
      lang === 'lt'
        ? 'Oficiali Elijo Damarodo (Jumpsipidy) asmeninė svetainė: projektai, Socialinės Valandos evoliucija, eksperimentai ir užrašai.'
        : 'Official personal website of Elijas Damarodas (Jumpsipidy): software projects, Socialinės Valandos evolution, experiments, and notes.',
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE.domain}${item.path}`,
    })),
  };
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function buildFaqSchema(items: FaqEntry[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

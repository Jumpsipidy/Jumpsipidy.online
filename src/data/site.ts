import type { Lang } from '../i18n/routes';

export const SITE = {
  domain: 'https://jumpsipidy.online',
  name: 'Elijas Damarodas',
  handle: 'Jumpsipidy',
  country: 'Lithuania',
  countryLt: 'Lietuva',
  githubUrl: 'https://github.com/Jumpsipidy',
  githubHandle: '@Jumpsipidy',
  // Add a public contact email here when ready to publish one.
  publicEmail: '' as string,
  personId: 'https://jumpsipidy.online/#person',
  websiteId: 'https://jumpsipidy.online/#website',
  defaultOgImage: '/images/projects/socialines-valandos-verify.png',
} as const;

export function buildPersonSchema(lang: Lang) {
  return {
    '@type': 'Person',
    '@id': SITE.personId,
    name: SITE.name,
    alternateName: SITE.handle,
    url: `${SITE.domain}/${lang}/`,
    sameAs: [SITE.githubUrl],
    homeLocation: {
      '@type': 'Country',
      name: lang === 'lt' ? SITE.countryLt : SITE.country,
    },
    knowsLanguage: ['lt', 'en'],
    description:
      lang === 'lt'
        ? 'Elijas Damarodas (Jumpsipidy) — nepriklausomas skaitmeninių produktų kūrėjas iš Lietuvos, tyrinėjantis programinės įrangos kūrimą, žiniatinklio aplikacijas ir DI įrankiais paremtą inžineriją.'
        : 'Elijas Damarodas (Jumpsipidy) — independent digital creator from Lithuania exploring software development, web applications, and AI-assisted engineering.',
  };
}

export function buildWebsiteSchema(lang: Lang) {
  return {
    '@type': 'WebSite',
    '@id': SITE.websiteId,
    url: SITE.domain,
    name: `${SITE.name} — ${SITE.handle}`,
    alternateName: SITE.handle,
    inLanguage: ['lt', 'en'],
    publisher: { '@id': SITE.personId },
    description:
      lang === 'lt'
        ? 'Asmeninė Elijo Damarodo (Jumpsipidy) svetainė: projektai, eksperimentai ir užrašai apie programinės įrangos kūrimą.'
        : 'Personal website of Elijas Damarodas (Jumpsipidy): software projects, technical experiments, and development notes.',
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

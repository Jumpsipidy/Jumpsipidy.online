export type Lang = 'lt' | 'en';

export interface RoutePair {
  lt: string;
  en: string;
}

export const STATIC_ROUTES: Record<string, RoutePair> = {
  home: { lt: '/lt/', en: '/en/' },
  about: { lt: '/lt/apie/', en: '/en/about/' },
  projects: { lt: '/lt/projektai/', en: '/en/projects/' },
  experiments: { lt: '/lt/eksperimentai/', en: '/en/experiments/' },
  now: { lt: '/lt/dabar/', en: '/en/now/' },
  uses: { lt: '/lt/irankiai/', en: '/en/uses/' },
  journal: { lt: '/lt/zurnalas/', en: '/en/journal/' },
  contact: { lt: '/lt/kontaktai/', en: '/en/contact/' },
};

export const PROJECT_ROUTES: Record<string, RoutePair> = {
  'socialines-valandos': {
    lt: '/lt/projektai/socialines-valandos/',
    en: '/en/projects/socialines-valandos/',
  },
  'jumpsipidy-tools': {
    lt: '/lt/projektai/jumpsipidy-tools/',
    en: '/en/projects/jumpsipidy-tools/',
  },
};

export const JOURNAL_ROUTES: Record<string, RoutePair> = {
  'starting-fresh': {
    lt: '/lt/zurnalas/nauja-pradzia-jumpsipidy-online/',
    en: '/en/journal/starting-fresh-jumpsipidy-online/',
  },
  'ai-assisted-engineering': {
    lt: '/lt/zurnalas/atviras-poziuris-i-di-kurima/',
    en: '/en/journal/working-openly-with-ai-tools/',
  },
};

const ALL_PAIRS: RoutePair[] = [
  ...Object.values(STATIC_ROUTES),
  ...Object.values(PROJECT_ROUTES),
  ...Object.values(JOURNAL_ROUTES),
];

function normalizePath(path: string): string {
  if (!path.startsWith('/')) path = `/${path}`;
  return path.endsWith('/') ? path : `${path}/`;
}

export function getAlternatePath(currentPath: string, targetLang: Lang): string {
  const normalized = normalizePath(currentPath);
  const match = ALL_PAIRS.find((pair) => pair.lt === normalized || pair.en === normalized);
  if (match) {
    return match[targetLang];
  }
  return STATIC_ROUTES.home[targetLang];
}

export function getRoutePair(currentPath: string): RoutePair {
  const normalized = normalizePath(currentPath);
  const match = ALL_PAIRS.find((pair) => pair.lt === normalized || pair.en === normalized);
  return match ?? STATIC_ROUTES.home;
}

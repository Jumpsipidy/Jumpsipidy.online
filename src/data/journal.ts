import type { Lang } from '../i18n/routes';
import { JOURNAL_ROUTES } from '../i18n/routes';

export interface JournalArticle {
  id: 'starting-fresh' | 'ai-assisted-engineering';
  publishedIso: string;
  publishedDisplay: Record<Lang, string>;
  readingMinutes: number;
  metaTitle: Record<Lang, string>;
  title: Record<Lang, string>;
  excerpt: Record<Lang, string>;
  tags: Record<Lang, string[]>;
  sections: Record<
    Lang,
    {
      heading?: string;
      paragraphs: string[];
    }[]
  >;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'starting-fresh',
    publishedIso: '2026-12-06',
    publishedDisplay: {
      lt: '2026 m. gruodžio 6 d.',
      en: 'December 6, 2026',
    },
    readingMinutes: 3,
    metaTitle: {
      lt: 'Nauja pradžia: jumpsipidy.online | Elijas Damarodas',
      en: 'Starting fresh with jumpsipidy.online | Jumpsipidy',
    },
    title: {
      lt: 'Nauja pradžia: kodėl išvaliau seną repozitoriją ir sukūriau naują jumpsipidy.online',
      en: 'Starting fresh: why I cleared the old repo and rebuilt jumpsipidy.online',
    },
    excerpt: {
      lt: 'Kodėl pradėjau nuo tuščio lapo, atskyriau eksperimentus ir sukūriau dvikalbę asmeninę svetainę, kuri augs kartu su manimi.',
      en: 'Why I wiped a legacy repository, separated real projects from rough prototypes, and built a bilingual personal site designed to grow over time.',
    },
    tags: {
      lt: ['Svetainė', 'Architektūra', 'Asmeninė tapatybė'],
      en: ['Website', 'Architecture', 'Identity'],
    },
    sections: {
      lt: [
        {
          paragraphs: [
            'Iki šiol „Jumpsipidy.online“ repozitorijoje gulėjo senas „Android“ apvalkalo projektas, kuris nebeatspindėjo to, ką iš tikrųjų kuriu šiandien. Užuot bandžius ant viršaus lipdyti dar vieną laikiną puslapį, nusprendžiau išvalyti pagrindinę šaką ir pradėti švariai.',
            'Šios svetainės tikslas paprastas: sukurti vieną aiškią, patikimą vietą internete, kurioje Elijas Damarodas ir Jumpsipidy yra susieti į nuoseklią tapatybę — tiek lietuvių, tiek anglų kalbomis.',
          ],
        },
        {
          heading: 'Sąžiningumas vietoj dirbtinio įvaizdžio',
          paragraphs: [
            'Daug asmeninių programuotojų svetainių šiandien atrodo vienodai ir dažnai bando pavaizduoti daugiau patirties, nei jos iš tikrųjų yra. Aš pasirinkau priešingą kryptį: rodyti tik realius projektus, kurių kodą ar veikiančią versiją galima patikrinti, ir aiškiai atskirti eksperimentus nuo brandesnių darbų.',
            'Todėl svetainėje atsirado atskiros skiltys „Projektai“ ir „Eksperimentai“. Ne kiekvienas bandymas turi tapti baigtu produktu, bet kiekvienas jų parodo, kuo domiuosi ir ko mokausi.',
          ],
        },
        {
          heading: 'Techninis pagrindas augimui',
          paragraphs: [
            'Svetainė sukurta kaip statinė „Astro“ aplikacija be perteklinių bibliotekų. Kiekvienas puslapis turi atskirą lietuvišką ir anglišką versiją su tinkamais kanoniniais ir hreflang žymėjimais, struktūrizuotais duomenimis bei atskirtais turinio failais, kad ateityje pridėti naują projektą ar įrašą būtų paprasta.',
          ],
        },
      ],
      en: [
        {
          paragraphs: [
            'Until now, the Jumpsipidy.online repository held an old Android wrapper project that no longer represented what I actually build. Instead of patching another temporary page on top, I cleared the main branch and started from a clean slate.',
            'The goal of this site is straightforward: build one clear, durable place on the web that connects Elijas Damarodas and Jumpsipidy into a consistent identity in both Lithuanian and English.',
          ],
        },
        {
          heading: 'Honesty over inflated positioning',
          paragraphs: [
            'Too many personal developer sites fall into the same template and exaggerate experience, metrics, or polish. I wanted the opposite: show only real work that visitors can inspect, and draw a clear line between substantial projects and rough experiments.',
            'That is why Projects and Experiments live in separate sections. Not every idea needs to become a finished product to be worth documenting, as long as its actual state is stated plainly.',
          ],
        },
        {
          heading: 'Built to grow cleanly',
          paragraphs: [
            'The site runs on static Astro output with minimal client-side JavaScript. Every route has a matched Lithuanian and English counterpart with proper canonicals, hreflang links, structured data, and separated data files so adding future projects and journal notes stays effortless.',
          ],
        },
      ],
    },
  },
  {
    id: 'ai-assisted-engineering',
    publishedIso: '2026-12-06',
    publishedDisplay: {
      lt: '2026 m. gruodžio 6 d.',
      en: 'December 6, 2026',
    },
    readingMinutes: 3,
    metaTitle: {
      lt: 'Atviras požiūris į DI kūrimą | Elijas Damarodas',
      en: 'Working openly with AI tools | Elijas Damarodas',
    },
    title: {
      lt: 'Atviras požiūris į kūrimą su DI įrankiais',
      en: 'Working openly with AI-assisted engineering',
    },
    excerpt: {
      lt: 'Kodėl neslepiu, kad naudoju DI įrankius projektuose, kur jie realiai padeda ir kur vis tiek būtinas žmogaus supratimas.',
      en: 'Why I am transparent about using AI tools across my projects, where they genuinely help, and where hands-on understanding still decides everything.',
    },
    tags: {
      lt: ['DI įrankiai', 'Mokymasis', 'Inžinerija'],
      en: ['AI Tools', 'Learning', 'Engineering'],
    },
    sections: {
      lt: [
        {
          paragraphs: [
            'Kuriant šiuolaikinius skaitmeninius produktus DI įrankiai tapo kasdiene darbo dalimi. Jie leidžia greičiau išbandyti sąsajos idėjas, pasitikrinti sintaksę ar paruošti pirminę struktūrą.',
            'Vis dėlto man atrodo nesąžininga apsimesti, kad kiekviena eilutė buvo parašyta be jokios pagalbos — taip pat, kaip būtų naivu manyti, kad vien sugeneruoto kodo užtenka patikimam produktui.',
          ],
        },
        {
          heading: 'Kur DI padeda, o kur tenka gilintis pačiam',
          paragraphs: [
            'Visuose savo projektuose naudoju DI pagalbą — pavyzdžiui, „Claude“ aktyviai padėjo kuriant „AI Decision Mirror“ prototipą, o DI įrankiai smarkiai paspartino tiek „Socialinės Valandos“ evoliuciją iki v2.9.0 (socialinesvalandos.dev), tiek „jumpsipidy tools“ kūrimą.',
            'Vis dėlto praktikoje greitai paaiškėja tikroji riba: DI puikiai padeda kurti ekranus ir greitai išbandyti naujas idėjas, tačiau teisingos „Supabase“ RLS prieigos taisyklės, kas 30 sekundžių besikeičiantys QR kodai, HMAC-SHA256 sertifikatų patikra ir sprendimas pilnai perprojektuoti sąsają reikalauja žmogaus supratimo ir atsakomybės.',
          ],
        },
      ],
      en: [
        {
          paragraphs: [
            'AI tools have become a regular part of building modern software. They make it much faster to explore UI ideas, scaffold structures, and test approaches that would otherwise take far longer to reach.',
            'At the same time, pretending every line was typed manually feels dishonest — just as assuming generated code is automatically production-ready is unrealistic.',
          ],
        },
        {
          heading: 'Where AI helps, and where understanding takes over',
          paragraphs: [
            'I use AI assistance across all of my projects — including Claude while building AI Decision Mirror, and AI coding workflows across Socialinės Valandos (all the way to socialinesvalandos.dev v2.9.0) and jumpsipidy tools.',
            'In practice, the boundary becomes obvious fast: AI accelerates layouts, prototypes, and full redesigns, while getting Supabase Row-Level Security right, building 30-second rotating QR verification, validating HMAC-SHA256 certificates, and verifying the finished product in real browsers still demand direct human understanding and ownership.',
          ],
        },
      ],
    },
  },
];

export function getJournalArticleById(id: JournalArticle['id']): JournalArticle {
  const found = JOURNAL_ARTICLES.find((a) => a.id === id);
  if (!found) {
    throw new Error(`Unknown article id: ${id}`);
  }
  return found;
}

export function getJournalUrl(id: JournalArticle['id'], lang: Lang): string {
  return JOURNAL_ROUTES[id][lang];
}

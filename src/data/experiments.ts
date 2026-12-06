import type { Lang } from '../i18n/routes';

export interface ExperimentItem {
  id: string;
  status: 'experiment' | 'wip';
  year: string;
  title: Record<Lang, string>;
  kind: Record<Lang, string>;
  summary: Record<Lang, string>;
  whatItExplores: Record<Lang, string>;
  aiNote: Record<Lang, string>;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  image?: {
    src: string;
    width: number;
    height: number;
    alt: Record<Lang, string>;
  };
}

export const EXPERIMENTS: ExperimentItem[] = [
  {
    id: 'ai-decision-mirror',
    status: 'experiment',
    year: '2026',
    title: {
      lt: 'AI Decision Mirror (future-echoes)',
      en: 'AI Decision Mirror (future-echoes)',
    },
    kind: {
      lt: 'Veikiantis žiniatinklio prototipas',
      en: 'Working web prototype',
    },
    summary: {
      lt: 'Interaktyvus eksperimentas, kuriame įvedus svarstomą sprendimą pateikiami trys skirtingi požiūrio taškai — DI, žmogaus ir ateities pasekmių.',
      en: 'An interactive web prototype where you enter a decision you are weighing and see it reflected through three lenses: AI, human, and future consequence.',
    },
    whatItExplores: {
      lt: 'Tirta struktūruotų DI atsakymų srautų sąsaja su „Vercel AI SDK“ („Groq“) ir koncentruota konsolės stiliaus įvestimi.',
      en: 'Explored structured LLM reflection flows with Vercel AI SDK (Groq) behind a focused single-prompt console interface.',
    },
    aiNote: {
      lt: 'Sukurta aktyviai pasitelkiant „Claude“ ir DI programavimo pagalbą prototipavimui bei sąsajos iteracijoms.',
      en: 'Built using AI assistance including Claude for architecture, copy iteration, and rapid UI prototyping.',
    },
    stack: ['TanStack Start', 'React', 'TypeScript', 'Tailwind CSS v4', 'Vercel AI SDK (Groq)', 'Built with Claude'],
    liveUrl: 'https://aidecisionmirrortool.vercel.app',
    repoUrl: 'https://github.com/Jumpsipidy/future-echoes',
    image: {
      src: '/images/projects/ai-decision-mirror.png',
      width: 1440,
      height: 900,
      alt: {
        lt: 'AI Decision Mirror prototipo sąsaja su klausimo įvesties laukeliu ir mygtuku Reflect',
        en: 'AI Decision Mirror prototype interface with decision prompt input and Reflect action',
      },
    },
  },
  {
    id: 'oversight-the-watch-tower',
    status: 'wip',
    year: '2026',
    title: {
      lt: 'Oversight: The Watch Tower',
      en: 'Oversight: The Watch Tower',
    },
    kind: {
      lt: 'Kuriamas žaidimo prototipas (privati repozitorija)',
      en: 'In-progress game prototype (private repository)',
    },
    summary: {
      lt: 'PSX estetikos siaubo žaidimo prototipas, kuriamas su „Unity 6“ ir „Universal Render Pipeline“ (URP).',
      en: 'An atmospheric PSX-inspired horror game prototype being developed in Unity 6 with the Universal Render Pipeline (URP).',
    },
    whatItExplores: {
      lt: 'Retro stiliaus 3D atvaizdavimas, apšvietimo ir rūko atmosfera, žaidimo mechanikų prototipavimas C# kalba.',
      en: 'Retro low-poly rendering, atmospheric fog and lighting, and first-person horror mechanics in C#.',
    },
    aiNote: {
      lt: 'Kuriant C# sistemas ir šešėliavimo konfigūracijas pasitelkiama DI pagalba.',
      en: 'Uses AI assistance for C# system prototyping, shader tuning, and technical debugging.',
    },
    stack: ['Unity 6', 'URP', 'C#'],
  },
  {
    id: 'animation-thingy',
    status: 'experiment',
    year: '2026',
    title: {
      lt: 'Animation Thingy',
      en: 'Animation Thingy',
    },
    kind: {
      lt: 'Techninis bandymas',
      en: 'Technical sandbox',
    },
    summary: {
      lt: 'Nedidelis „TypeScript“ judesio ir animacijų eksperimentas, skirtas išbandyti interaktyvius perėjimus naršyklėje.',
      en: 'A small TypeScript sandbox created to test interactive web motion and browser animation patterns.',
    },
    whatItExplores: {
      lt: 'Animacijų laiko kreivės, komponentų perėjimai ir sklandus atvaizdavimas naršyklėje.',
      en: 'Motion timing, component transitions, and smooth rendering experiments in the browser.',
    },
    aiNote: {
      lt: 'DI pagalba naudota greitiems judesio eksperimentams ir kodo struktūrai.',
      en: 'Built with AI-assisted iteration to quickly test motion ideas.',
    },
    stack: ['TypeScript', 'pnpm workspace'],
    repoUrl: 'https://github.com/Jumpsipidy/animation-thingy',
  },
];

import type { Lang } from '../i18n/routes';
import { PROJECT_ROUTES } from '../i18n/routes';

export type ProjectCategory = 'web' | 'cli';
export type ProjectStatus = 'active' | 'wip';

export interface ProjectScreenshot {
  src: string;
  width: number;
  height: number;
  label?: Record<Lang, string>;
  alt: Record<Lang, string>;
}

export interface EvolutionStage {
  id: string;
  step: string;
  url: string;
  title: Record<Lang, string>;
  era: Record<Lang, string>;
  summary: Record<Lang, string>;
  changes: Record<Lang, string[]>;
  image: ProjectScreenshot;
}

export interface ProjectItem {
  id: 'socialines-valandos' | 'jumpsipidy-tools';
  slug: string;
  category: ProjectCategory;
  status: ProjectStatus;
  year: string;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  summary: Record<Lang, string>;
  role: Record<Lang, string>;
  liveUrl?: string;
  repoUrl?: string;
  privateRepoNote?: Record<Lang, string>;
  cover: ProjectScreenshot;
  screenshots: ProjectScreenshot[];
  evolution?: EvolutionStage[];
  technologies: string[];
  caseStudy: Record<
    Lang,
    {
      overview: string[];
      problem: string[];
      concept: string[];
      process: string[];
      features: string[];
      challenges: string[];
      statusText: string;
      learned: string[];
    }
  >;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'socialines-valandos',
    slug: 'socialines-valandos',
    category: 'web',
    status: 'active',
    year: '2026',
    title: {
      lt: 'Socialinės Valandos',
      en: 'Socialinės Valandos',
    },
    subtitle: {
      lt: 'Mokyklų socialinių valandų platforma su 30 sek. QR patvirtinimu, žemėlapiu ir HMAC-SHA256 PDF pažymėjimais (v2.9.0)',
      en: 'School volunteer hours platform with 30-second rotating QR check-ins, interactive map, and HMAC-SHA256 PDF certificates (v2.9.0)',
    },
    summary: {
      lt: 'Veikianti platforma adresu socialinesvalandos.dev, jungianti moksleivius, organizacijas ir mokyklas — nuo pradinio tamsaus prototipo išaugusi iki šviesios, greitos v2.9.0 sistemos.',
      en: 'Live platform at socialinesvalandos.dev uniting students, organizations, and schools — evolved from an early dark prototype into the clean v2.9.0 production system.',
    },
    role: {
      lt: 'Kūrėjas, produkto architektūra ir DI padedamas vystymas',
      en: 'Creator, product architecture, and AI-assisted development',
    },
    liveUrl: 'https://socialinesvalandos.dev',
    privateRepoNote: {
      lt: 'Gamybinis v2.9.0 kodas privatus (mokinių duomenų ir saugumo apsauga)',
      en: 'Production v2.9.0 codebase kept private (student privacy & security)',
    },
    cover: {
      src: '/images/projects/socialines-valandos-v3-home.png',
      width: 1440,
      height: 900,
      alt: {
        lt: 'Socialinės Valandos v2.9.0 pagrindinis puslapis adresu socialinesvalandos.dev su antrašte „Daugiau valandų, mažiau popieriaus.“',
        en: 'Socialinės Valandos v2.9.0 homepage at socialinesvalandos.dev featuring the redesigned light interface',
      },
    },
    evolution: [
      {
        id: 'v1',
        step: '01',
        url: 'https://remix-of-social-hours-hub.vercel.app/',
        title: {
          lt: 'Pirmasis etapas — Tamsi beta pradžia',
          en: 'Stage 01 — First dark beta concept',
        },
        era: {
          lt: 'Pirma versija',
          en: 'First version',
        },
        summary: {
          lt: 'Pradinis viešas prototipas su tamsiu fonu, ryškia serif tipo antrašte „Kiekviena valanda — žingsnis pokyčio link“ ir pirmaisiais bendruomenės pristatymo blokais.',
          en: 'The original dark-mode beta prototype establishing the core idea, school-code registration concept, and landing narrative.',
        },
        changes: {
          lt: [
            'Tamsus redakcinis dizainas su dideliu hero ir beta pranešimo juosta.',
            'Pirmieji vaidmenų (mokiniai, organizacijos, mokyklos) pristatymai ir DUK.',
            'Pagrindinė registracijos su mokyklos kodu ir QR idėja.',
          ],
          en: [
            'Dark landing layout with serif hero typography and beta status banner.',
            'Initial role overview for students, organizations, and schools.',
            'Early school-code registration and QR verification concept.',
          ],
        },
        image: {
          src: '/images/projects/socialines-valandos-v1.png',
          width: 1440,
          height: 900,
          alt: {
            lt: 'Pirmoji Socialinės Valandos versija (remix-of-social-hours-hub.vercel.app) su tamsia tema',
            en: 'First version of Socialinės Valandos at remix-of-social-hours-hub.vercel.app with dark theme',
          },
        },
      },
      {
        id: 'v2',
        step: '02',
        url: 'https://remix-of-social-hours-hub-c71baef8.vercel.app/',
        title: {
          lt: 'Antrasis etapas — Funkcinė tamsi sistema',
          en: 'Stage 02 — Functional dark system',
        },
        era: {
          lt: 'Tarpinė versija',
          en: 'Intermediate build',
        },
        summary: {
          lt: 'Išplėstas užduočių katalogas su miesto, kategorijų ir žymų filtrais, vieša sertifikato patikros sąsaja bei pirmąja „SOCI GUARD“ apsaugos versija.',
          en: 'Expanded into a working multi-role app with city/tag task filtering, the first public HMAC verification view, and early SOCI GUARD bot protection.',
        },
        changes: {
          lt: [
            'Užduočių ir organizacijų paieška su žymomis ir pasiūlymų modalu.',
            'Viešas SV-XXXX-XXXX-XXXX sertifikato patikros puslapis.',
            'Pirmieji klaidų pranešimų, slapukų ir „SOCI GUARD“ apsaugos mechanizmai.',
          ],
          en: [
            'Filterable tasks and organizations catalog with custom reservation proposals.',
            'First public SV-XXXX-XXXX-XXXX certificate verification screen.',
            'Early bug report widget, cookie controls, and SOCI GUARD protection.',
          ],
        },
        image: {
          src: '/images/projects/socialines-valandos-v2-tasks.png',
          width: 1440,
          height: 900,
          alt: {
            lt: 'Antroji Socialinės Valandos versija su tamsiu užduočių katalogu ir žymų filtrais',
            en: 'Second iteration of Socialinės Valandos showing the dark-navy task catalog and tag filters',
          },
        },
      },
      {
        id: 'v3',
        step: '03',
        url: 'https://socialinesvalandos.dev',
        title: {
          lt: 'Dabartinė versija — socialinesvalandos.dev (v2.9.0)',
          en: 'Stage 03 — Production now at socialinesvalandos.dev (v2.9.0)',
        },
        era: {
          lt: 'Dabar',
          en: 'Now',
        },
        summary: {
          lt: 'Visiškas dizaino ir architektūros šuolis į šviesią, aiškią, greitą sistemą su interaktyviu veiklų žemėlapiu, kas 30 sek. besikeičiančiu QR kodu, ⌘K paieška ir atnaujintu organizacijos skydeliu.',
          en: 'Complete visual and architectural leap to a luminous, fast light-mode interface with an interactive task map, 30-second rotating QR codes, ⌘K command palette, and rebuilt dashboards.',
        },
        changes: {
          lt: [
            'Naujas šviesus sąsajos dizainas („Daugiau valandų, mažiau popieriaus.“) ir ⌘K greitoji paieška.',
            'Interaktyvus Lietuvos veiklų žemėlapis su rikiavimu „Arčiausiai manęs“ ir laiko filtrais.',
            'Kas 30 sekundžių besikeičiantys QR kodai, organizacijos analitikos skydelis, Privatumo centras, Būsenos puslapis ir „SV Guard 3.0“.',
          ],
          en: [
            'Full light-mode product redesign with crisp hierarchy and ⌘K global command search.',
            'Interactive Lithuania activity map with proximity sorting, date chips, and category filters.',
            '30-second rotating QR check-in codes, rebuilt organization analytics dashboard, Privacy Center, System Status, and SV Guard 3.0.',
          ],
        },
        image: {
          src: '/images/projects/socialines-valandos-v3-home.png',
          width: 1440,
          height: 900,
          alt: {
            lt: 'Dabartinė Socialinės Valandos v2.9.0 svetainė adresu socialinesvalandos.dev',
            en: 'Current Socialinės Valandos v2.9.0 production homepage at socialinesvalandos.dev',
          },
        },
      },
    ],
    screenshots: [
      {
        src: '/images/projects/socialines-valandos-v3-home.png',
        width: 1440,
        height: 900,
        label: { lt: 'Pagrindinis puslapis (v2.9.0)', en: 'Production homepage (v2.9.0)' },
        alt: {
          lt: 'Socialinės Valandos v2.9.0 pagrindinis puslapis adresu socialinesvalandos.dev',
          en: 'Socialinės Valandos v2.9.0 homepage at socialinesvalandos.dev',
        },
      },
      {
        src: '/images/projects/socialines-valandos-v3-tasks-real.webp',
        width: 1600,
        height: 1000,
        label: { lt: 'Veiklų sąrašas ir interaktyvus žemėlapis', en: 'Activities & interactive map' },
        alt: {
          lt: 'Socialinės Valandos v2.9.0 veiklų paieška su interaktyviu Lietuvos žemėlapiu ir filtrais',
          en: 'Socialinės Valandos v2.9.0 activity discovery view with interactive map and filters',
        },
      },
      {
        src: '/images/projects/socialines-valandos-v3-org-real.webp',
        width: 1600,
        height: 1000,
        label: { lt: 'Organizacijos valdymo skydelis ir QR patvirtinimas', en: 'Organization dashboard & QR check-in' },
        alt: {
          lt: 'Socialinės Valandos v2.9.0 organizacijos valdymo skydelis su rezervacijomis, QR skenavimu ir 30 dienų grafiku',
          en: 'Socialinės Valandos v2.9.0 organization dashboard showing reservations, QR check-in, and 30-day hours chart',
        },
      },
      {
        src: '/images/projects/socialines-valandos-v3-verify.png',
        width: 1440,
        height: 900,
        label: { lt: 'HMAC-SHA256 pažymėjimo patikros terminalas', en: 'HMAC-SHA256 certificate verification terminal' },
        alt: {
          lt: 'Socialinės Valandos v2.9.0 pažymėjimo autentiškumo patikros terminalas adresu socialinesvalandos.dev/verify',
          en: 'Socialinės Valandos v2.9.0 certificate verification terminal at socialinesvalandos.dev/verify',
        },
      },
    ],
    technologies: [
      'TanStack Start',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Supabase (PostgreSQL + RLS)',
      'HMAC-SHA256 / pdf-lib',
      '30s Rotating QR',
      'Leaflet Map',
      'Recharts',
      'SV Guard 3.0',
      'Zod',
      'Vercel',
    ],
    caseStudy: {
      lt: {
        overview: [
          '„Socialinės Valandos“ (socialinesvalandos.dev) yra aktyviai vystoma platforma Lietuvos mokykloms, moksleiviams ir savanorystės organizacijoms. Ji sujungia tris šalis į vieną realiu laiku sinchronizuotą sistemą — nuo veiklos paieškos žemėlapyje iki kriptografiškai pasirašyto PDF pažymėjimo.',
          'Nuo pirmojo tamsaus prototipo (remix-of-social-hours-hub.vercel.app) iki naujausios v2.9.0 versijos adresu socialinesvalandos.dev projektas perėjo tris ryškius architektūros ir dizaino etapus.',
        ],
        problem: [
          'Daugelyje mokyklų socialinių valandų apskaita vis dar remiasi popieriniais lapais, parašų rinkimu ir atskiromis lentelėmis. Mokiniams sudėtinga rasti patikimas veiklas netoliese, o mokykloms ir organizacijoms — patikrinti, ar valandos tikros.',
          'Statinius popierinius ar paprastus PDF pažymėjimus lengva suklastoti, o nepilnamečių duomenų tvarkymas reikalauja itin aiškios prieigos kontrolės ir privatumo ribų.',
        ],
        concept: [
          '„Trys žmonės. Vienas skaičius.“ — mokinys, organizacija ir mokykla mato tą patį patvirtintą rezultatą realiu laiku. Atvykimas patvirtinamas kas 30 sekundžių besikeičiančiu QR kodu (kad jo nebūtų galima nufotografuoti ir persiųsti), o PDF pažymėjimas tikrinamas tiesiogiai duomenų bazėje per HMAC-SHA256 patikros terminalą.',
        ],
        process: [
          'Projektas vystomas iteraciniu būdu naudojant DI pagalbą (įskaitant greitą sąsajos prototipavimą ir kodo generavimą) kartu su savarankiška produkto architektūra, duomenų bazės RLS taisyklėmis, saugumo apsauga ir realių klaidų taisymu.',
          'Pastarojoje v2.9.0 kartoje sąmoningai atsisakyta sunkaus tamsaus fono: visa platforma perprojektuota į šviesią, skaidrią, mokyklų kasdienybei pritaikytą sąsają su greitąja ⌘K paieška ir veiklų žemėlapiu.',
        ],
        features: [
          'Visiškai atnaujinta v2.9.0 šviesi vartotojo sąsaja su ⌘K komandų paieška, tamsios/šviesios temos pasirinkimu ir viešu sistemos būsenos puslapiu.',
          'Interaktyvus veiklų žemėlapis (Leaflet) su filtrais pagal datą („Šiandien“, „Rytoj“, „Šį savaitgalį“), kategorijas, miestą ir nuotolį („Arčiausiai manęs“).',
          'Kas 30 sekundžių besikeičiantys QR įsiregistravimo kodai, apsaugantys nuo kodo nufotografavimo ir perdavimo kitam asmeniui.',
          'Organizacijos valdymo skydelis su laukiančių rezervacijų tvirtinimu, QR atvykimo skenavimu, valandų įskaitymu ir 30 dienų analitikos grafiku.',
          'HMAC-SHA256 pažymėjimų patikros terminalas (/verify), realiu laiku lyginantis PDF duomenis su duomenų baze ir rodantis tiek išdavimo metu turėtas valandas, tiek dabartinį likutį.',
          'Griežta Supabase Row-Level Security (RLS) prieiga pagal roles, Privatumo centras ir nuosava „SV Guard 3.0“ apsauga nuo automatizuoto piktnaudžiavimo.',
        ],
        challenges: [
          'Atsisakyti per daug „efektingo“ tamsaus prototipo ir viską perprojektuoti į patikimą, kasdien mokykloms patogią šviesią sistemą.',
          'Užtikrinti tikrą saugumą serverio ir duomenų bazės pusėje (RLS taisyklės, dinamiški 30 sek. QR kodai, HMAC-SHA256 parašai, SV Guard 3.0), kad jokių valandų nebūtų galima suklastoti kliento pusėje.',
          'Subalansuoti greitą DI padedamą iteravimą su švariu, prižiūrimu kodu ir realiu našumu mobiliuosiuose įrenginiuose.',
        ],
        statusText:
          'Aktyviai veikianti ir nuolat tobulinama v2.9.0 versija adresu socialinesvalandos.dev. Senesnė vieša GitHub repozitorija atspindi ankstesnę kartą, o dabartinė gamybinė versija vystoma toliau.',
        learned: [
          'Kiek daug produktui duoda drąsa pilnai perprojektuoti sąsają po realių bandymų — nuo tamsios beta versijos iki aiškios šviesios v2.9.0 sistemos.',
          'Kaip sujungti kriptografinį pasirašymą (HMAC-SHA256), laikinus 30 sek. QR kodus ir PostgreSQL RLS į vieną patikimą saugumo grandinę.',
          'Kad DI įrankiai stipriai pagreitina kūrimą, bet tikras produktas atsiranda tik nuosekliai testuojant, taisant ir tobulinant kiekvieną detalę.',
        ],
      },
      en: {
        overview: [
          'Socialinės Valandos (socialinesvalandos.dev) is a live web platform for Lithuanian schools, students, and volunteer organizations. It keeps students, schools, and host organizations synchronized around a single verified hour count — from map-based discovery to HMAC-SHA256 signed PDF certificates.',
          'Across three distinct iterations — from the early dark prototype (remix-of-social-hours-hub.vercel.app) through the intermediate dark system to the current v2.9.0 production release at socialinesvalandos.dev — the platform evolved dramatically in both usability and security.',
        ],
        problem: [
          'Many schools still track mandatory volunteer hours with paper sheets and manual signatures. Students lack an easy way to find nearby opportunities, while teachers and organizations have no fast way to verify authenticity.',
          'Static paper or plain PDF certificates are easy to tamper with, and handling student records demands strict role-based data boundaries and privacy.',
        ],
        concept: [
          '“Three roles. One number.” Students, organizations, and schools see the exact same verified hours in real time. On-site attendance is confirmed with QR codes that rotate every 30 seconds so screenshots cannot be shared, and PDF certificates verify live against the database via the HMAC-SHA256 terminal.',
        ],
        process: [
          'Built iteratively with AI assistance across UI prototyping and engineering, paired with hands-on product direction, Supabase RLS architecture, anti-abuse engineering, and continuous debugging.',
          'For v2.9.0, I intentionally moved away from the earlier dark prototype and redesigned the entire platform into a crisp, high-trust light interface with a ⌘K command bar, interactive task map, and dedicated organization workflows.',
        ],
        features: [
          'Redesigned v2.9.0 light-mode interface (“Daugiau valandų, mažiau popieriaus.”) with global ⌘K search, theme switcher, and live System Status page.',
          'Interactive Leaflet activity map of Lithuania with quick date chips (Today, Tomorrow, This weekend), category filters, and proximity sorting.',
          '30-second rotating QR check-in codes preventing screenshot sharing or proxy check-ins.',
          'Organization dashboard featuring pending reservation approvals, QR attendance scanning, hour confirmation, and 30-day analytics charts.',
          'Real-time HMAC-SHA256 certificate verification terminal (/verify) comparing issued hours against live database records and flagging revoked certificates.',
          'Strict Supabase Row-Level Security (RLS), Privacy Center, and custom SV Guard 3.0 anti-bot protection.',
        ],
        challenges: [
          'Having the discipline to redesign the UI from the ground up — moving from a moody dark beta to a clear, school-ready light product.',
          'Enforcing tamper resistance at the server and database layer (RLS policies, 30-second rotating QR codes, HMAC-SHA256 signatures, and SV Guard 3.0).',
          'Balancing rapid AI-assisted iteration with maintainable architecture and mobile responsiveness.',
        ],
        statusText:
          'Live and actively evolving at socialinesvalandos.dev (currently v2.9.0). The older public GitHub repository reflects an earlier stage, while ongoing development continues on the production codebase.',
        learned: [
          'How much clearer a product becomes when you rebuild the interface around real workflows instead of clinging to your first prototype.',
          'How cryptographic signing (HMAC-SHA256), time-bound 30-second QR codes, and PostgreSQL RLS work together in practice.',
          'That AI assistance multiplies iteration speed, while product judgment, security verification, and polish remain deeply human work.',
        ],
      },
    },
  },
  {
    id: 'jumpsipidy-tools',
    slug: 'jumpsipidy-tools',
    category: 'cli',
    status: 'active',
    year: '2026',
    title: {
      lt: 'jumpsipidy tools',
      en: 'jumpsipidy tools',
    },
    subtitle: {
      lt: 'Vienos komandos animuota terminalo sąsaja naujam „Windows“ arba „Linux“ kompiuteriui paruošti',
      en: 'One-command animated terminal UI for installing apps and applying tweaks on Windows and Linux',
    },
    summary: {
      lt: '„Go“ ir „Bubbletea“ pagrindu sukurtas kryžminis terminalo įrankis (su DI pagalba), leidžiantis įdiegti iki 240 naujausių programų su automatiniais atsarginiais diegimo būdais.',
      en: 'A cross-platform Go and Bubbletea TUI (built with AI assistance) that installs up to 240 curated apps with automatic package-manager fallbacks, tweaks, and dry-run previews.',
    },
    role: {
      lt: 'Kūrėjas ir prižiūrėtojas (atviras kodas, su DI pagalba)',
      en: 'Creator and maintainer (open source, AI-assisted)',
    },
    repoUrl: 'https://github.com/Jumpsipidy/jumpsipidy-tools',
    cover: {
      src: '/images/projects/jumpsipidy-tools-preview.png',
      width: 1200,
      height: 840,
      alt: {
        lt: 'jumpsipidy tools terminalo sąsajos ekranas su dry-run režimu ir pasirinktų diegimų sąrašu',
        en: 'jumpsipidy tools terminal UI showing a dry-run confirmation dialog for selected installations',
      },
    },
    screenshots: [
      {
        src: '/images/projects/jumpsipidy-tools-apps.gif',
        width: 1200,
        height: 840,
        label: { lt: 'Programų pasirinkimas ir diegimo eiga', en: 'App catalog & live install flow' },
        alt: {
          lt: 'jumpsipidy tools animuota programų pasirinkimo, paieškos ir diegimo eiga',
          en: 'jumpsipidy tools animated demo showing app selection, search, and live installation progress',
        },
      },
      {
        src: '/images/projects/jumpsipidy-tools-boot.gif',
        width: 1200,
        height: 840,
        label: { lt: 'Paleidimo ir sistemos atpažinimo animacija', en: 'Boot sequence & hardware detection' },
        alt: {
          lt: 'jumpsipidy tools paleidimo animacija su operacinės sistemos ir aparatinės įrangos atpažinimu',
          en: 'jumpsipidy tools boot sequence with logo animation and automatic OS/hardware detection',
        },
      },
    ],
    technologies: [
      'Go',
      'Bubbletea (TUI)',
      'PowerShell',
      'Bash',
      'winget',
      'Chocolatey',
      'Flathub / Flatpak',
      'apt / dnf / pacman / zypper',
      'AUR / AppImage / rpm-ostree',
    ],
    caseStudy: {
      lt: {
        overview: [
          '„jumpsipidy tools“ yra atvirojo kodo terminalo programa, parašyta „Go“ kalba su „Bubbletea“ sąsaja. Ji skirta greitai paruošti švarų „Windows 10/11“ arba „Linux“ („Ubuntu“, „Fedora“, „Arch“, „Fedora Atomic / Bazzite“) kompiuterį viena komanda.',
          'Užuot ranka ieškojus dešimčių diegimo failų ir sisteminių nustatymų, įrankis atpažįsta operacinę sistemą bei aparatinę įrangą ir pateikia aiškią klaviatūra bei pele valdomą sąsają.',
        ],
        problem: [
          'Kiekvieną kartą perinstaliavus operacinę sistemą tenka kartoti tą patį rankinį darbą: siųstis naršykles, kūrimo įrankius, komunikacijos programas ir susitvarkyti įprastus sistemos nustatymus.',
          'Paprasti vienos platformos skriptai dažnai lūžta, kai vienas paketų tvarkyklės šaltinis neveikia arba naudojama kita „Linux“ distribucija.',
        ],
        concept: [
          'Sukurti vieną be jokių išankstinių priklausomybių paleidžiamą komandą ir animuotą terminalo sąsają, kuri automatiškai pereina prie kito diegimo metodo, jei pirmasis nepavyksta, bei leidžia viską saugiai išbandyti per --dry-run režimą.',
        ],
        process: [
          'Naudojant DI pagalbą ir testuojant realiose „Windows“ bei „Linux“ aplinkose, sukurti paleidimo skriptai „PowerShell“ (install.ps1) ir „Bash“ (install.sh) bei pati „Go“ + „Bubbletea“ programa su leidimais per „GitHub Releases“.',
        ],
        features: [
          '240 suskirstytų programų nuo „Essentials“ iki kūrybos, žaidimų, programavimo, biuro ir prieinamumo pogrupių.',
          'Automatinė atsarginių diegimo būdų grandinė: „Windows“ bando winget → winget po šaltinių atstatymo → Chocolatey; „Linux“ bando Flathub → distribucijos paketą (apt/dnf/pacman/zypper) → AUR → AppImage; „Fedora Atomic / Bazzite“ atskirai palaiko Flathub → AppImage → rpm-ostree.',
          'Jau įdiegtų programų atpažinimas su atnaujinimo galimybe ir nepavykusių diegimų pakartojimu vienu paspaudimu (r).',
          'Saugus --dry-run režimas, leidžiantis apžiūrėti sąsają ir diegimo planą nieko nekeičiant sistemoje.',
          'Klaviatūros ir pelės palaikymas, sistemos nustatymai (tweaks), tvarkyklės ir papildomi įrankiai.',
        ],
        challenges: [
          'Kelių skirtingų paketų tvarkyklių elgsenos suvienodinimas tarp „Windows“, tradicinių „Linux“ distribucijų ir nekintamų (immutable) sistemų, tokių kaip „Fedora Atomic“.',
          'Patikimas klaidų apdorojimas ir pakartotiniai bandymai, kad vienos programos gedimas nesustabdytų viso diegimo sąrašo.',
        ],
        statusText:
          'Viešas atvirojo kodo projektas „GitHub“ platformoje su paruoštais leidimais „Windows“ ir „Linux“ sistemoms.',
        learned: [
          'Kaip kurti greitas, malonias naudoti terminalo sąsajas su „Go“ ir „Bubbletea“.',
          'Kuo skiriasi paketų valdymas skirtingose „Linux“ šeimose ir kodėl automatinis atsarginis planas (fallback) smarkiai padidina patikimumą.',
          'Kaip svarbu suteikti --dry-run režimą įrankiams, kurie keičia naudotojo sistemą.',
        ],
      },
      en: {
        overview: [
          'jumpsipidy tools is an open-source terminal application written in Go with Bubbletea. It prepares a fresh Windows 10/11 or Linux (Ubuntu, Fedora, Arch, Fedora Atomic / Bazzite) machine from a single command.',
          'Instead of manually hunting down installers and repeating setup checklists, the tool detects the OS and hardware and presents a keyboard- and mouse-driven interface.',
        ],
        problem: [
          'Setting up a fresh PC means repeating the same tedious cycle of downloading browsers, creative apps, dev tools, and applying system tweaks.',
          'Simple one-off scripts break easily across different Linux distributions or when a single package source fails.',
        ],
        concept: [
          'Provide a zero-prerequisite launcher that downloads the latest release binary, organizes curated apps into scannable categories, automatically falls back between package managers when one fails, and supports a safe --dry-run inspection mode.',
        ],
        process: [
          'Developed with AI assistance and tested across Windows and Linux environments, pairing thin PowerShell (install.ps1) and Bash (install.sh) bootstrap scripts with the Go + Bubbletea TUI distributed via GitHub Releases.',
        ],
        features: [
          '240 curated applications grouped into Essentials, Browsers, Media, Creative, Communication, Gaming, Dev tools, Utilities, Office, and Accessibility.',
          'Automatic package-manager fallback chains: Windows tries winget → winget after source reset → Chocolatey; Linux tries Flathub → native distro manager (apt/dnf/pacman/zypper) → AUR → AppImage; Fedora Atomic / Bazzite handles Flathub → AppImage → rpm-ostree.',
          'Installed-app detection with in-place updates and one-key batch retry (r) for failed installs.',
          'Non-destructive --dry-run mode to explore the full interface without modifying the system.',
          'Keyboard and mouse support alongside system tweaks, drivers, and utility workflows.',
        ],
        challenges: [
          'Normalizing install, update, and detection behavior across Windows, traditional Linux distributions, and immutable systems like Fedora Atomic.',
          'Designing clear retry and fallback semantics so one failing package never derails an entire batch.',
        ],
        statusText:
          'Public open-source release on GitHub with prebuilt binaries and one-line installers for Windows and Linux.',
        learned: [
          'Building responsive, stateful terminal interfaces in Go with Bubbletea.',
          'Practical differences across package managers on Windows and Linux and how fallback chains improve real-world reliability.',
          'Why a transparent --dry-run mode builds immediate trust for system-level tools.',
        ],
      },
    },
  },
];

export function getProjectById(id: ProjectItem['id']): ProjectItem {
  const found = PROJECTS.find((p) => p.id === id);
  if (!found) {
    throw new Error(`Unknown project id: ${id}`);
  }
  return found;
}

export function getProjectUrl(id: ProjectItem['id'], lang: Lang): string {
  return PROJECT_ROUTES[id][lang];
}

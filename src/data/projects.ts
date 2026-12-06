import type { Lang } from '../i18n/routes';
import { PROJECT_ROUTES } from '../i18n/routes';

export type ProjectCategory = 'web' | 'cli';
export type ProjectStatus = 'active' | 'wip';

export interface ProjectScreenshot {
  src: string;
  width: number;
  height: number;
  alt: Record<Lang, string>;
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
  repoUrl: string;
  cover: ProjectScreenshot;
  screenshots: ProjectScreenshot[];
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
    status: 'wip',
    year: '2026',
    title: {
      lt: 'Socialinės Valandos',
      en: 'Socialinės Valandos',
    },
    subtitle: {
      lt: 'QR kodu ir HMAC parašu paremta moksleivių socialinių valandų patikros platforma',
      en: 'QR-based school volunteer hours tracking and HMAC-signed certificate verification platform',
    },
    summary: {
      lt: 'Žiniatinklio platforma Lietuvos mokykloms, jungianti moksleivius, organizacijas ir auklėtojus su realiu laiku tikrinamais PDF sertifikatais.',
      en: 'A web platform for Lithuanian schools connecting students, organizations, and school administrators with tamper-resistant PDF certificates.',
    },
    role: {
      lt: 'Idėjos autorius, architektūra ir kūrimas (su DI įrankiais)',
      en: 'Creator, product architecture, and AI-assisted implementation',
    },
    liveUrl: 'https://socialinesvalandos.vercel.app',
    repoUrl: 'https://github.com/Jumpsipidy/remix-of-social-hours-hub-c71baef8',
    cover: {
      src: '/images/projects/socialines-valandos-verify.png',
      width: 1440,
      height: 900,
      alt: {
        lt: 'Socialinės Valandos sertifikato patikros puslapis su SV-XXXX-XXXX-XXXX kodo įvestimi ir HMAC-SHA256 paaiškinimu',
        en: 'Socialinės Valandos public certificate verification page showing code input and HMAC-SHA256 verification steps',
      },
    },
    screenshots: [
      {
        src: '/images/projects/socialines-valandos-tasks.png',
        width: 1440,
        height: 900,
        alt: {
          lt: 'Socialinės Valandos užduočių ir organizacijų paieškos puslapis su filtrais ir žymomis',
          en: 'Socialinės Valandos tasks and organizations listing with city, category, and tag filters',
        },
      },
      {
        src: '/images/projects/socialines-valandos-verify.png',
        width: 1440,
        height: 900,
        alt: {
          lt: 'Socialinės Valandos viešas PDF sertifikato tikrinimo puslapis su QR ir HMAC-SHA256 apsauga',
          en: 'Socialinės Valandos public PDF certificate verification screen backed by QR and HMAC-SHA256',
        },
      },
    ],
    technologies: [
      'TanStack Start',
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Supabase (PostgreSQL + RLS)',
      'pdf-lib',
      'qrcode',
      '@zxing/browser',
      'Recharts',
      'Leaflet',
      'Zod',
      'Vitest',
      'Vercel',
    ],
    caseStudy: {
      lt: {
        overview: [
          '„Socialinės Valandos“ yra žiniatinklio platforma, skirta Lietuvos mokykloms ir moksleiviams tvarkingai sekti, registruoti ir patvirtinti privalomas socialines (savanorystės) valandas.',
          'Platforma apima keturis pagrindinius naudotojų vaidmenis — moksleivius, organizacijas, mokyklos administratorius (auklėtojus) ir super administratorių — bei viešą sertifikatų patikros puslapį, kuriame kiekvieną PDF sertifikatą galima patikrinti per QR kodą arba unikalų identifikatorių.',
        ],
        problem: [
          'Mokyklose socialinių valandų apskaita dažnai vis dar vyksta popieriniuose lapuose arba atskirose lentelėse. Tai apsunkina tiek moksleivių paiešką, kur atlikti savanorystę, tiek mokytojų darbą tikrinant pateiktus įrodymus.',
          'Be to, paprastus PDF ar popierinius pažymėjimus lengva suklastoti, o organizacijoms trūksta aiškaus būdo skelbti užduotis ir patvirtinti realų dalyvavimą.',
        ],
        concept: [
          'Sukurti vieną sistemą, kurioje moksleiviai randa užduotis ir rezervuoja laiką, organizacijos patvirtina atliktą darbą, auklėtojai mato savo klasių progresą, o sugeneruotas PDF sertifikatas nėra tik statinis dokumentas — jame esantis QR kodas nukreipia į viešą patikros puslapį, kuris duomenis skaito tiesiogiai iš duomenų bazės.',
        ],
        process: [
          'Platforma kuriama iteraciniu būdu, derinant DI padedamą programavimą (įskaitant greitą prototipavimą ir kodo generavimą) su rankiniu duomenų bazės schemos, SQL funkcijų, prieigos taisyklių ir kraštinių klaidų taisymu.',
          'Vystymo eigoje buvo sukurtas išsamus vidinis platformos žinynas, aprašantis kiekvieną rolę, puslapį ir veiksmą, taip pat integruotas klaidų pranešimo įrankis ir foninis klaidų stebėjimas.',
        ],
        features: [
          'Keturios atskirtos rolės (moksleivis, organizacija, mokyklos administratorius, super administratorius) su serverio pusėje tikrinamais leidimais (user_roles ir SECURITY DEFINER funkcijos Supabase RLS taisyklėse).',
          'Viešas sertifikatų patikros puslapis (/verify ir /verify/$code) su QR kodo skaitymu, unikaliu SV-XXXX-XXXX-XXXX kodu, SHA-256 turinio maiša ir serverio pusėje pasirašytais HMAC-SHA256 PDF sertifikatais (pdf-lib + qrcode).',
          'Užduočių katalogas su paieška, miesto, kategorijos ir žymų filtrais, žemėlapio vaizdu (Leaflet) bei galimybe rezervuoti arba pasiūlyti individualią savanorystės veiklą.',
          'Atskiri valdymo skydeliai moksleiviams, organizacijoms, mokyklos administratoriams ir super administratoriui su progreso grafikais (Recharts).',
          'Trijų šalių susirašinėjimas, pranešimų varpelis, naujoko įvadinis turas, įtaisytas klaidų pranešimo langas ir priežiūros (lockdown) režimas.',
        ],
        challenges: [
          'Duomenų bazės prieigos saugumas (RLS): teko atskirai taisyti SQL migracijas ir funkcijas priskirtoms klasėms, registracijai pagal kodą, serijų skaičiavimui ir pranešimų prenumeratoms, kad klientas negalėtų pasikeisti savo rolės ar apeiti apribojimų.',
          'Autentifikacijos peradresavimo lenktynės: prisijungus per Supabase Auth, teko pereiti prie aiškaus naršyklės peradresavimo į rolės skydelį, kad būtų išvengta React būsenos lenktynių (race condition).',
          'Našumas mobiliuosiuose įrenginiuose: 3D dalelių fonai (Three.js) buvo atjungti mobiliuosiuose ekranuose, kad neeikvotų baterijos ir nestabdytų naršymo.',
        ],
        statusText:
          'Aktyviai kuriama veikianti žiniatinklio versija, patalpinta „Vercel“ platformoje (socialinesvalandos.vercel.app). Platforma dar tobulinama ir testuojama, kol bus paruošta platesniam mokyklų naudojimui.',
        learned: [
          'Kodėl vaidmenų ir leidimų tikrinimas privalo gyventi duomenų bazės ir serverio lygmenyje (RLS + pasirašyti duomenys), o ne vien naršyklės sąsajoje.',
          'Kaip kurti kriptografiškai patikrinamus dokumentus (SHA-256 + HMAC-SHA256 + tiesioginė duomenų bazės patikra per QR).',
          'Kad DI įrankiai smarkiai pagreitina vartotojo sąsajos kūrimą, bet tikros problemos — SQL migracijos, saugumo ribos ir būsenų sinchronizacija — reikalauja gilaus supratimo ir kruopštaus testavimo.',
        ],
      },
      en: {
        overview: [
          'Socialinės Valandos is a web platform built for Lithuanian schools and students to find, log, and verify mandatory volunteer (social) hours in one place.',
          'It supports four authenticated roles — students, organizations, school administrators (teachers), and super admins — alongside a public certificate verification flow where anyone can verify a PDF certificate via its QR code or unique identifier.',
        ],
        problem: [
          'School volunteer hours are still frequently tracked on paper sheets or scattered spreadsheets. Students struggle to discover verified opportunities, while teachers spend time manually checking records.',
          'Plain paper or static PDF confirmations are also easy to alter, and partner organizations lack a straightforward workflow to post tasks and confirm participation.',
        ],
        concept: [
          'Bring the entire workflow into one system: students browse and reserve tasks, organizations confirm completed hours, school admins oversee their classes, and generated PDF certificates carry a QR code pointing to a live database-backed verification route rather than trusting the PDF text alone.',
        ],
        process: [
          'Built iteratively using AI-assisted engineering for rapid UI and feature prototyping, paired with hands-on debugging across PostgreSQL migrations, Supabase Row-Level Security policies, and authentication flows.',
          'Alongside the codebase, I maintained a complete internal feature map documenting every route, role, and control, plus an in-app bug reporter and error monitor to catch real runtime issues.',
        ],
        features: [
          'Four distinct roles (student, organization, school_admin, admin) enforced on the server via user_roles and SECURITY DEFINER functions inside Supabase RLS policies.',
          'Public certificate verification (/verify and /verify/$code) supporting QR codes, SV-XXXX-XXXX-XXXX identifiers, SHA-256 content hashes, and server-side HMAC-SHA256 signed PDF certificates (pdf-lib and qrcode).',
          'Task and organization directory with search, city, category, and tag filters, Leaflet map view, standard reservations, and custom reservation proposals.',
          'Dedicated dashboards for students, organizations, school administrators, and super admins with Recharts progress visualizations.',
          'Three-way messaging, notification bell, interactive onboarding tour, built-in bug report widget, and a super-admin maintenance lockdown mode.',
        ],
        challenges: [
          'Row-Level Security and SQL consistency: debugging assigned classes, code-based check-ins, streak tracking, and push subscription tables required writing targeted SQL fixes so roles and permissions cannot be spoofed from the client.',
          'Post-login navigation race conditions: resolved a React state race condition after Supabase Auth sign-in by enforcing a clean navigation transition to the role-specific dashboard.',
          'Mobile performance: disabled Three.js background effects on mobile viewports to preserve battery life and responsiveness.',
        ],
        statusText:
          'Active development with a live web deployment on Vercel (socialinesvalandos.vercel.app). Core flows are implemented and testable, while edge cases and school rollout details are still being refined.',
        learned: [
          'Why authorization and role checks must live in database policies and server functions rather than client-side UI guards.',
          'How to design tamper-evident PDF verification using SHA-256 hashes, HMAC-SHA256 signatures, and live database lookups via QR.',
          'Where AI-assisted development shines (fast UI iteration) and where hands-on debugging is non-negotiable (SQL migrations, RLS boundaries, and auth state).',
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
      lt: '„Go“ ir „Bubbletea“ pagrindu sukurtas kryžminis terminalo įrankis, leidžiantis įdiegti iki 240 naujausių programų su automatiniais atsarginiais diegimo būdais.',
      en: 'A cross-platform Go and Bubbletea TUI that installs up to 240 curated apps with automatic package-manager fallbacks, tweaks, and dry-run previews.',
    },
    role: {
      lt: 'Kūrėjas ir prižiūrėtojas (atviras kodas)',
      en: 'Creator and maintainer (open source)',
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
        alt: {
          lt: 'jumpsipidy tools animuota programų pasirinkimo, paieškos ir diegimo eiga',
          en: 'jumpsipidy tools animated demo showing app selection, search, and live installation progress',
        },
      },
      {
        src: '/images/projects/jumpsipidy-tools-boot.gif',
        width: 1200,
        height: 840,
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
          'Sukurti vieną neįdiegtiną (zero-prerequisite) paleidimo komandą ir gražią terminalo sąsają, kuri automatiškai pereina prie kito diegimo metodo, jei pirmasis nepavyksta, bei leidžia viską saugiai išbandyti per --dry-run režimą.',
        ],
        process: [
          'Sukurti paleidimo skriptai „PowerShell“ (install.ps1) ir „Bash“ (install.sh), atsisiunčiantys naujausią „GitHub Releases“ dvejetainį failą. Pagrindinė sąsaja ir paketų tvarkyklių logika parašyta „Go“ kalba, naudojant „Bubbletea“.',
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
          'Built thin PowerShell (install.ps1) and Bash (install.sh) bootstrap scripts pointing to GitHub Releases, with the interactive TUI, catalog structure, and installer fallback engine written in Go.',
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

import type { Lang } from './routes';

export interface SiteCopy {
  nav: {
    home: string;
    about: string;
    projects: string;
    experiments: string;
    journal: string;
    contact: string;
    skipToContent: string;
    menuOpen: string;
    menuClose: string;
    themeToggle: string;
    switchLangLabel: string;
    switchLangShort: string;
  };
  footer: {
    statement: string;
    navigationTitle: string;
    elsewhereTitle: string;
    languagesTitle: string;
    builtNote: string;
    copyright: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    heroHeadline: string;
    heroIntro: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroFactLocation: string;
    heroFactFocus: string;
    heroFactApproach: string;
    dossierTitle: string;
    dossierHint: string;
    selectedProjectsHeading: string;
    selectedProjectsIntro: string;
    viewAllProjects: string;
    readCaseStudy: string;
    experimentsHeading: string;
    experimentsIntro: string;
    viewAllExperiments: string;
    toolsHeading: string;
    toolsIntro: string;
    storyHeading: string;
    storyParagraphs: string[];
    readFullAbout: string;
    journalHeading: string;
    journalIntro: string;
    viewAllJournal: string;
    contactHeading: string;
    contactIntro: string;
    contactCta: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    heading: string;
    lead: string;
    sections: {
      whoHeading: string;
      whoBody: string[];
      identityHeading: string;
      identityBody: string[];
      approachHeading: string;
      approachBody: string[];
      aiHeading: string;
      aiBody: string[];
      directionHeading: string;
      directionBody: string[];
    };
    timelineHeading: string;
    timelineItems: {
      period: string;
      title: string;
      summary: string;
    }[];
  };
  projects: {
    metaTitle: string;
    metaDescription: string;
    heading: string;
    lead: string;
    filterAll: string;
    filterWeb: string;
    filterCli: string;
    readCaseStudy: string;
    liveDemo: string;
    sourceCode: string;
    caseStudyLabels: {
      overview: string;
      problem: string;
      concept: string;
      process: string;
      technologies: string;
      features: string;
      challenges: string;
      screenshots: string;
      status: string;
      learned: string;
      backToProjects: string;
      roleLabel: string;
      statusLabel: string;
      linksLabel: string;
    };
  };
  experiments: {
    metaTitle: string;
    metaDescription: string;
    heading: string;
    lead: string;
    distinctionNote: string;
    openLive: string;
    viewSource: string;
    privateNote: string;
  };
  journal: {
    metaTitle: string;
    metaDescription: string;
    heading: string;
    lead: string;
    readArticle: string;
    backToJournal: string;
    publishedLabel: string;
    readingTimeLabel: string;
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    heading: string;
    lead: string;
    githubCardTitle: string;
    githubCardBody: string;
    githubCta: string;
    topicsHeading: string;
    topics: string[];
    privacyNote: string;
  };
  statusLabels: {
    active: string;
    wip: string;
    experiment: string;
  };
}

export const COPY: Record<Lang, SiteCopy> = {
  lt: {
    nav: {
      home: 'Pradžia',
      about: 'Apie',
      projects: 'Projektai',
      experiments: 'Eksperimentai',
      journal: 'Žurnalas',
      contact: 'Kontaktai',
      skipToContent: 'Pereiti prie turinio',
      menuOpen: 'Atidaryti meniu',
      menuClose: 'Uždaryti meniu',
      themeToggle: 'Perjungti šviesią arba tamsią temą',
      switchLangLabel: 'Switch to English',
      switchLangShort: 'EN',
    },
    footer: {
      statement:
        'Asmeninė Elijo Damarodo (Jumpsipidy) skaitmeninė erdvė — projektams, eksperimentams ir atviram mokymuisi kurti programinę įrangą.',
      navigationTitle: 'Puslapiai',
      elsewhereTitle: 'Nuorodos',
      languagesTitle: 'Kalba',
      builtNote: 'Sukurta kaip statinė, greita ir atvira svetainė be perteklinių priklausomybių.',
      copyright: 'Elijas Damarodas (Jumpsipidy)',
    },
    home: {
      metaTitle: 'Elijas Damarodas (Jumpsipidy) — Projektai, eksperimentai ir skaitmeninė kūryba',
      metaDescription:
        'Oficiali Elijo Damarodo (Jumpsipidy) asmeninė svetainė. Žiniatinklio aplikacijos, terminalo įrankiai, eksperimentai ir atviras požiūris į DI padedamą programavimą.',
      heroHeadline: 'Elijas Damarodas kuria praktinius skaitmeninius įrankius.',
      heroIntro:
        'Internete žinomas kaip Jumpsipidy. Kuriu žiniatinklio aplikacijas, terminalo įrankius ir eksperimentinius projektus iš Lietuvos — atvirai derindamas savarankišką inžineriją ir DI įrankius.',
      heroPrimaryCta: 'Peržiūrėti projektus',
      heroSecondaryCta: 'Susipažinti plačiau',
      heroFactLocation: 'Lietuva',
      heroFactFocus: 'Žiniatinklio aplikacijos ir įrankiai',
      heroFactApproach: 'Atviras DI padedamas kūrimas',
      dossierTitle: 'Darbai iš arti',
      dossierHint: 'Pasirinkite projektą, kad peržiūrėtumėte tikrą ekrano vaizdą.',
      selectedProjectsHeading: 'Atrinkti projektai',
      selectedProjectsIntro:
        'Išsamesni darbai, turintys viešą kodą arba veikiančią versiją — dokumentuoti tik su patikrintomis funkcijomis.',
      viewAllProjects: 'Visi projektai',
      readCaseStudy: 'Skaityti apžvalgą',
      experimentsHeading: 'Eksperimentai ir prototipai',
      experimentsIntro:
        'Ne kiekviena idėja turi tapti galutiniu produktu, kad būtų verta ją užfiksuoti. Čia — veikiantys prototipai ir techniniai bandymai.',
      viewAllExperiments: 'Visi eksperimentai',
      toolsHeading: 'Technologijos ir darbo įrankiai',
      toolsIntro:
        'Įrankiai, su kuriais dirbu realiuose projektuose, o ne sąrašas visko, ką esu matęs.',
      storyHeading: 'Trumpai apie požiūrį',
      storyParagraphs: [
        'Nesiekiu atrodyti kaip dešimtmetį patirties turintis vyresnysis inžinierius. Man svarbiau aiškiai suprasti problemą, pastatyti veikiantį sprendimą ir suprasti, kaip jis veikia viduje.',
        'Kurdami su DI įrankiais galime greičiau išbandyti idėjas, tačiau atsakomybė už architektūrą, duomenų saugumą, klaidų taisymą ir galutinį rezultatą vis tiek lieka žmogui.',
      ],
      readFullAbout: 'Skaityti puslapį „Apie“',
      journalHeading: 'Žurnalas',
      journalIntro: 'Užrašai apie kūrimo procesą, techninius atradimus ir projektų pokyčius.',
      viewAllJournal: 'Visi įrašai',
      contactHeading: 'Norite pasikalbėti apie projektą ar idėją?',
      contactIntro:
        'Geriausias būdas susisiekti arba peržiūrėti mano kodą — per viešą „GitHub“ profilį.',
      contactCta: 'Eiti į kontaktus',
    },
    about: {
      metaTitle: 'Apie — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'Susipažinkite su Eliju Damarodu (Jumpsipidy): domėjimosi sritys, požiūris į skaitmeninių produktų kūrimą ir atviras darbas su DI įrankiais.',
      heading: 'Apie Eliją Damarodą',
      lead:
        'Esu nepriklausomas skaitmeninių produktų kūrėjas iš Lietuvos, internete žinomas kaip Jumpsipidy. Mane traukia praktiniai įrankiai, žiniatinklio aplikacijos ir aiškus supratimas, kaip sistemos veikia iš vidaus.',
      sections: {
        whoHeading: 'Kas esu',
        whoBody: [
          'Kuriu skaitmeninius projektus iš smalsumo ir noro spręsti realias, apčiuopiamas problemas — nuo mokyklinių socialinių valandų patikros iki vienos komandos terminalo įrankio naujam kompiuteriui paruošti.',
          'Ši svetainė yra ilgalaikiai skaitmeniniai namai, skirti augti kartu su mano žiniomis, naujais projektais ir techniniais eksperimentais.',
        ],
        identityHeading: 'Ką reiškia „Jumpsipidy“',
        identityBody: [
          '„Jumpsipidy“ yra mano internetinis vardas, kuriuo pasirašau „GitHub“ repozitorijose, įrankiuose ir projektuose. Elijas Damarodas ir Jumpsipidy yra tas pats asmuo — ši svetainė sujungia abu vardus į vieną aiškią tapatybę.',
        ],
        approachHeading: 'Kaip kuriu skaitmeninius produktus',
        approachBody: [
          'Pradedu nuo konkrečios problemos ir paprasčiausios veikiančios versijos. Užuot mėnesius planavęs teorinius sprendimus, stengiuosi greitai paleisti realią versiją, ją testuoti ir nuosekliai taisyti tai, kas lūžta.',
          'Man svarbu atskirti veikiantį produktą nuo prototipo ar nebaigto bandymo. Kiekviename projekte stengiuosi aiškiai įvardyti, kas jau įgyvendinta, o kas vis dar vystoma.',
        ],
        aiHeading: 'Atviras požiūris į DI padedamą programavimą',
        aiBody: [
          'Atvirai naudoju dirbtinio intelekto įrankius programavimui, prototipavimui ir klaidų analizei. Neapsimetinėju, kad kiekviena kodo eilutė parašyta ranka nuo nulio.',
          'Tačiau pats DI neišsprendžia visko: duomenų bazės prieigos taisyklės (RLS), autentifikacijos kraštiniai atvejai, aiški produkto struktūra ir sprendimas, ką apskritai verta kurti, reikalauja kritinio mąstymo ir supratimo. DI man yra greičio ir mokymosi svertas, o ne pakaitalas supratimui.',
        ],
        directionHeading: 'Kryptis ir tikslai',
        directionBody: [
          'Toliau gilinuosi į šiuolaikinę žiniatinklio inžineriją (TypeScript, React, duomenų bazės, saugumas), sisteminius įrankius su Go bei interaktyvius eksperimentus. Tikslas — nuosekliai kurti vis brandesnius, patikimesnius ir naudingesnius projektus.',
        ],
      },
      timelineHeading: 'Vieši etapai',
      timelineItems: [
        {
          period: '2026 m. pavasaris–vasara',
          title: 'Pirmieji žiniatinklio ir DI eksperimentai',
          summary:
            'Paskelbti pirmi vieši TypeScript eksperimentai, įskaitant „AI Decision Mirror“ ir „Socialinės Valandos“ platformos pradžią.',
        },
        {
          period: '2026 m. ruduo',
          title: 'Socialinės Valandos ir jumpsipidy tools',
          summary:
            'Išplėsta „Socialinės Valandos“ QR ir HMAC-SHA256 PDF sertifikatų sistema bei sukurtas Go + Bubbletea terminalo įrankis „jumpsipidy tools“.',
        },
        {
          period: '2026 m. gruodis',
          title: 'Nauja jumpsipidy.online pradžia',
          summary:
            'Išvalyta sena repozitorija ir sukurta dvikalbė, struktūruota asmeninė svetainė lietuvių ir anglų kalbomis.',
        },
      ],
    },
    projects: {
      metaTitle: 'Projektai — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'Elijo Damarodo (Jumpsipidy) programinės įrangos projektai: Socialinės Valandos, jumpsipidy tools ir išsamios jų apžvalgos.',
      heading: 'Projektai',
      lead:
        'Pagrindiniai darbai su išsamiomis apžvalgomis: kokią problemą sprendžia, kokios technologijos panaudotos, kas realiai veikia ir su kokiais iššūkiais susidurta.',
      filterAll: 'Visi',
      filterWeb: 'Žiniatinklio platformos',
      filterCli: 'Terminalo įrankiai',
      readCaseStudy: 'Skaityti pilną apžvalgą',
      liveDemo: 'Atidaryti veikiančią versiją',
      sourceCode: 'Peržiūrėti kodą „GitHub“',
      caseStudyLabels: {
        overview: 'Apžvalga',
        problem: 'Sprendžiama problema',
        concept: 'Koncepcija',
        process: 'Dizaino ir kūrimo procesas',
        technologies: 'Technologijos',
        features: 'Faktiškai įgyvendintos funkcijos',
        challenges: 'Iššūkiai',
        screenshots: 'Ekrano vaizdai',
        status: 'Dabartinė būsena',
        learned: 'Ko išmokta',
        backToProjects: 'Grįžti į projektų sąrašą',
        roleLabel: 'Vaidmuo',
        statusLabel: 'Būsena',
        linksLabel: 'Nuorodos',
      },
    },
    experiments: {
      metaTitle: 'Eksperimentai — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'Prototipai, techniniai bandymai ir nebaigti projektai: AI Decision Mirror, Oversight: The Watch Tower ir animacijų eksperimentai.',
      heading: 'Eksperimentai',
      lead:
        'Erdvė mažesniems projektams, veikiantiems prototipams ir techniniams bandymams. Čia aiškiai atskiriami eksperimentai nuo pilnų projektų.',
      distinctionNote:
        'Visi šiame puslapyje esantys darbai yra prototipai arba aktyvūs bandymai — jie pateikiami sąžiningai, be dirbtinio pagražinimo.',
      openLive: 'Atidaryti prototipą',
      viewSource: 'Kodas „GitHub“',
      privateNote: 'Privati repozitorija (kuriama)',
    },
    journal: {
      metaTitle: 'Žurnalas — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'Elijo Damarodo (Jumpsipidy) kūrimo užrašai, techninės įžvalgos ir projektų atnaujinimai lietuvių kalba.',
      heading: 'Žurnalas',
      lead:
        'Užrašai apie realius sprendimus, technologinius atradimus ir pamokas kuriant projektus. Tik nauji, tikri įrašai — be sugalvotos praeities.',
      readArticle: 'Skaityti įrašą',
      backToJournal: 'Grįžti į žurnalą',
      publishedLabel: 'Paskelbta',
      readingTimeLabel: 'Skaitymo trukmė',
    },
    contact: {
      metaTitle: 'Kontaktai — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'Kaip susisiekti su Eliju Damarodu (Jumpsipidy) per viešą „GitHub“ profilį ir projektų repozitorijas.',
      heading: 'Kontaktai',
      lead:
        'Jei turite klausimų apie mano projektus, pastebėjote klaidą arba norite pasidalinti idėja — lengviausia mane pasiekti per „GitHub“.',
      githubCardTitle: 'GitHub (@Jumpsipidy)',
      githubCardBody:
        'Visi mano vieši projektai, kodas, atnaujinimai ir diskusijos yra „GitHub“ platformoje. Galite atidaryti „Issue“ konkrečioje repozitorijoje arba sekti naujus darbus.',
      githubCta: 'Atidaryti GitHub profilį',
      topicsHeading: 'Kokiomis temomis verta rašyti',
      topics: [
        'Klausimai ar atsiliepimai apie „Socialinės Valandos“ arba „jumpsipidy tools“.',
        'Klaidų pranešimai ir techniniai pasiūlymai viešose repozitorijose.',
        'Bendri pokalbiai apie žiniatinklio kūrimą, terminalo įrankius ir DI padedamą inžineriją.',
      ],
      privacyNote:
        'Saugodamas privatumą šiame puslapyje neskelbiu asmeninio adreso ar privačių kontaktų — tik patvirtintas viešas nuorodas.',
    },
    statusLabels: {
      active: 'Vieša versija',
      wip: 'Aktyviai kuriama',
      experiment: 'Prototipas',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      experiments: 'Experiments',
      journal: 'Journal',
      contact: 'Contact',
      skipToContent: 'Skip to content',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      themeToggle: 'Toggle light or dark theme',
      switchLangLabel: 'Perjungti į lietuvių kalbą',
      switchLangShort: 'LT',
    },
    footer: {
      statement:
        'Personal digital home of Elijas Damarodas (Jumpsipidy) — documenting real software projects, experiments, and continuous learning.',
      navigationTitle: 'Pages',
      elsewhereTitle: 'Elsewhere',
      languagesTitle: 'Language',
      builtNote: 'Built as a fast, accessible static website with minimal dependencies.',
      copyright: 'Elijas Damarodas (Jumpsipidy)',
    },
    home: {
      metaTitle: 'Elijas Damarodas (Jumpsipidy) — Software Projects, Experiments & Digital Craft',
      metaDescription:
        'Official personal website of Elijas Damarodas (Jumpsipidy). Independent digital creator from Lithuania building web applications, CLI tools, and technical experiments.',
      heroHeadline: 'Elijas Damarodas builds practical digital tools.',
      heroIntro:
        'Known online as Jumpsipidy. I build web applications, terminal utilities, and software experiments from Lithuania — combining hands-on problem solving with transparent AI-assisted engineering.',
      heroPrimaryCta: 'Explore projects',
      heroSecondaryCta: 'Read about me',
      heroFactLocation: 'Lithuania',
      heroFactFocus: 'Web applications and CLI tools',
      heroFactApproach: 'Transparent AI-assisted workflow',
      dossierTitle: 'Work up close',
      dossierHint: 'Select a project to inspect an actual captured screen.',
      selectedProjectsHeading: 'Selected projects',
      selectedProjectsIntro:
        'Substantial builds with public source code or live deployments — documented strictly around verified functionality.',
      viewAllProjects: 'All projects',
      readCaseStudy: 'Read case study',
      experimentsHeading: 'Experiments and prototypes',
      experimentsIntro:
        'Not every idea needs to become a finished product to be worth documenting. Here are working prototypes and technical explorations.',
      viewAllExperiments: 'All experiments',
      toolsHeading: 'Technology and tools',
      toolsIntro:
        'The stack I actually use across real repositories, rather than a list of buzzwords.',
      storyHeading: 'How I approach building',
      storyParagraphs: [
        'I am not trying to pose as a senior engineer with decades of corporate history. What matters to me is understanding a real problem, shipping something that works, and learning how every layer behaves.',
        'AI tools help me move faster from idea to working prototype, but architecture, database security, debugging edge cases, and deciding what is worth building still require human judgment.',
      ],
      readFullAbout: 'Read the About page',
      journalHeading: 'Journal',
      journalIntro: 'Notes on building, technical discoveries, and project milestones.',
      viewAllJournal: 'All entries',
      contactHeading: 'Want to talk about a project or idea?',
      contactIntro:
        'The best way to inspect my work or get in touch is through my public GitHub profile.',
      contactCta: 'Go to Contact',
    },
    about: {
      metaTitle: 'About — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'About Elijas Damarodas (Jumpsipidy): background, areas of exploration, approach to building digital products, and transparent AI-assisted engineering.',
      heading: 'About Elijas Damarodas',
      lead:
        'I am an independent digital creator from Lithuania, known online as Jumpsipidy. I focus on practical software, web applications, and understanding how modern systems work under the hood.',
      sections: {
        whoHeading: 'Who I am',
        whoBody: [
          'I build digital projects out of curiosity and a drive to solve concrete problems — from verifying school volunteer hours with signed QR certificates to setting up a fresh PC from a single terminal command.',
          'This website is a long-term personal home designed to grow naturally as I learn more and ship new work.',
        ],
        identityHeading: 'What Jumpsipidy represents',
        identityBody: [
          'Jumpsipidy is the online handle I use across GitHub repositories, tools, and creative experiments. Elijas Damarodas and Jumpsipidy are the same person — this site brings both names together into one consistent identity.',
        ],
        approachHeading: 'How I build digital products',
        approachBody: [
          'I start from a concrete problem and aim for a real, testable version early. Shipping reveals edge cases that planning on paper never catches.',
          'I also care about honesty: distinguishing completed releases from active work in progress and rough prototypes so visitors always know the real state of a project.',
        ],
        aiHeading: 'Thoughts on AI-assisted development',
        aiBody: [
          'I openly use AI tools while designing, coding, and debugging. I do not pretend that every single line of code was typed manually from scratch.',
          'At the same time, AI does not replace understanding. Row-level security policies, authentication edge cases, system structure, and design judgment still have to be verified and owned by the builder. I treat AI as leverage for speed and learning — never as an excuse to stop understanding the system.',
        ],
        directionHeading: 'Current direction and ambitions',
        directionBody: [
          'Right now I am deepening my skills in modern web engineering (TypeScript, React, databases, security), cross-platform tooling in Go, and interactive experiments. My goal is to keep raising the quality, clarity, and reliability of everything I put online.',
        ],
      },
      timelineHeading: 'Public milestones',
      timelineItems: [
        {
          period: 'Spring–Summer 2026',
          title: 'Early web and AI prototypes',
          summary:
            'Published initial TypeScript web experiments, including AI Decision Mirror and the early foundation of Socialinės Valandos.',
        },
        {
          period: 'Autumn 2026',
          title: 'Socialinės Valandos and jumpsipidy tools',
          summary:
            'Expanded Socialinės Valandos with QR and HMAC-SHA256 PDF verification and shipped jumpsipidy tools, a cross-platform Go + Bubbletea TUI installer.',
        },
        {
          period: 'December 2026',
          title: 'Fresh start for jumpsipidy.online',
          summary:
            'Cleared the legacy repository and launched a bilingual, structured personal website in Lithuanian and English.',
        },
      ],
    },
    projects: {
      metaTitle: 'Projects — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'Software projects by Elijas Damarodas (Jumpsipidy): Socialinės Valandos, jumpsipidy tools, and honest technical case studies.',
      heading: 'Projects',
      lead:
        'Core projects with full technical case studies covering the problem, architecture, verified features, challenges, and current status.',
      filterAll: 'All',
      filterWeb: 'Web platforms',
      filterCli: 'Terminal tools',
      readCaseStudy: 'Read full case study',
      liveDemo: 'Open live deployment',
      sourceCode: 'View source on GitHub',
      caseStudyLabels: {
        overview: 'Overview',
        problem: 'Problem being addressed',
        concept: 'Concept',
        process: 'Design and development process',
        technologies: 'Technologies',
        features: 'Actual implemented features',
        challenges: 'Challenges',
        screenshots: 'Screenshots',
        status: 'Current status',
        learned: 'What was learned',
        backToProjects: 'Back to all projects',
        roleLabel: 'Role',
        statusLabel: 'Status',
        linksLabel: 'Links',
      },
    },
    experiments: {
      metaTitle: 'Experiments — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'Working prototypes, game experiments, and technical sandboxes by Elijas Damarodas (Jumpsipidy).',
      heading: 'Experiments',
      lead:
        'A dedicated space for smaller prototypes, works in progress, and technical explorations — clearly separated from full projects.',
      distinctionNote:
        'Every entry here is a prototype or active exploration, presented honestly with its real current state.',
      openLive: 'Open prototype',
      viewSource: 'Source on GitHub',
      privateNote: 'Private repository (in progress)',
    },
    journal: {
      metaTitle: 'Journal — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'Development updates, technical discoveries, and reflections by Elijas Damarodas (Jumpsipidy).',
      heading: 'Journal',
      lead:
        'Writing about real engineering decisions, project updates, and lessons learned while building. Only genuine entries — no fabricated history.',
      readArticle: 'Read entry',
      backToJournal: 'Back to journal',
      publishedLabel: 'Published',
      readingTimeLabel: 'Reading time',
    },
    contact: {
      metaTitle: 'Contact — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'Get in touch with Elijas Damarodas (Jumpsipidy) via his verified public GitHub profile.',
      heading: 'Contact',
      lead:
        'If you have questions about a project, want to report an issue, or want to exchange ideas, the best place to reach me is GitHub.',
      githubCardTitle: 'GitHub (@Jumpsipidy)',
      githubCardBody:
        'All of my public repositories, code, releases, and issue trackers live on GitHub. Feel free to open an issue on a relevant repository or follow ongoing work there.',
      githubCta: 'Visit GitHub profile',
      topicsHeading: 'Good reasons to reach out',
      topics: [
        'Questions or feedback about Socialinės Valandos or jumpsipidy tools.',
        'Bug reports, suggestions, or technical discussions on public repositories.',
        'Conversations around web development, CLI tools, and AI-assisted engineering.',
      ],
      privacyNote:
        'For privacy, I only publish verified public links here and do not list private addresses or personal contact details.',
    },
    statusLabels: {
      active: 'Public release',
      wip: 'Active development',
      experiment: 'Prototype',
    },
  },
};

import type { Lang } from './routes';
import type { FaqEntry } from '../data/site';

export interface SiteCopy {
  nav: {
    home: string;
    about: string;
    projects: string;
    experiments: string;
    now: string;
    uses: string;
    journal: string;
    contact: string;
    skipToContent: string;
    menuOpen: string;
    menuClose: string;
    themeToggle: string;
    switchLangLabel: string;
    switchLangShort: string;
    commandPaletteLabel: string;
  };
  commandPalette: {
    dialogLabel: string;
    placeholder: string;
    empty: string;
    close: string;
    groupPages: string;
    groupProjects: string;
    groupJournal: string;
    groupActions: string;
    groupLinks: string;
    actionTheme: string;
    actionThemeDetail: string;
    actionLang: string;
    actionLangDetail: string;
    actionCopyEmail: string;
    actionCopyEmailCopied: string;
    rssLabel: string;
    rssDetail: string;
    hintNavigate: string;
    hintSelect: string;
    hintClose: string;
  };
  footer: {
    statement: string;
    navigationTitle: string;
    exploreTitle: string;
    elsewhereTitle: string;
    languagesTitle: string;
    builtNote: string;
    copyright: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    heroHeadline: string;
    heroSubline: string;
    heroIntro: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    copyEmailLabel: string;
    copiedLabel: string;
    heroFactLocation: string;
    heroFactFocus: string;
    heroFactApproach: string;
    dossierTitle: string;
    evolutionHeading: string;
    evolutionLead: string;
    evolutionCompareTitle: string;
    evolutionCompareHint: string;
    evolutionFirstLabel: string;
    evolutionNowLabel: string;
    evolutionOpenLive: string;
    evolutionReadStudy: string;
    selectedProjectsHeading: string;
    selectedProjectsIntro: string;
    viewAllProjects: string;
    readCaseStudy: string;
    experimentsHeading: string;
    experimentsIntro: string;
    viewAllExperiments: string;
    craftHeading: string;
    craftLead: string;
    craftParagraphs: string[];
    craftLinkNow: string;
    craftLinkUses: string;
    faqHeading: string;
    faqIntro: string;
    faqItems: FaqEntry[];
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
      evolution: string;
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
  now: {
    metaTitle: string;
    metaDescription: string;
    heading: string;
    lead: string;
    updatedLabel: string;
    updatedValue: string;
    cards: {
      area: string;
      title: string;
      detail: string;
      href?: string;
      linkText?: string;
    }[];
  };
  uses: {
    metaTitle: string;
    metaDescription: string;
    heading: string;
    lead: string;
    aiHeading: string;
    aiParagraphs: string[];
    groups: {
      title: string;
      items: { name: string; note: string }[];
    }[];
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
    emailCardTitle: string;
    emailCardBody: string;
    emailCta: string;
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
      now: 'Dabar',
      uses: 'Įrankiai',
      journal: 'Žurnalas',
      contact: 'Kontaktai',
      skipToContent: 'Pereiti prie turinio',
      menuOpen: 'Atidaryti meniu',
      menuClose: 'Uždaryti meniu',
      themeToggle: 'Perjungti šviesią arba tamsią temą',
      switchLangLabel: 'Switch to English',
      switchLangShort: 'EN',
      commandPaletteLabel: 'Greitoji paieška (Ctrl+K)',
    },
    commandPalette: {
      dialogLabel: 'Greitoji komandų paletė',
      placeholder: 'Ieškoti puslapių, projektų, veiksmų…',
      empty: 'Nieko nerasta pagal šią užklausą.',
      close: 'Uždaryti',
      groupPages: 'Puslapiai',
      groupProjects: 'Projektai ir eksperimentai',
      groupJournal: 'Žurnalas',
      groupActions: 'Greiti veiksmai',
      groupLinks: 'Nuorodos',
      actionTheme: 'Perjungti šviesią / tamsią temą',
      actionThemeDetail: 'Pakeisti sąsajos spalvų temą',
      actionLang: 'Perjungti į anglų kalbą (EN)',
      actionLangDetail: 'Atidaryti atitinkamą anglišką puslapį',
      actionCopyEmail: 'Kopijuoti el. paštą',
      actionCopyEmailCopied: 'El. paštas nukopijuotas!',
      rssLabel: 'Žurnalo RSS srautas',
      rssDetail: '/rss.xml',
      hintNavigate: 'Naršyti',
      hintSelect: 'Pasirinkti',
      hintClose: 'Uždaryti',
    },
    footer: {
      statement:
        'Oficiali Elijo Damarodo (Jumpsipidy) asmeninė svetainė — tikriems projektams, eksperimentams ir atviram mokymuisi kurti programinę įrangą iš Lietuvos.',
      navigationTitle: 'Pagrindiniai',
      exploreTitle: 'Daugiau',
      elsewhereTitle: 'Nuorodos',
      languagesTitle: 'Kalba',
      builtNote: 'Statinė, greita ir atvira „Astro“ svetainė su dvikalbe struktūra ir schema.org žymėjimu.',
      copyright: 'Elijas Damarodas (Jumpsipidy)',
    },
    home: {
      metaTitle: 'Elijas Damarodas (Jumpsipidy) — Oficiali svetainė',
      metaDescription:
        'Elijas Damarodas (Jumpsipidy) — kūrėjas iš Lietuvos. Socialinės Valandos (socialinesvalandos.dev), jumpsipidy tools ir DI padedami projektai.',
      heroHeadline: 'Elijas Damarodas',
      heroSubline: 'Internete žinomas kaip Jumpsipidy — kuriu praktines žiniatinklio platformas ir įrankius iš Lietuvos.',
      heroIntro:
        'Kuriu „Socialinės Valandos“ (socialinesvalandos.dev), terminalo įrankį „jumpsipidy tools“ ir interaktyvius eksperimentus kaip „AI Decision Mirror“ — visuose projektuose atvirai derindamas savarankišką sprendimų architektūrą su DI pagalba, įskaitant „Claude“.',
      heroPrimaryCta: 'Peržiūrėti projektus',
      heroSecondaryCta: 'Susisiekti',
      copyEmailLabel: 'Kopijuoti el. paštą',
      copiedLabel: 'Nukopijuota',
      heroFactLocation: 'Lietuva',
      heroFactFocus: 'socialinesvalandos.dev ir Go TUI',
      heroFactApproach: 'DI pagalba (įsk. Claude) visuose projektuose',
      dossierTitle: 'Darbai iš arti',
      evolutionHeading: 'Kaip keitėsi „Socialinės Valandos“',
      evolutionLead:
        'Nuo pirmojo tamsaus prototipo iki šiandien veikiančios v2.9.0 platformos adresu socialinesvalandos.dev. Palyginkite tikrus trijų skirtingų kartų vaizdus.',
      evolutionCompareTitle: 'Prieš ir dabar: pirmoji versija palyginti su socialinesvalandos.dev',
      evolutionCompareHint: 'Tempkite slankiklį, kad pamatytumėte skirtumą tarp 1-osios versijos ir dabartinės v2.9.0.',
      evolutionFirstLabel: 'Pirma versija',
      evolutionNowLabel: 'Dabar (socialinesvalandos.dev)',
      evolutionOpenLive: 'Atidaryti socialinesvalandos.dev',
      evolutionReadStudy: 'Pilna projekto apžvalga',
      selectedProjectsHeading: 'Pagrindiniai projektai',
      selectedProjectsIntro:
        'Veikiantys darbai su tikromis nuorodomis, realiais ekrano vaizdais ir sąžiningu techniniu aprašymu.',
      viewAllProjects: 'Visi projektai',
      readCaseStudy: 'Skaityti apžvalgą',
      experimentsHeading: 'Eksperimentai ir prototipai',
      experimentsIntro:
        'Mažesni veikiantys prototipai ir nebaigti bandymai — aiškiai atskirti nuo pilnų projektų.',
      viewAllExperiments: 'Visi eksperimentai',
      craftHeading: 'Atviras požiūris į kūrimą su DI',
      craftLead:
        'Visuose savo projektuose naudoju DI įrankius — įskaitant „Claude“ kuriant „AI Decision Mirror“ — ir tuo pat metu prisiimu atsakomybę už architektūrą, saugumą ir galutinį rezultatą.',
      craftParagraphs: [
        'Nesiekiu apsimesti dešimtmetį patirties turinčiu vyresniuoju programuotoju ar slėpti, kaip gimsta kodas. DI man leidžia greičiau išbandyti idėjas ir atlikti tris dizaino kartas ten, kur kitu atveju likčiau prie pirmos.',
        'Tačiau patys svarbiausi dalykai — Supabase RLS taisyklės, 30 sekundžių QR apsauga, HMAC-SHA256 sertifikatų tikrinimas ir sprendimas išmesti seną dizainą vardan geresnio — visada reikalauja žmogaus supratimo ir kritinio žvilgsnio.',
      ],
      craftLinkNow: 'Ką darau dabar',
      craftLinkUses: 'Įrankiai ir DI darbo eiga',
      faqHeading: 'Trumpai ir aiškiai apie Eliją Damarodą',
      faqIntro:
        'Esminiai patikrinti faktai lankytojams ir paieškos sistemoms.',
      faqItems: [
        {
          question: 'Kas yra Elijas Damarodas (Jumpsipidy)?',
          answer:
            'Elijas Damarodas, internete žinomas kaip Jumpsipidy, yra nepriklausomas skaitmeninių produktų ir programinės įrangos kūrėjas iš Lietuvos. Oficialioje jo svetainėje jumpsipidy.online vienoje vietoje pateikiami realūs žiniatinklio projektai, atvirojo kodo Go terminalo įrankiai, techniniai eksperimentai, dabartinės darbo kryptys bei atviras požiūris į programavimą naudojant šiuolaikinius dirbtinio intelekto įrankius.',
        },
        {
          question: 'Kas yra projektas „Socialinės Valandos“?',
          answer:
            '„Socialinės Valandos“ (socialinesvalandos.dev) yra Elijo Damarodo sukurta žiniatinklio platforma Lietuvos mokykloms, moksleiviams ir savanorystės organizacijoms. Sistema sujungia visas tris šalis realiu laiku: ji siūlo interaktyvų Lietuvos veiklų žemėlapį, kas trisdešimt sekundžių besikeičiančius QR atvykimo kodus, organizacijų valdymo skydelį, griežtas duomenų bazės RLS prieigos taisykles ir HMAC-SHA256 pasirašytus PDF pažymėjimus.',
        },
        {
          question: 'Ar Elijas Damarodas projektuose naudoja DI įrankius?',
          answer:
            'Taip — atvirai ir visuose projektuose. Pavyzdžiui, „AI Decision Mirror“ (future-echoes) buvo kurtas pasitelkiant „Claude“, o DI pagalba taip pat naudojama kuriant „Socialinės Valandos“, „jumpsipidy tools“ ir „jumpsipidy.online“, derinant ją su rankiniu testavimu, saugumo taisyklėmis ir architektūriniais sprendimais.',
        },
        {
          question: 'Kaip susisiekti su Eliju Damarodu (Jumpsipidy)?',
          answer:
            'Dėl projektų, pasiūlymų ar bendradarbiavimo galima rašyti el. paštu Jumpsipidy.business@gmail.com arba susisiekti per viešą „GitHub“ profilį github.com/Jumpsipidy.',
        },
      ],
      journalHeading: 'Žurnalas',
      journalIntro: 'Tikri užrašai apie kūrimo sprendimus, dizaino pokyčius ir technines pamokas.',
      viewAllJournal: 'Visi įrašai',
      contactHeading: 'Susisiekime',
      contactIntro:
        'Turite klausimų apie „Socialinės Valandos“, „jumpsipidy tools“ ar bendradarbiavimą? Parašykite el. paštu arba per „GitHub“.',
      contactCta: 'Kontaktų puslapis',
    },
    about: {
      metaTitle: 'Apie Eliją Damarodą (Jumpsipidy) — Biografija',
      metaDescription:
        'Elijas Damarodas (Jumpsipidy) — skaitmeninių produktų kūrėjas iš Lietuvos. Projektai, atviras darbas su DI ir dabartinė kryptis.',
      heading: 'Apie Eliją Damarodą',
      lead:
        'Elijas Damarodas (internete — Jumpsipidy) yra nepriklausomas skaitmeninių produktų kūrėjas iš Lietuvos. Ši svetainė sujungia mano tikrąjį vardą, internetinę tapatybę ir realius projektus į vieną aiškią vietą.',
      sections: {
        whoHeading: 'Kas esu',
        whoBody: [
          'Kuriu skaitmeninius projektus iš smalsumo ir noro spręsti realias problemas — nuo mokyklinių socialinių valandų platformos „Socialinės Valandos“ (socialinesvalandos.dev) iki kryžminio „Go“ terminalo įrankio „jumpsipidy tools“.',
          'Laisvalaikiu mėgstu žaisti kompiuterinius žaidimus („Steam“) ir žiūrėti romantinį anime — ši svetainė sukurta taip, kad augtų natūraliai kartu su mano kūryba ir asmenybe.',
        ],
        identityHeading: 'Elijas Damarodas ir Jumpsipidy',
        identityBody: [
          '„Jumpsipidy“ yra mano internetinis vardas „GitHub“ repozitorijose, įrankiuose ir projektuose. Elijas Damarodas ir Jumpsipidy yra tas pats asmuo.',
        ],
        approachHeading: 'Kaip kuriu skaitmeninius produktus',
        approachBody: [
          'Pradedu nuo konkrečios problemos ir greitai paleidžiu tikrą, testuojamą versiją. „Socialinės Valandos“ puikiai parodo šį procesą: perėjau nuo pirmojo tamsaus prototipo prie visiškai perprojektuotos, šviesios v2.9.0 platformos.',
          'Sąžiningai atskiriu veikiančius produktus nuo prototipų ar nebaigtų eksperimentų, kad lankytojas visada matytų realią situaciją.',
        ],
        aiHeading: 'Atviras darbas su DI (įskaitant „Claude“)',
        aiBody: [
          'Visuose savo projektuose atvirai naudoju dirbtinio intelekto pagalbą — pavyzdžiui, „Claude“ padėjo kuriant „AI Decision Mirror“, o DI įrankius nuolat naudoju ir „Socialinės Valandos“, „jumpsipidy tools“ bei šios svetainės kūrimui.',
          'Neapsimetinėju, kad kiekviena eilutė parašyta ranka. Tuo pačiu suprantu, kad DI nepakeičia atsakomybės: duomenų bazės RLS saugumas, 30 sek. QR logika, HMAC parašai, realus testavimas ir dizaino kokybė vis tiek lieka mano darbas.',
        ],
        directionHeading: 'Kryptis ir tikslai',
        directionBody: [
          'Toliau gilinuosi į šiuolaikinę žiniatinklio inžineriją (TypeScript, React, TanStack Start, Astro, PostgreSQL/Supabase), „Go“ sisteminius įrankius bei žaidimų kūrimą su „Unity 6“. Tikslas — nuosekliai kelti kuriamų produktų kokybę.',
        ],
      },
      timelineHeading: 'Vieši etapai',
      timelineItems: [
        {
          period: '2026 m. vasara',
          title: 'AI Decision Mirror ir pirmoji Socialinės Valandos versija',
          summary:
            'Paskelbtas „Claude“ pagalba kurtas prototipas „AI Decision Mirror“ ir pirmoji tamsi „Socialinės Valandos“ beta versija.',
        },
        {
          period: '2026 m. ruduo',
          title: 'jumpsipidy tools ir Socialinės Valandos v2',
          summary:
            'Išleistas „Go“ + „Bubbletea“ terminalo įrankis „jumpsipidy tools“, o „Socialinės Valandos“ gavo užduočių filtrus ir HMAC sertifikatų patikrą.',
        },
        {
          period: '2026 m. gruodis',
          title: 'socialinesvalandos.dev v2.9.0 ir nauja jumpsipidy.online',
          summary:
            'Paleista šviesi „Socialinės Valandos“ v2.9.0 su žemėlapiu bei 30 sek. QR kodais ir sukurta nauja dvikalbė asmeninė svetainė jumpsipidy.online.',
        },
      ],
    },
    projects: {
      metaTitle: 'Projektai — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'Elijo Damarodo (Jumpsipidy) projektai: Socialinės Valandos (socialinesvalandos.dev v2.9.0) su 3 etapų evoliucija ir Go terminalo įrankis jumpsipidy tools.',
      heading: 'Projektai',
      lead:
        'Pagrindiniai darbai su išsamiomis techninėmis apžvalgomis, realiais ekrano vaizdais, evoliucijos palyginimu ir atviru kūrimo proceso aprašymu.',
      filterAll: 'Visi',
      filterWeb: 'Žiniatinklio platformos',
      filterCli: 'Terminalo įrankiai',
      readCaseStudy: 'Skaityti pilną apžvalgą',
      liveDemo: 'Atidaryti svetainę',
      sourceCode: 'Kodas „GitHub“',
      caseStudyLabels: {
        overview: 'Apžvalga',
        evolution: 'Trijų versijų evoliucija',
        problem: 'Sprendžiama problema',
        concept: 'Koncepcija',
        process: 'Dizaino ir kūrimo procesas',
        technologies: 'Technologijos',
        features: 'Faktiškai įgyvendintos funkcijos',
        challenges: 'Iššūkiai',
        screenshots: 'Dabartinės versijos vaizdai',
        status: 'Dabartinė būsena',
        learned: 'Ko išmokta',
        backToProjects: 'Grįžti į projektų sąrašą',
        roleLabel: 'Vaidmuo',
        statusLabel: 'Būsena',
        linksLabel: 'Nuorodos',
      },
    },
    experiments: {
      metaTitle: 'Eksperimentai ir prototipai — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'Elijo Damarodo (Jumpsipidy) prototipai: Claude padedamas AI Decision Mirror, Unity 6 žaidimas Oversight: The Watch Tower ir TypeScript bandymai.',
      heading: 'Eksperimentai',
      lead:
        'Erdvė mažesniems prototipams ir techniniams bandymams. Kiekvienas darbas pateikiamas sąžiningai — nurodant tiek dabartinę būseną, tiek naudotą DI pagalbą.',
      distinctionNote:
        'Šiame puslapyje pateikiami prototipai ir aktyvūs bandymai — jie aiškiai atskirti nuo pilnų projektų.',
      openLive: 'Atidaryti prototipą',
      viewSource: 'Kodas „GitHub“',
      privateNote: 'Privati repozitorija (kuriama)',
    },
    now: {
      metaTitle: 'Dabar — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'Prie ko šiuo metu dirba Elijas Damarodas (Jumpsipidy): socialinesvalandos.dev v2.9.0, jumpsipidy tools, Oversight: The Watch Tower ir jumpsipidy.online.',
      heading: 'Ką darau dabar',
      lead:
        'Trumpa, atnaujinama dabartinių darbų ir mokymosi krypčių apžvalga — be dirbtinių pažadų.',
      updatedLabel: 'Atnaujinta',
      updatedValue: '2026 m. gruodis',
      cards: [
        {
          area: 'Pagrindinis produktas',
          title: 'Socialinės Valandos (socialinesvalandos.dev v2.9.0)',
          detail:
            'Tobulinu interaktyvų veiklų žemėlapį, privatumo centrą, 30 sekundžių QR įsiregistravimo eigą ir organizacijų valdymo skydelį.',
          href: '/lt/projektai/socialines-valandos/',
          linkText: 'Peržiūrėti projekto evoliuciją',
        },
        {
          area: 'Atviras kodas',
          title: 'jumpsipidy tools (Go + Bubbletea)',
          detail:
            'Palaikau „Windows“ ir „Linux“ paketų diegimo grandines, 240 programų katalogą ir terminalo sąsajos patikimumą.',
          href: '/lt/projektai/jumpsipidy-tools/',
          linkText: 'Skaityti apžvalgą',
        },
        {
          area: 'Žaidimų prototipavimas',
          title: 'Oversight: The Watch Tower (Unity 6)',
          detail:
            'Laisvalaikiu eksperimentuoju su PSX estetikos siaubo žaidimu, URP apšvietimu, rūku ir C# mechanikomis.',
          href: '/lt/eksperimentai/',
          linkText: 'Žiūrėti eksperimentus',
        },
        {
          area: 'Asmeninė tapatybė',
          title: 'jumpsipidy.online',
          detail:
            'Kuriu ir pildau ilgalaikę dvikalbę asmeninę svetainę, skirtą tvarkingai dokumentuoti tikrus darbus ir pažangą.',
          href: '/lt/zurnalas/',
          linkText: 'Skaityti žurnalą',
        },
      ],
    },
    uses: {
      metaTitle: 'Įrankiai ir DI darbo eiga — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'Kokias technologijas, sistemas ir DI įrankius (įskaitant Claude) kasdien naudoja Elijas Damarodas (Jumpsipidy).',
      heading: 'Įrankiai ir DI darbo eiga',
      lead:
        'Realus technologijų rinkinys ir atviras paaiškinimas, kaip naudoju DI įrankius visuose savo projektuose.',
      aiHeading: 'Kaip dirbu su „Claude“ ir DI pagalba',
      aiParagraphs: [
        'Atvirai naudoju DI įrankius visuose projektuose — nuo pirminių „AI Decision Mirror“ prototipų su „Claude“ iki sąsajų iteravimo „Socialinės Valandos“, „jumpsipidy tools“ ir „jumpsipidy.online“ svetainėje.',
        'Mano taisyklė paprasta: DI naudoju idėjoms greitai patikrinti, kodo struktūrai paruošti ir klaidoms analizuoti, bet pats tikrinu saugumą (RLS, HMAC, autentifikaciją), naršyklėje peržiūriu kiekvieną ekraną ir prisiimu atsakomybę už galutinį rezultatą.',
      ],
      groups: [
        {
          title: 'Žiniatinklio kūrimas',
          items: [
            { name: 'TypeScript ir React 19', note: 'Pagrindas interaktyvioms aplikacijoms kaip „Socialinės Valandos“.' },
            { name: 'TanStack Start ir Astro', note: 'TanStack Start pilnoms programoms, Astro greitoms statinėms svetainėms.' },
            { name: 'Tailwind CSS v4 ir grynas CSS', note: 'Greitas prototipavimas ir tikslūs dizaino tokenai.' },
          ],
        },
        {
          title: 'Duomenys, saugumas ir diegimas',
          items: [
            { name: 'Supabase (PostgreSQL + RLS)', note: 'Duomenų bazė, autentifikacija ir griežtos prieigos taisyklės.' },
            { name: 'Vercel ir GitHub Pages', note: 'Automatiniai diegimai tiesiai iš „Git“ repozitorijų.' },
            { name: 'pdf-lib, qrcode, Leaflet, Recharts', note: 'Pasirašyti PDF dokumentai, QR kodai, žemėlapiai ir grafikai.' },
          ],
        },
        {
          title: 'Sistemos, CLI ir žaidimai',
          items: [
            { name: 'Go ir Bubbletea', note: 'Kryžminės terminalo sąsajos („jumpsipidy tools“).' },
            { name: 'Linux (Pop!_OS) ir Windows', note: 'Kasdienė kūrimo aplinka ir kryžminis testavimas.' },
            { name: 'Unity 6 (URP) ir C#', note: '3D ir PSX stiliaus žaidimų eksperimentams.' },
          ],
        },
      ],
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
        'Susisiekite su Eliju Damarodu (Jumpsipidy): el. paštas Jumpsipidy.business@gmail.com ir viešas GitHub profilis.',
      heading: 'Kontaktai',
      lead:
        'Jei norite pasikalbėti apie projektą, bendradarbiavimą, „Socialinės Valandos“ diegimą mokykloje ar techninę idėją — rašykite tiesiogiai el. paštu arba per „GitHub“.',
      emailCardTitle: 'Verslo ir projektų el. paštas',
      emailCardBody:
        'Greičiausias tiesioginis būdas susisiekti su Eliju Damarodu (Jumpsipidy) dėl projektų, bendradarbiavimo ar klausimų.',
      emailCta: 'Rašyti el. laišką',
      githubCardTitle: 'GitHub (@Jumpsipidy)',
      githubCardBody:
        'Vieši projektai, atviras kodas, klaidų pranešimai ir techninės diskusijos vyksta „GitHub“ platformoje.',
      githubCta: 'Atidaryti GitHub profilį',
      topicsHeading: 'Kokiomis temomis verta rašyti',
      topics: [
        'Klausimai ir pasiūlymai apie „Socialinės Valandos“ (socialinesvalandos.dev) arba „jumpsipidy tools“.',
        'Bendradarbiavimo, projektų ar skaitmeninių produktų idėjos.',
        'Klaidų pranešimai ir techniniai atsiliepimai viešose repozitorijose.',
      ],
      privacyNote:
        'Saugodamas asmeninį privatumą čia skelbiu tik viešą verslo el. paštą ir patvirtintą „GitHub“ profilį — be asmeninio adreso ar privačių duomenų.',
    },
    statusLabels: {
      active: 'Veikianti versija',
      wip: 'Kuriama',
      experiment: 'Prototipas',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      experiments: 'Experiments',
      now: 'Now',
      uses: 'Uses',
      journal: 'Journal',
      contact: 'Contact',
      skipToContent: 'Skip to content',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      themeToggle: 'Toggle light or dark theme',
      switchLangLabel: 'Perjungti į lietuvių kalbą',
      switchLangShort: 'LT',
      commandPaletteLabel: 'Quick search (Ctrl+K)',
    },
    commandPalette: {
      dialogLabel: 'Quick command palette',
      placeholder: 'Search pages, projects, actions…',
      empty: 'No matching commands found.',
      close: 'Close',
      groupPages: 'Pages',
      groupProjects: 'Projects & experiments',
      groupJournal: 'Journal',
      groupActions: 'Quick actions',
      groupLinks: 'Links',
      actionTheme: 'Toggle light / dark theme',
      actionThemeDetail: 'Switch interface color theme',
      actionLang: 'Switch to Lithuanian (LT)',
      actionLangDetail: 'Open the matching Lithuanian page',
      actionCopyEmail: 'Copy business email',
      actionCopyEmailCopied: 'Email copied!',
      rssLabel: 'Journal RSS feed',
      rssDetail: '/rss.xml',
      hintNavigate: 'Navigate',
      hintSelect: 'Select',
      hintClose: 'Close',
    },
    footer: {
      statement:
        'Official personal website of Elijas Damarodas (Jumpsipidy) — documenting real software projects, experiments, and continuous learning from Lithuania.',
      navigationTitle: 'Primary',
      exploreTitle: 'Explore',
      elsewhereTitle: 'Elsewhere',
      languagesTitle: 'Language',
      builtNote: 'Built as a fast, accessible static Astro site with full bilingual SEO and Schema.org structured data.',
      copyright: 'Elijas Damarodas (Jumpsipidy)',
    },
    home: {
      metaTitle: 'Elijas Damarodas (Jumpsipidy) — Developer & Creator',
      metaDescription:
        'Elijas Damarodas (Jumpsipidy), independent developer from Lithuania building Socialinės Valandos, jumpsipidy tools, and AI-assisted software.',
      heroHeadline: 'Elijas Damarodas',
      heroSubline: 'Known online as Jumpsipidy — building practical web platforms and developer tools from Lithuania.',
      heroIntro:
        'Creator of Socialinės Valandos (socialinesvalandos.dev), the Go terminal tool jumpsipidy tools, and prototypes like AI Decision Mirror — openly combining hands-on architecture with AI assistance, including Claude, across all projects.',
      heroPrimaryCta: 'Explore projects',
      heroSecondaryCta: 'Get in touch',
      copyEmailLabel: 'Copy email',
      copiedLabel: 'Copied',
      heroFactLocation: 'Lithuania',
      heroFactFocus: 'socialinesvalandos.dev & Go TUI',
      heroFactApproach: 'AI-assisted (incl. Claude) across all builds',
      dossierTitle: 'Work up close',
      evolutionHeading: 'How Socialinės Valandos evolved',
      evolutionLead:
        'From an early dark prototype to the v2.9.0 production platform live at socialinesvalandos.dev. Inspect all three stages side by side.',
      evolutionCompareTitle: 'Before and now: first prototype vs. socialinesvalandos.dev',
      evolutionCompareHint: 'Drag the handle to compare the first release directly against v2.9.0.',
      evolutionFirstLabel: 'First version',
      evolutionNowLabel: 'Now (socialinesvalandos.dev)',
      evolutionOpenLive: 'Open socialinesvalandos.dev',
      evolutionReadStudy: 'Read full case study',
      selectedProjectsHeading: 'Selected projects',
      selectedProjectsIntro:
        'Real software with live links, genuine screenshots, and transparent technical case studies.',
      viewAllProjects: 'All projects',
      readCaseStudy: 'Read case study',
      experimentsHeading: 'Experiments and prototypes',
      experimentsIntro:
        'Smaller working prototypes and active explorations — clearly separated from full projects.',
      viewAllExperiments: 'All experiments',
      craftHeading: 'Transparent AI-assisted engineering',
      craftLead:
        'I openly use AI tools across all of my projects — including Claude while building AI Decision Mirror — while owning the product direction, security boundaries, and final quality.',
      craftParagraphs: [
        'I am not trying to impersonate a veteran corporate engineer or hide how modern software gets built. AI lets me test ideas faster and ship three full iterations where a solo builder might otherwise stop at the first.',
        'At the same time, the hard parts — Supabase RLS policies, 30-second rotating QR verification, HMAC-SHA256 certificate integrity, and the decision to scrap an early UI for a clearer one — always demand human judgment.',
      ],
      craftLinkNow: 'What I am doing now',
      craftLinkUses: 'Tools & AI workflow',
      faqHeading: 'Quick verified facts about Elijas Damarodas',
      faqIntro:
        'Direct, unambiguous answers for visitors and search systems.',
      faqItems: [
        {
          question: 'Who is Elijas Damarodas (Jumpsipidy)?',
          answer:
            'Elijas Damarodas, known online as Jumpsipidy, is an independent digital creator and software builder from Lithuania. His official website is jumpsipidy.online, where he documents his web applications, CLI utilities, and technical experiments.',
        },
        {
          question: 'What is Socialinės Valandos?',
          answer:
            'Socialinės Valandos (socialinesvalandos.dev) is a web platform created by Elijas Damarodas for Lithuanian schools, students, and volunteer organizations. It provides map-based activity discovery, 30-second rotating QR check-ins, organization dashboards, and HMAC-SHA256 verified PDF certificates.',
        },
        {
          question: 'Does Elijas Damarodas use AI tools when building software?',
          answer:
            'Yes — openly across all projects. He used AI tools including Claude while building AI Decision Mirror (future-echoes) and uses AI-assisted development across Socialinės Valandos, jumpsipidy tools, and jumpsipidy.online, paired with manual testing, security review, and architecture decisions.',
        },
        {
          question: 'How can I contact Elijas Damarodas (Jumpsipidy)?',
          answer:
            'You can reach Elijas Damarodas by email at Jumpsipidy.business@gmail.com or via his public GitHub profile at github.com/Jumpsipidy.',
        },
      ],
      journalHeading: 'Journal',
      journalIntro: 'Genuine notes on engineering decisions, redesigns, and lessons learned.',
      viewAllJournal: 'All entries',
      contactHeading: 'Get in touch',
      contactIntro:
        'Questions about Socialinės Valandos, jumpsipidy tools, or a collaboration idea? Reach out by email or on GitHub.',
      contactCta: 'Contact page',
    },
    about: {
      metaTitle: 'About Elijas Damarodas (Jumpsipidy) — Biography',
      metaDescription:
        'Elijas Damarodas (Jumpsipidy), independent developer from Lithuania. Learn about his projects, transparent AI workflow, and current focus.',
      heading: 'About Elijas Damarodas',
      lead:
        'Elijas Damarodas (known online as Jumpsipidy) is an independent digital creator from Lithuania. This site brings my real name, online handle, and verified software work together in one place.',
      sections: {
        whoHeading: 'Who I am',
        whoBody: [
          'I build digital software out of curiosity and a focus on real problems — from Socialinės Valandos (socialinesvalandos.dev), a volunteer-hours verification platform for Lithuanian schools, to jumpsipidy tools, a cross-platform Go terminal setup utility.',
          'Outside of coding, I enjoy PC gaming on Steam and watching romance anime. This website is a long-term digital home built to grow naturally alongside both my engineering work and personality.',
        ],
        identityHeading: 'Elijas Damarodas and Jumpsipidy',
        identityBody: [
          'Jumpsipidy is the handle I publish under across GitHub repositories, tools, and creative builds. Elijas Damarodas and Jumpsipidy are the same person.',
        ],
        approachHeading: 'How I build digital products',
        approachBody: [
          'I start from a concrete problem and ship a testable version early. Socialinės Valandos is the clearest example: iterating from an initial dark prototype all the way to a completely redesigned, fast light-mode v2.9.0 platform.',
          'I keep a clean boundary between active products and rough prototypes so visitors always know the real state of a project.',
        ],
        aiHeading: 'Openly building with AI (including Claude)',
        aiBody: [
          'I use AI assistance across all of my projects — including Claude while building AI Decision Mirror, and AI coding workflows across Socialinės Valandos, jumpsipidy tools, and jumpsipidy.online.',
          'I do not pretend every line was written manually from scratch. At the same time, AI never replaces ownership: database RLS rules, 30-second QR flows, HMAC verification, real browser testing, and design judgment remain squarely my responsibility.',
        ],
        directionHeading: 'Current direction and ambitions',
        directionBody: [
          'I am continuing to deepen my skills across modern web engineering (TypeScript, React, TanStack Start, Astro, PostgreSQL/Supabase), cross-platform Go tooling, and Unity 6 game prototyping — steadily raising the bar on every release.',
        ],
      },
      timelineHeading: 'Public milestones',
      timelineItems: [
        {
          period: 'Summer 2026',
          title: 'AI Decision Mirror and Socialinės Valandos v1',
          summary:
            'Shipped the Claude-assisted AI Decision Mirror prototype alongside the first dark-mode beta of Socialinės Valandos.',
        },
        {
          period: 'Autumn 2026',
          title: 'jumpsipidy tools and Socialinės Valandos v2',
          summary:
            'Released jumpsipidy tools (Go + Bubbletea TUI) and expanded Socialinės Valandos with filterable tasks and HMAC certificate verification.',
        },
        {
          period: 'December 2026',
          title: 'socialinesvalandos.dev v2.9.0 and redesigned jumpsipidy.online',
          summary:
            'Launched the light-mode v2.9.0 redesign with interactive map and 30-second QR check-ins, and rebuilt jumpsipidy.online as a bilingual personal platform.',
        },
      ],
    },
    projects: {
      metaTitle: 'Projects — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'Software projects by Elijas Damarodas (Jumpsipidy): Socialinės Valandos (socialinesvalandos.dev v2.9.0) 3-stage evolution and jumpsipidy tools.',
      heading: 'Projects',
      lead:
        'Core builds with full technical case studies, real production screenshots, visual evolution comparisons, and honest status reporting.',
      filterAll: 'All',
      filterWeb: 'Web platforms',
      filterCli: 'Terminal tools',
      readCaseStudy: 'Read full case study',
      liveDemo: 'Open live site',
      sourceCode: 'Source on GitHub',
      caseStudyLabels: {
        overview: 'Overview',
        evolution: 'Three-stage evolution',
        problem: 'Problem being addressed',
        concept: 'Concept',
        process: 'Design and development process',
        technologies: 'Technologies',
        features: 'Actual implemented features',
        challenges: 'Challenges',
        screenshots: 'Current v2.9.0 screenshots',
        status: 'Current status',
        learned: 'What was learned',
        backToProjects: 'Back to all projects',
        roleLabel: 'Role',
        statusLabel: 'Status',
        linksLabel: 'Links',
      },
    },
    experiments: {
      metaTitle: 'Experiments & Prototypes — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'Prototypes by Elijas Damarodas (Jumpsipidy): Claude-assisted AI Decision Mirror, Oversight: The Watch Tower (Unity 6), and Animation Thingy.',
      heading: 'Experiments',
      lead:
        'A dedicated space for prototypes, works in progress, and technical explorations — stating both the real current state and the AI tools used along the way.',
      distinctionNote:
        'Every entry here is a prototype or active exploration, kept distinct from finished releases.',
      openLive: 'Open prototype',
      viewSource: 'Source on GitHub',
      privateNote: 'Private repository (in progress)',
    },
    now: {
      metaTitle: 'Now — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'What Elijas Damarodas (Jumpsipidy) is currently building: socialinesvalandos.dev v2.9.0, jumpsipidy tools, Oversight: The Watch Tower, and jumpsipidy.online.',
      heading: 'What I am doing now',
      lead:
        'A living snapshot of my current projects, technical focus, and active builds.',
      updatedLabel: 'Updated',
      updatedValue: 'December 2026',
      cards: [
        {
          area: 'Flagship product',
          title: 'Socialinės Valandos (socialinesvalandos.dev v2.9.0)',
          detail:
            'Refining the interactive Lithuania activity map, Privacy Center, 30-second rotating QR check-in flow, and organization dashboard.',
          href: '/en/projects/socialines-valandos/',
          linkText: 'View project evolution',
        },
        {
          area: 'Open source',
          title: 'jumpsipidy tools (Go + Bubbletea)',
          detail:
            'Maintaining Windows and Linux package-manager fallback chains, the 240-app catalog, and TUI ergonomics.',
          href: '/en/projects/jumpsipidy-tools/',
          linkText: 'Read case study',
        },
        {
          area: 'Game prototyping',
          title: 'Oversight: The Watch Tower (Unity 6)',
          detail:
            'Exploring PSX-style horror atmosphere, URP lighting and fog, and C# gameplay systems in Unity 6.',
          href: '/en/experiments/',
          linkText: 'View experiments',
        },
        {
          area: 'Personal web',
          title: 'jumpsipidy.online',
          detail:
            'Growing a fast, bilingual, search-ready home to document projects, prototypes, and honest engineering notes.',
          href: '/en/journal/',
          linkText: 'Read journal',
        },
      ],
    },
    uses: {
      metaTitle: 'Uses & AI Workflow — Elijas Damarodas (Jumpsipidy)',
      metaDescription:
        'The verified tech stack, operating systems, and transparent AI-assisted workflow (including Claude) used by Elijas Damarodas (Jumpsipidy).',
      heading: 'Tools and AI workflow',
      lead:
        'The real stack behind my repositories and an open look at how I work with Claude and AI coding assistants across every project.',
      aiHeading: 'How I work with Claude and AI assistance',
      aiParagraphs: [
        'I openly use AI assistance in all of my projects — including Claude while building AI Decision Mirror, and AI-assisted development across Socialinės Valandos, jumpsipidy tools, and jumpsipidy.online.',
        'My rule is straightforward: use AI to explore faster, draft structure, and untangle bugs, while personally verifying security boundaries (RLS, HMAC, auth), inspecting rendered layouts in real browsers, and taking responsibility for everything I ship.',
      ],
      groups: [
        {
          title: 'Web engineering',
          items: [
            { name: 'TypeScript & React 19', note: 'Core foundation for interactive web apps like Socialinės Valandos.' },
            { name: 'TanStack Start & Astro', note: 'TanStack Start for full-stack apps, Astro for ultra-fast static sites.' },
            { name: 'Tailwind CSS v4 & custom CSS', note: 'Rapid UI work alongside deliberate custom design tokens.' },
          ],
        },
        {
          title: 'Data, security & deployment',
          items: [
            { name: 'Supabase (PostgreSQL + RLS)', note: 'Database, authentication, and server-enforced access policies.' },
            { name: 'Vercel & GitHub Pages', note: 'Automated deployments directly from Git repositories.' },
            { name: 'pdf-lib, qrcode, Leaflet, Recharts', note: 'Signed PDF certificates, QR flows, interactive maps, and analytics.' },
          ],
        },
        {
          title: 'Systems, CLI & games',
          items: [
            { name: 'Go & Bubbletea', note: 'Cross-platform terminal interfaces (jumpsipidy tools).' },
            { name: 'Linux (Pop!_OS) & Windows', note: 'Daily development environment and cross-OS verification.' },
            { name: 'Unity 6 (URP) & C#', note: '3D PSX-inspired horror game prototyping.' },
          ],
        },
      ],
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
        'Contact Elijas Damarodas (Jumpsipidy) via business email Jumpsipidy.business@gmail.com or his verified public GitHub profile.',
      heading: 'Contact',
      lead:
        'Whether you want to ask about Socialinės Valandos, discuss a collaboration, or report an issue on a public repo, reach out directly by email or GitHub.',
      emailCardTitle: 'Business and project email',
      emailCardBody:
        'The fastest direct way to reach Elijas Damarodas (Jumpsipidy) for collaborations, project inquiries, or feedback.',
      emailCta: 'Send an email',
      githubCardTitle: 'GitHub (@Jumpsipidy)',
      githubCardBody:
        'Public repositories, releases, source code, and issue trackers all live on GitHub.',
      githubCta: 'Visit GitHub profile',
      topicsHeading: 'Good reasons to reach out',
      topics: [
        'Questions, feedback, or school onboarding inquiries for Socialinės Valandos (socialinesvalandos.dev).',
        'Ideas, collaborations, or discussions around web apps, CLI tools, and AI-assisted software.',
        'Bug reports and technical suggestions on public repositories like jumpsipidy tools.',
      ],
      privacyNote:
        'For privacy, I only publish my business email and verified GitHub profile here — no personal home address or private contact details.',
    },
    statusLabels: {
      active: 'Live release',
      wip: 'In progress',
      experiment: 'Prototype',
    },
  },
};

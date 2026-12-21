/* All site content lives here. Edit text, links and images without touching app.js.
   Text that changes with the language is written as { en: '…', lt: '…' }. Plain strings are the same in both.
   cover.fit: 'cover' fills the frame (photos, screenshots); 'contain' centres a cut-out device on cover.bg;
   'phone' shows a tall phone that runs off the bottom edge. */
window.SITE = {
  name: 'Vilius Rudelevičius',
  hero: ['Vil', 'ius'],                       // the hero word, split around the image
  heroImages: ['img/hero/oftet-app.jpg', 'img/hero/1.jpg', 'img/hero/2.jpg', 'img/hero/3.jpg', 'img/hero/4.jpg'],
  workImages: ['img/title/w1.jpg', 'img/title/w2.jpg', 'img/title/w3.jpg', 'img/title/w4.jpg'],
  archiveImages: ['img/title/a1.jpg', 'img/title/a2.jpg', 'img/title/a3.jpg', 'img/title/a4.jpg'],
  role: { en: 'Product designer', lt: 'Produkto dizaineris' },
  heroLine: {
    en: 'Product designer turning complex rules into simple screens',
    lt: 'Produkto dizaineris, kuris sudėtingas taisykles paverčia paprastais ekranais'
  },
  heroTag: { en: '[ Based in Lithuania ]', lt: '[ Įsikūręs Lietuvoje ]' },
  email: 'vilius.r5@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vilius-rudelevi%C4%8Dius-265618156/',
  cv: 'files/Vilius-Rudelevicius-CV.pdf',
  location: { en: 'Lithuania', lt: 'Lietuva' },
  timeZone: 'Europe/Vilnius',
  portrait: 'img/portrait.jpg',

  approach: {
    en: 'I design apps and websites end to end, from the first interview to a dev-ready design system, always asking one thing: does this make a hard task feel easy?',
    lt: 'Kuriu programėles ir svetaines nuo pradžios iki galo, nuo pirmojo interviu iki programuotojams paruoštos dizaino sistemos, ir visada klausiu vieno: ar tai palengvina sudėtingą užduotį?'
  },
  open: {
    en: 'I’m open to product design roles and freelance projects. If you are building something complex, I’d love to help make it simple. Feel free to',
    lt: 'Esu atviras produkto dizainerio pozicijoms ir laisvai samdomiems projektams. Jei kuriate kažką sudėtingo, mielai padėsiu tai padaryti paprasta. Drąsiai'
  },

  about: {
    intro: {
      en: 'I’m Vilius, a product designer who turns complex rules into simple screens.',
      lt: 'Esu Vilius, produkto dizaineris, kuris sudėtingas taisykles paverčia paprastais ekranais.'
    },
    body: [
      {
        en: 'For more than four years I have been designing apps, portals and websites. Right now I am designing Oftet, a video job marketplace, from zero to the App Store.',
        lt: 'Jau daugiau nei ketverius metus kuriu programėles, portalus ir svetaines. Šiuo metu kuriu Oftet, vaizdo įrašais paremtą darbo platformą, nuo nulio iki App Store.'
      },
      {
        en: 'Before that I designed the Palanga resort fee portal, where hotels and hosts declare and pay a municipal fee, and a learning platform for 9th and 10th grade students.',
        lt: 'Prieš tai sukūriau Palangos kurortinės rinkliavos portalą, kuriame viešbučiai ir nakvynės teikėjai deklaruoja ir sumoka savivaldybės rinkliavą, bei mokymosi platformą 9–10 klasių mokiniams.'
      },
      {
        en: 'I like the unglamorous part of design: the edge cases, the empty states, the form that a person opens twelve times a year and still understands.',
        lt: 'Man patinka neblizganti dizaino pusė: kraštutiniai atvejai, tušti ekranai ir forma, kurią žmogus atsidaro dvylika kartų per metus ir vis tiek supranta.'
      }
    ],
    services: [
      { en: 'Product strategy & research', lt: 'Produkto strategija ir tyrimai' },
      { en: 'UX flows & prototyping', lt: 'UX srautai ir prototipai' },
      { en: 'UI & design systems', lt: 'UI ir dizaino sistemos' },
      { en: 'Websites & landing pages', lt: 'Svetainės ir nukreipimo puslapiai' },
      { en: 'Motion & micro-interactions', lt: 'Animacijos ir mikrosąveikos' }
    ],
    tools: [
      [{ en: 'Plan', lt: 'Planavimas' }, 'Notion, Miro, FigJam, Maze, Hotjar'],
      [{ en: 'Design', lt: 'Dizainas' }, 'Figma, Photoshop, Illustrator, After Effects'],
      [{ en: 'AI', lt: 'DI' }, 'Claude, Claude Code, ChatGPT, Figma Make']
    ]
  }
};

window.PROJECTS = [
  {
    id: 'oftet-app',
    title: { en: 'Oftet App', lt: 'Oftet programėlė' },
    year: '2025',
    type: { en: 'iOS & Android app', lt: 'iOS ir Android programėlė' },
    roles: [
      { en: 'Product design', lt: 'Produkto dizainas' },
      { en: 'UX research', lt: 'UX tyrimai' },
      { en: 'Design system', lt: 'Dizaino sistema' },
      { en: 'Prototyping', lt: 'Prototipavimas' }
    ],
    text: {
      en: 'A video-first job marketplace. Candidates record a short Video CV instead of writing one, and employers swipe through people instead of reading PDFs. I designed it end to end in under four months: ten in-person interviews, every flow, a 120-component design system and the release to the App Store.',
      lt: 'Vaizdo įrašais paremta darbo platforma. Kandidatai įrašo trumpą vaizdo CV užuot jį rašę, o darbdaviai perbraukia žmones užuot skaitę PDF. Ją sukūriau nuo pradžios iki galo per mažiau nei keturis mėnesius: dešimt gyvų interviu, visi srautai, 120 komponentų dizaino sistema ir išleidimas į App Store.'
    },
    link: 'https://www.oftet.com/',
    cover: { src: 'img/oftet-app/cover-scene.jpg', fit: 'cover' },   /* rendered from cover.webp, see README */
    images: ['img/oftet-app/home-feed.jpg', 'img/oftet-app/onboarding.jpg', 'img/oftet-app/key-1.jpg', 'img/oftet-app/apply-1.jpg', 'img/oftet-app/discovery.jpg', 'img/oftet-app/design-system-1.jpg', 'img/oftet-app/wireframes-1.jpg', 'img/oftet-app/messages.jpg', 'img/oftet-app/user-flow.jpg']
  },
  {
    id: 'oftet-web',
    title: 'Oftet Web',
    year: '2025',
    type: { en: 'Responsive web app', lt: 'Prisitaikanti internetinė programa' },
    roles: [
      { en: 'Product design', lt: 'Produkto dizainas' },
      { en: 'Interaction design', lt: 'Sąveikos dizainas' },
      { en: 'Landing page', lt: 'Nukreipimo puslapis' },
      { en: 'Design system', lt: 'Dizaino sistema' }
    ],
    text: {
      en: 'Taking the video hiring marketplace from the phone to the browser: role-based onboarding, a vertical video feed, a step-by-step profile builder, map search and messages. Designed in under three months, now used by 1,300+ people a month in 16 markets.',
      lt: 'Vaizdo įrašų įdarbinimo platformą perkėliau iš telefono į naršyklę: atskiri pirmieji žingsniai kandidatams ir darbdaviams, vertikalus vaizdo įrašų srautas, profilio kūrimas žingsnis po žingsnio, paieška žemėlapyje ir žinutės. Sukurta per mažiau nei tris mėnesius, dabar ja kas mėnesį naudojasi 1 300+ žmonių 16 rinkų.'
    },
    link: 'https://www.oftet.com/',
    cover: { src: 'img/oftet-web/cover.jpg', fit: 'cover' },
    images: ['img/oftet-web/home-candidate.jpg', 'img/oftet-web/home-employer.jpg', 'img/oftet-web/onb-role.jpg', 'img/oftet-web/feed-firstrun.jpg', 'img/oftet-web/create-step3.jpg', 'img/oftet-web/map-panel.jpg', 'img/oftet-web/messages.jpg', 'img/oftet-web/dash-verified.jpg']
  },
  {
    id: 'palanga',
    title: { en: 'Palanga Resort Fee Portal', lt: 'Palangos kurortinės rinkliavos portalas' },
    year: '2024',
    type: { en: 'GovTech portal', lt: 'GovTech portalas' },
    roles: [
      { en: 'Product design', lt: 'Produkto dizainas' },
      { en: 'Form design', lt: 'Formų dizainas' },
      { en: 'Design system', lt: 'Dizaino sistema' }
    ],
    text: {
      en: 'A desktop portal where hotels, guesthouses and hosts declare and pay Palanga’s local resort fee in one sitting. The form works out billable and exempt nights for every property, a cart settles several months in one payment, and every message stays attached to its declaration. Built with UAB Lexita for Palanga City Municipality.',
      lt: 'Kompiuterio portalas, kuriame viešbučiai, svečių namai ir nakvynės teikėjai vienu prisėdimu deklaruoja ir sumoka Palangos vietinę rinkliavą. Forma pati apskaičiuoja apmokestinamas ir lengvatines nakvynes kiekvienam objektui, krepšelis leidžia kelis mėnesius apmokėti vienu mokėjimu, o kiekviena žinutė lieka susieta su savo deklaracija. Sukurta kartu su UAB Lexita Palangos miesto savivaldybei.'
    },
    link: '',
    cover: { src: 'img/palanga/cover.webp', fit: 'contain', bg: '#dfe6ef' },
    images: ['img/palanga/palanga.jpg', 'img/palanga/declarations.jpg', 'img/palanga/new-decl-physical.jpg', 'img/palanga/cart.jpg', 'img/palanga/inbox.jpg', 'img/palanga/faq.jpg', 'img/palanga/components.jpg']
  },
  {
    id: 'payra',
    title: 'Payra',
    year: '2025',
    type: { en: 'Marketing website', lt: 'Rinkodaros svetainė' },
    roles: [
      { en: 'Web design', lt: 'Svetainių dizainas' },
      { en: 'Art direction', lt: 'Vizualinė kryptis' },
      { en: 'Responsive', lt: 'Prisitaikantis dizainas' }
    ],
    text: {
      en: 'A website that explains a payroll product in plain words: one promise above the fold, real product UI in every section instead of illustrations, and a three-step story from adding your team to running payroll in one click.',
      lt: 'Svetainė, kuri paprastais žodžiais paaiškina darbo užmokesčio produktą: vienas pažadas pirmame ekrane, tikra produkto sąsaja kiekvienoje sekcijoje vietoj iliustracijų ir trijų žingsnių istorija nuo komandos pridėjimo iki atlyginimų išmokėjimo vienu paspaudimu.'
    },
    link: '',
    cover: { src: 'img/payra/cover.jpg', fit: 'cover' },
    images: ['img/payra/s1.jpg', 'img/payra/s2.jpg', 'img/payra/s3.jpg', 'img/payra/s4.jpg', 'img/payra/s5.jpg']
  },
  {
    id: 'finomark',
    title: 'FinoMark',
    year: '2025',
    type: { en: 'Homepage redesign', lt: 'Pradžios puslapio redizainas' },
    roles: [
      { en: 'Web design', lt: 'Svetainių dizainas' },
      'UX',
      { en: 'Fintech', lt: 'Finansų technologijos' }
    ],
    text: {
      en: 'A new homepage for a crowdlending platform supervised by the Bank of Lithuania. The page splits into two clear paths, a business loan in 48 hours and investing in Lithuanian companies, backed by live numbers, current projects and a loan calculator.',
      lt: 'Naujas pradžios puslapis sutelktinio finansavimo platformai, kurią prižiūri Lietuvos bankas. Puslapis skyla į du aiškius kelius, paskolą verslui per 48 valandas ir investavimą į Lietuvos įmones, o juos sustiprina gyvi skaičiai, aktualūs projektai ir paskolos skaičiuoklė.'
    },
    link: '',
    cover: { src: 'img/finomark/s1.jpg', fit: 'cover' },
    images: ['img/finomark/s1.jpg', 'img/finomark/s2.jpg', 'img/finomark/s3.jpg', 'img/finomark/s4.jpg', 'img/finomark/before.jpg']
  },
  {
    id: 'tennico',
    title: 'Tennico',
    year: '2025',
    type: { en: 'Website', lt: 'Svetainė' },
    roles: [
      { en: 'Web design', lt: 'Svetainių dizainas' },
      { en: 'Art direction', lt: 'Vizualinė kryptis' },
      'EN / LT'
    ],
    text: {
      en: 'A bold, bilingual website for a tennis academy: big condensed type, real players in every photo and training programmes laid out by level, from foundation to performance.',
      lt: 'Drąsi dvikalbė teniso akademijos svetainė: didelis siauras šriftas, tikri žaidėjai kiekvienoje nuotraukoje ir treniruočių programos, išdėstytos pagal lygį nuo pradedančiųjų iki pažengusiųjų.'
    },
    link: '',
    cover: { src: 'img/tennico/tennico.jpg', fit: 'cover' },
    images: ['img/tennico/tennico.jpg', 'img/tennico/tennico_prog.jpg', 'img/tennico/tennico_about.jpg', 'img/tennico/tennico_contact.jpg']
  }
];

/* Projects shown on the home page, in this order */
window.SELECTED = ['oftet-app', 'oftet-web', 'palanga', 'payra'];

/* Archive list. project: an id from PROJECTS makes the row a link. */
window.ARCHIVE = [
  { title: { en: 'Oftet App', lt: 'Oftet programėlė' }, type: { en: 'iOS & Android app', lt: 'iOS ir Android programėlė' }, year: '2025', img: 'img/oftet-app/home-feed.jpg', project: 'oftet-app' },
  { title: 'Oftet Web', type: { en: 'Responsive web app', lt: 'Internetinė programa' }, year: '2025', img: 'img/oftet-web/home-candidate.jpg', project: 'oftet-web' },
  { title: { en: 'Oftet Design System', lt: 'Oftet dizaino sistema' }, type: { en: 'Design system', lt: 'Dizaino sistema' }, year: '2025', img: 'img/oftet-app/design-system-1.jpg', project: 'oftet-app' },
  { title: { en: 'Reward Offer', lt: 'Atlygio pasiūlymas' }, type: { en: 'Mobile UX concept', lt: 'Mobilios UX koncepcija' }, year: '2025', img: 'img/archive/reward.jpg' },
  { title: 'Payra', type: { en: 'Marketing website', lt: 'Rinkodaros svetainė' }, year: '2025', img: 'img/payra/cover.jpg', project: 'payra' },
  { title: 'FinoMark', type: { en: 'Homepage redesign', lt: 'Pradžios puslapio redizainas' }, year: '2025', img: 'img/finomark/s1.jpg', project: 'finomark' },
  { title: 'Tennico', type: { en: 'Tennis academy website', lt: 'Teniso akademijos svetainė' }, year: '2025', img: 'img/tennico/tennico.jpg', project: 'tennico' },
  { title: { en: 'Podology Clinic', lt: 'Podologijos kabinetas' }, type: { en: 'Clinic website', lt: 'Klinikos svetainė' }, year: '2025', img: 'img/archive/asis.jpg' },
  { title: { en: 'Palanga Resort Fee Portal', lt: 'Palangos rinkliavos portalas' }, type: { en: 'GovTech portal', lt: 'GovTech portalas' }, year: '2024', img: 'img/palanga/declarations.jpg', project: 'palanga' },
  { title: 'Pilietiškumo pagrindai', type: { en: 'Learning platform', lt: 'Mokymosi platforma' }, year: '2023', img: 'img/archive/pilietiskumas.jpg' }
];

/* Interface words. {i} and {n} are filled in by the code. */
window.UI = {
  en: {
    langName: 'English',
    docTitle: 'Product Designer',
    metaDesc: 'Product designer turning complex rules into simple screens. Apps, portals and websites, based in Lithuania.',
    skip: 'Skip to content',
    home: 'Home', work: 'Work', archive: 'Archive', about: 'About',
    menu: 'Menu', close: 'Close', menuLabel: '[ Menu ]', getInTouch: 'Get in touch', language: 'Language', darkMode: 'Dark mode',
    approach: '[ Approach ]', moreAbout: 'More about me',
    selected: 'Selected work', seeAll: 'See all work',
    workTitle: ['Made', 'simple'], workLabel: '[ Work ]',
    workIntro: 'A selection of product work: apps, portals and websites where the hard part was making it simple.',
    archiveTitle: ['The', 'archive'], archiveLabel: '[ Archive ]',
    archiveIntro: 'Everything in one list: product work, websites, concepts and experiments from the last few years.',
    colProject: 'Project', colType: 'Type', colYear: 'Year',
    aboutLabel: '[ About ]', servicesLabel: '[ Services ]', toolsLabel: '[ Tools ]', talk: 'Let’s talk',
    portraitAlt: 'Portrait of Vilius Rudelevičius',
    visit: 'Visit website', next: 'Next project', imageOf: 'image {i} of {n}',
    open: '[ Open ]', contact: '[ Contact ]', email: 'Email :', cv: 'CV :', download: 'Download PDF', sayHello: 'say hello'
  },
  lt: {
    langName: 'Lietuviškai',
    docTitle: 'Produkto dizaineris',
    metaDesc: 'Produkto dizaineris, kuris sudėtingas taisykles paverčia paprastais ekranais. Programėlės, portalai ir svetainės, Lietuva.',
    skip: 'Pereiti prie turinio',
    home: 'Pradžia', work: 'Darbai', archive: 'Archyvas', about: 'Apie',
    menu: 'Meniu', close: 'Uždaryti', menuLabel: '[ Meniu ]', getInTouch: 'Susisiekti', language: 'Kalba', darkMode: 'Tamsi tema',
    approach: '[ Požiūris ]', moreAbout: 'Daugiau apie mane',
    selected: 'Atrinkti darbai', seeAll: 'Visi darbai',
    workTitle: ['Paprasti', 'sprendimai'], workLabel: '[ Darbai ]',
    workIntro: 'Produkto darbų rinkinys: programėlės, portalai ir svetainės, kuriose sunkiausia buvo viską padaryti paprasta.',
    archiveTitle: ['Visas', 'archyvas'], archiveLabel: '[ Archyvas ]',
    archiveIntro: 'Viskas viename sąraše: produktų dizainas, svetainės, koncepcijos ir eksperimentai iš pastarųjų kelerių metų.',
    colProject: 'Projektas', colType: 'Tipas', colYear: 'Metai',
    aboutLabel: '[ Apie ]', servicesLabel: '[ Paslaugos ]', toolsLabel: '[ Įrankiai ]', talk: 'Pasikalbėkime',
    portraitAlt: 'Vilius Rudelevičius, portretas',
    visit: 'Aplankyti svetainę', next: 'Kitas projektas', imageOf: 'paveikslas {i} iš {n}',
    open: '[ Atviras pasiūlymams ]', contact: '[ Kontaktai ]', email: 'El. paštas :', cv: 'CV :', download: 'Atsisiųsti PDF', sayHello: 'parašykite'
  }
};

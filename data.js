/* All site content lives here. Edit text, links and images without touching app.js.
   Text that changes with the language is written as { en: '…', lt: '…' }. Plain strings are the same in both.
   cover.fit: 'cover' fills the frame (photos, screenshots); 'contain' centres a cut-out device on cover.bg;
   'phone' shows a tall phone that runs off the bottom edge. */
window.SITE = {
  name: 'Vilius Rudelevičius',
  hero: ['Vil', 'ius'],                       // the hero word, split around the image
  heroImages: ['img/hero/oftet-app.jpg', 'img/hero/1.jpg', 'img/hero/pilietiskumas.jpg', 'img/hero/palanga.jpg'],
  // moving character in the Work title: a Lottie (vector) file. view: the part of its 512x387 canvas to show; still: its first frame
  // "Loudspeaker" by Kelly Loh, https://lottiefiles.com/animations/loudspeaker-HxOsOdywTt (Lottie Simple License)
  workArt: { file: 'img/title/loudspeaker.json', view: '34 7 416 348', still: 'img/title/loudspeaker-still.svg' },
  archiveImages: ['img/title/a1.jpg', 'img/title/a2.jpg', 'img/title/a3.jpg', 'img/title/a4.jpg'],
  role: { en: 'Digital product designer', lt: 'Skaitmeninių produktų dizaineris' },
  heroLine: {
    en: 'Digital product designer turning complex rules into simple screens',
    lt: 'Skaitmeninių produktų dizaineris, kuris sudėtingas taisykles paverčia paprastais ekranais'
  },
  heroTag: { en: '[ Based in Lithuania ]', lt: '[ Įsikūręs Lietuvoje ]' },
  email: 'vilius.r5@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vilius-rudelevi%C4%8Dius-265618156/',
  cv: 'files/Vilius-Rudelevicius-CV.pdf',
  location: { en: 'Lithuania', lt: 'Lietuva' },
  timeZone: 'Europe/Vilnius',
  portrait: 'img/portrait-vilius.webp',   // cut-out with a transparent background

  approach: {
    en: 'I design apps and websites end to end, from the first interview to a dev-ready design system, always asking one thing: does this make a hard task feel easy?',
    lt: 'Kuriu programėles ir svetaines nuo pradžios iki galo, nuo pirmojo interviu iki programuotojams paruoštos dizaino sistemos, ir visada klausiu vieno: ar tai palengvina sudėtingą užduotį?'
  },
  open: {
    en: 'I’m open to product design roles and freelance projects. If you are building something complex, I’d love to help make it simple. Feel free to',
    lt: 'Esu atviras produkto dizainerio pozicijoms ir laisvai samdomiems projektams. Jei kuriate kažką sudėtingo, mielai padėsiu tai padaryti paprasta. Drąsiai'
  },

  about: {
    body: [
      {
        en: 'For more than four years I have been designing apps, portals and websites. Right now I am designing Oftet, a video job marketplace, from zero to the App Store.',
        lt: 'Jau daugiau nei ketverius metus kuriu programėles, portalus ir svetaines. Šiuo metu kuriu Oftet, vaizdo įrašais paremtą darbo platformą, nuo nulio iki App Store.'
      },
      {
        en: 'Before that I designed the Palanga resort fee portal, where hotels and hosts declare and pay a municipal fee, and a learning platform for 9th and 10th grade students.',
        lt: 'Prieš tai sukūriau Palangos kurortinės rinkliavos portalą, kuriame viešbučiai ir nakvynės teikėjai deklaruoja ir sumoka savivaldybės rinkliavą, bei mokymosi platformą 9–10 klasių mokiniams.'
      }
    ],
    services: [
      { en: 'Product strategy & research', lt: 'Produkto strategija ir tyrimai' },
      { en: 'UX flows & prototyping', lt: 'UX srautai ir prototipai' },
      { en: 'UI & design systems', lt: 'UI ir dizaino sistemos' },
      { en: 'Websites & landing pages', lt: 'Svetainės ir nukreipimo puslapiai' },
      { en: 'Motion & micro-interactions', lt: 'Animacijos ir mikrosąveikos' }
    ],
    city: 'Kaunas'                      // shown as [ Kaunas ] under Based in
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
    cover: { src: 'img/oftet-app/cover-photo.webp', fit: 'cover', pos: '50% 27%' },   /* a tall photo: pos picks the part the card shows (the phone and both hands) */
    stores: { ios: 'https://apps.apple.com/lt/app/oftet-video-job-platform/id6736522099', android: 'https://play.google.com/store/apps/details?id=com.oftet.app' }   // the page itself is the case study in CASES below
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
    // the page itself is the case study in CASES below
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
    link: 'https://vietinerinkliava.palanga.lt/',
    cover: { src: 'img/palanga/cover-photo.webp', fit: 'cover' },
    // the page itself is the case study in CASES below
  },
  {
    id: 'pilietiskumas',
    title: { en: 'Citizenship Basics', lt: 'Pilietiškumo pagrindai' },
    year: '2023',
    type: { en: 'Learning platform', lt: 'Mokymosi platforma' },
    roles: [
      { en: 'Product design', lt: 'Produkto dizainas' },
      { en: 'User flows', lt: 'Vartotojo srautai' },
      { en: 'UI design', lt: 'Sąsajos dizainas' }
    ],
    text: {
      en: 'A civic education platform for 9th and 10th grade students. The homepage splits into two clear paths, one for each grade, so students start from their own year. I designed it at UAB Lexita, from user flows and wireframes to the final UI, to keep the content engaging and easy to navigate for teenagers.',
      lt: 'Pilietinio ugdymo platforma 9–10 klasių mokiniams. Pradžios puslapis skyla į du aiškius kelius, po vieną kiekvienai klasei, todėl mokinys iškart pradeda nuo savosios. Ją sukūriau dirbdamas UAB Lexita, nuo vartotojo srautų ir ekranų eskizų iki galutinės sąsajos, kad turinys paaugliams būtų įtraukiantis ir jame būtų lengva susigaudyti.'
    },
    link: '',
    cover: { src: 'img/pilietiskumas/cover.webp', fit: 'cover' },
    images: ['img/pilietiskumas/cover.webp', 'img/archive/pilietiskumas.jpg']
  }
];

/* Projects shown on the home page, in this order */
window.SELECTED = ['oftet-app', 'oftet-web', 'palanga', 'pilietiskumas'];

/* Archive list. project: an id from PROJECTS makes the row a link. */
/* Tech stack on the home page, above Selected work (taken from the portfolio-motion site).
   Each tool has an inline SVG logo, or `sym`: short text drawn in its place. */
/* Case studies shown on a project page instead of its image column (see caseStudy in app.js), keyed by project id.
   Top of the page: hero (app screens, shown in the phone carousel) or cover { img, w, h } (one wide picture).
   details: [heading, [lines]]; stats?: numbers under the details, as in a stats block.
   story, read top to bottom: { h2, sub? } starts a numbered section; { h3 } a heading inside it;
   { p: [text or { quote }] }; { list: [[label, text] or text] }; { decision: { intro?, challenge, decision, why } };
   { img, w, h, cap?, narrow? } (cap: caption under it; narrow: square shots at text width);
   { pair: [img, img] } (each may have a cap); { stats: [{ value, pre?, suffix?, group?, text }] } count up when shown.
   Ported from the portfolio-motion project (cases.js + cases-lt.js). */
window.CASES = {
  'oftet-app': {
    title: { en: 'Oftet: hiring built around a two-minute video', lt: 'Oftet: įdarbinimas, sukurtas aplink dviejų minučių vaizdo įrašą' },
    summary: { en: 'Oftet is the revolutionary video-first job platform. Discover your next career move or find the perfect candidate with a swipe.', lt: 'Oftet – revoliucinė vaizdo įrašais paremta darbo platforma. Raskite kitą karjeros žingsnį ar tinkamą kandidatą vienu perbraukimu.' },
    hero: [
      'img/oftet-app/screens/1.jpg',
      'img/oftet-app/screens/2.jpg',
      'img/oftet-app/screens/3.jpg',
      'img/oftet-app/screens/4.jpg',
      'img/oftet-app/screens/5.jpg',
      'img/oftet-app/screens/6.jpg',
      'img/oftet-app/screens/7.jpg'
    ],
    details: [
      [{ en: 'Role', lt: 'Vaidmuo' }, ['UX/UI', { en: 'Product Designer', lt: 'Produkto dizaineris' }]],
      [{ en: 'Timeline', lt: 'Trukmė' }, [{ en: 'Under 4 months', lt: 'Mažiau nei 4 mėnesiai' }, '2025']],
      [
        { en: 'Team', lt: 'Komanda' },
        [{ en: 'Founder', lt: 'Įkūrėjas' }, { en: '2 developers', lt: '2 programuotojai' }]
      ],
      [{ en: 'Tools', lt: 'Įrankiai' }, ['Figma, Maze, Trello, Slack']]
    ],
    story: [
      { h2: { en: 'Introduction', lt: 'Įvadas' } },
      {
        p: [
          { en: 'When I joined the startup Oftet, the company was in an early stage of expansion, aiming to create a new kind of job search and hiring platform. This created a need for a product that would be simple, innovative, and user-friendly — especially given that, these days, both job seekers and employers face real challenges throughout the process.', lt: 'Kai prisijungiau prie startuolio Oftet, įmonė buvo ankstyvoje plėtros stadijoje ir siekė sukurti naujo tipo darbo paieškos ir įdarbinimo platformą. Reikėjo produkto, kuris būtų paprastas, inovatyvus ir patogus – juolab kad šiandien tiek darbo ieškantieji, tiek darbdaviai susiduria su tikrais iššūkiais viso proceso metu.' },
          { en: 'Job seekers often struggle to stand out beyond a static CV, while employers spend significant time screening candidates before ever seeing how they actually communicate or fit their team culture. Oftet’s answer to this was a video-first approach to job matching — letting candidates show their personality and motivation upfront, and giving employers a faster, more authentic way to evaluate fit.', lt: 'Darbo ieškantiems dažnai sunku išsiskirti statišku CV, o darbdaviai daug laiko skiria kandidatų atrankai, dar nematę, kaip šie iš tikrųjų bendrauja ir ar tiks komandos kultūrai. Oftet atsakymas – vaizdo įrašais paremtas darbo ir kandidatų suderinimas: kandidatai iš karto parodo savo asmenybę ir motyvaciją, o darbdaviai gauna greitesnį ir tikresnį būdą įvertinti tinkamumą.' },
          { en: 'As the product’s designer, I was responsible for the end-to-end UX/UI — from early concept and user research through to the design system and interactive prototypes — working closely with the founding team to shape both the candidate and employer experience.', lt: 'Kaip produkto dizaineris buvau atsakingas už visą UX/UI – nuo ankstyvos koncepcijos ir vartotojų tyrimų iki dizaino sistemos ir interaktyvių prototipų – glaudžiai dirbdamas su įkūrėjų komanda, kad suformuotume ir kandidato, ir darbdavio patirtį.' }
        ]
      },
      { h2: { en: 'Problem statement', lt: 'Problema' } },
      {
        p: [
          { en: 'A CV is a poor proxy for whether someone will actually fit a job. It’s especially poor in the roles Oftet focuses on first — kitchen staff, retail, delivery, hospitality — where the deciding factor is rarely a bullet-pointed skill and almost always something you’d only sense by talking to the person: reliability, attitude under pressure, whether they’d get along with the existing crew.', lt: 'CV prastai parodo, ar žmogus iš tikrųjų tiks darbui. Ypač prastai – pozicijose, nuo kurių Oftet pradeda: virtuvės darbuotojai, prekyba, pristatymas, svetingumas. Čia lemia retai sąraše surašytas įgūdis, o beveik visada tai, ką pajustum tik pasikalbėjęs su žmogumi: patikimumas, požiūris spaudimo metu, ar jis sutars su esama komanda.' },
          { en: 'Candidates can’t show how they talk about their work on a PDF, and employers can’t sense personality, motivation, or workplace culture fit until the first interview — by which point both sides have already spent the time getting there. For roles with high turnover and thin margins, that upfront cost is exactly what keeps positions unfilled longer than they need to be.', lt: 'Kandidatai PDF faile negali parodyti, kaip kalba apie savo darbą, o darbdaviai negali pajusti asmenybės, motyvacijos ar tinkamumo darbo kultūrai iki pirmojo pokalbio – o tada abi pusės jau būna sugaišusios laiko. Pozicijose su didele kaita ir mažomis maržomis būtent ši pradinė kaina ir lemia, kad vietos lieka neužpildytos ilgiau nei reikia.' },
          { en: 'Oftet tries to move that signal earlier in the funnel: candidates record a Video CV, or a faster Fast CV when they want something lighter-weight, instead of writing one. Employers browse a feed the way they’d browse a social app — swiping through people, not parsing keyword-matched resumes — before either side commits to a real conversation.', lt: 'Oftet stengiasi šį signalą perkelti į ankstesnį etapą: kandidatai įrašo vaizdo CV arba greitesnį „Greitąjį CV“, kai nori kažko paprastesnio, užuot rašę CV. Darbdaviai naršo srautą taip, kaip naršytų socialinį tinklą – perbraukdami žmones, o ne narpliodami pagal raktažodžius atrinktus gyvenimo aprašymus – dar prieš abiem pusėms pradedant tikrą pokalbį.' }
        ]
      },
      { h2: { en: 'Solution', lt: 'Sprendimas' } },
      {
        p: [
          { en: 'Oftet replaces the written CV with a short video and turns the employer’s search into a feed — a candidate records a Video CV instead of writing one, and an employer picks the right fit in seconds by scanning cards, not reading profiles.', lt: 'Oftet rašytinį CV pakeičia trumpu vaizdo įrašu, o darbdavio paiešką paverčia srautu: kandidatas įrašo vaizdo CV vietoje rašytinio, o darbdavys per kelias sekundes išsirenka tinkamą žmogų, peržvelgdamas korteles, o ne skaitydamas profilius.' }
        ]
      },
      { h2: { en: 'Research & discovery', lt: 'Tyrimai ir atradimai' } },
      {
        p: [
          { en: 'If recording yourself talking feels awkward, the entire Video CV premise fails at the first step — so before drawing it, I treated that screen as a research question, not a UI one.', lt: 'Jei kalbėti į kamerą nepatogu, visa vaizdo CV idėja žlunga pačiame pirmame žingsnyje. Todėl prieš piešdamas šį ekraną, jį laikiau tyrimo, o ne sąsajos klausimu.' },
          { en: 'Across candidates and employers, the underlying job-to-be-done was consistent: get a read on fit without spending the time a written application or a full interview demands. Candidates wanted to be judged as a person, fast. Employers wanted to triage a stack of applicants in seconds, not minutes.', lt: 'Tiek kandidatams, tiek darbdaviams pagrindinė užduotis buvo ta pati: suprasti, ar tinka, neskiriant laiko, kurio reikalauja rašytinė paraiška ar pilnas pokalbis. Kandidatai norėjo, kad juos greitai įvertintų kaip žmones. Darbdaviai norėjo atsirinkti kandidatus per sekundes, o ne minutes.' }
        ]
      },
      {
        list: [
          [
            { en: 'Interviews & usability testing', lt: 'Interviu ir naudojimo testavimas' },
            { en: 'Wrote a Lithuanian-language interview script and a usability-testing template specifically for the Video CV recording flow. Ran 10 in-person interviews, watching each person use the app live rather than relying on self-reported feedback, and mapped friction points through affinity mapping afterward.', lt: 'Parengiau interviu scenarijų lietuvių kalba ir naudojimo testavimo šabloną būtent vaizdo CV įrašymo srautui. Atlikau 10 interviu gyvai, stebėdamas, kaip kiekvienas žmogus naudoja programėlę, o ne pasikliaudamas jų pačių atsiliepimais, ir po to giminingumo žemėlapiu sudėliojau trukdžius.' }
          ],
          [
            { en: 'Jobs-to-be-done', lt: 'Atliekamos užduotys (Jobs-to-be-done)' },
            { en: 'Interviews on both sides converged on one job: get a read on fit without the time a written application or a full interview demands. That framed every decision downstream, from the skippable recording flow to the employer’s feed.', lt: 'Interviu abiejose pusėse susivedė į vieną užduotį: suprasti, ar tinka, neskiriant laiko rašytinei paraiškai ar pilnam pokalbiui. Tai nulėmė kiekvieną tolesnį sprendimą – nuo praleidžiamo įrašymo srauto iki darbdavio srauto.' }
          ]
        ]
      },
      { img: 'img/oftet-app/research-1.jpg', w: 1600, h: 1084 },
      { img: 'img/oftet-app/research-2.jpg', w: 1600, h: 1063 },
      {
        h2: { en: 'App structure', lt: 'Programėlės struktūra' },
        sub: { en: 'One app, two very different maps.', lt: 'Viena programėlė, du labai skirtingi žemėlapiai.' }
      },
      {
        p: [
          { en: 'Candidates and employers barely share any screens — the only thing connecting the two sides is the Video CV itself, moving from one map into the other.', lt: 'Kandidatai ir darbdaviai beveik nesidalija ekranais – abi puses sieja tik pats vaizdo CV, keliaujantis iš vieno žemėlapio į kitą.' }
        ]
      },
      { img: 'img/oftet-app/app-structure.jpg', w: 1600, h: 1521 },
      { h2: { en: 'User flow', lt: 'Vartotojo srautas' } },
      {
        p: [
          { en: 'The one flow most of the redesign hangs off: going from a job card to a submitted application without breaking away to shoot a video from scratch every time — and its mirror image on the employer side, turning a video into a live job advert, with Boost as an optional branch rather than a blocking step.', lt: 'Srautas, ant kurio laikosi didžioji dalis pertvarkymo: nuo darbo kortelės iki pateiktos paraiškos, nereikalaujant kaskart filmuoti vaizdo įrašo iš naujo. Ir jo atspindys darbdavio pusėje – vaizdo įrašo pavertimas veikiančiu darbo skelbimu, kur iškėlimas yra pasirenkama šaka, o ne privalomas žingsnis.' }
        ]
      },
      { img: 'img/oftet-app/user-flow.jpg', w: 1600, h: 1106 },
      {
        h2: { en: 'Wireframes & prototyping', lt: 'Vielos rėmeliai ir prototipai' },
        sub: { en: 'Every flow starts low-fidelity, on purpose.', lt: 'Kiekvienas srautas sąmoningai pradedamas nuo eskizo.' }
      },
      {
        p: [
          { en: 'Wireframes first means the review conversation with leadership is about the flow and its edge cases, not button colors. The candidate and employer sides below cover eight sections between them — onboarding, video recording, the main feed, chat, business profile, Boost, and settings.', lt: 'Vielos rėmeliai pirmiausia reiškia, kad peržiūroje su vadovais kalbama apie srautą ir kraštutinius atvejus, o ne apie mygtukų spalvas. Žemiau esančios kandidato ir darbdavio pusės kartu apima aštuonias dalis: įvadą, vaizdo įrašymą, pagrindinį srautą, pokalbius, verslo profilį, iškėlimą ir nustatymus.' }
        ]
      },
      {
        pair: [
          { img: 'img/oftet-app/wireframes-1.jpg', w: 1600, h: 1600 },
          { img: 'img/oftet-app/wireframes-2.jpg', w: 1600, h: 1600 }
        ]
      },
      { h2: { en: 'Design system', lt: 'Dizaino sistema' } },
      {
        p: [
          { en: 'A component library of 120 elements, color tokens, and a typography scale. All built as a single Figma page appropriate for an early-stage product.', lt: '120 elementų komponentų biblioteka, spalvų žetonai ir tipografijos skalė. Viskas sudėta į vieną Figma puslapį, tinkantį ankstyvos stadijos produktui.' },
          { en: 'The system was designed to grow with the product, not ahead of it.', lt: 'Sistema sukurta augti kartu su produktu, o ne jį aplenkti.' }
        ]
      },
      { img: 'img/oftet-app/design-system-1.jpg', w: 1600, h: 1221 },
      { img: 'img/oftet-app/design-system-2.jpg', w: 1600, h: 1217 },
      {
        h2: { en: 'Key design', lt: 'Pagrindiniai sprendimai' },
        sub: { en: 'Each screen answers one question: does this get a decision made faster?', lt: 'Kiekvienas ekranas atsako į vieną klausimą: ar tai padeda greičiau priimti sprendimą?' }
      },
      {
        p: [
          { en: 'For the candidate, that’s “will this be seen.” For the employer, it’s “can I tell if this person’s worth a message.” Everything else in the UI is in service of one of those two.', lt: 'Kandidatui tai „ar mane pamatys“. Darbdaviui – „ar suprasiu, ar šiam žmogui verta parašyti“. Visa kita sąsajoje tarnauja vienam iš šių dviejų klausimų.' }
        ]
      },
      {
        pair: [{ img: 'img/oftet-app/key-1.jpg', w: 1600, h: 1600 }, { img: 'img/oftet-app/key-2.jpg', w: 1600, h: 1600 }]
      },
      {
        h2: { en: 'Onboarding', lt: 'Pradžia' },
        sub: { en: 'What Oftet does, then permissions', lt: 'Kas yra Oftet, o tada leidimai' }
      },
      {
        p: [
          { en: 'The first minute decides whether someone stays. Onboarding has to say what Oftet is, split candidates from employers, get permissions and an account, and still reach a real job video fast. Each role has its own path after the role choice.', lt: 'Pirmoji minutė nulemia, ar žmogus liks. Įvadas turi paaiškinti, kas yra Oftet, atskirti kandidatus nuo darbdavių, gauti leidimus ir paskyrą ir vis tiek greitai parodyti tikrą darbo vaizdo įrašą. Po vaidmens pasirinkimo kiekvienas vaidmuo turi savo kelią.' }
        ]
      },
      { img: 'img/oftet-app/onboarding.jpg', w: 1600, h: 736 },
      {
        h2: { en: 'Home feed', lt: 'Pagrindinis srautas' },
        sub: { en: 'Every job opens as a video', lt: 'Kiekvienas darbas atsidaro kaip vaizdo įrašas' }
      },
      {
        p: [
          { en: 'The home feed works like the short-video apps people already use every day. Each ad fills the screen. The facts a job seeker checks first sit on top of the video: city, company, role and salary, always marked net or gross. Actions live in one rail on the right, within thumb reach.', lt: 'Pagrindinis srautas veikia kaip trumpųjų vaizdo įrašų programėlės, kuriomis žmonės jau naudojasi kasdien. Kiekvienas skelbimas užpildo ekraną. Faktai, kuriuos darbo ieškantis žmogus tikrina pirmiausia, yra ant vaizdo įrašo: miestas, įmonė, pareigos ir atlyginimas, visada pažymėtas kaip neto ar bruto. Veiksmai sudėti viename stulpelyje dešinėje, pasiekiami nykščiu.' }
        ]
      },
      {
        list: [
          { en: 'Salary is on the first screen, never behind a tap', lt: 'Atlyginimas matomas pirmame ekrane, niekada ne po paspaudimu' },
          { en: 'Apply, Chat, Save and Share stay in the same place on every ad', lt: 'Kandidatuoti, Pokalbis, Išsaugoti ir Dalintis yra toje pačioje vietoje kiekviename skelbime' },
          { en: 'The full description slides up over the video, so you keep your place in the feed', lt: 'Visas aprašymas iškyla virš vaizdo įrašo, todėl neprarandate vietos sraute' },
          { en: 'The company logo opens the employer page', lt: 'Įmonės logotipas atidaro darbdavio puslapį' }
        ]
      },
      { img: 'img/oftet-app/home-feed.jpg', w: 1600, h: 1600, narrow: true },
      {
        h2: { en: 'Apply flow', lt: 'Kandidatavimas' },
        sub: { en: 'Two paths, depending on what you already have', lt: 'Du keliai, priklausomai nuo to, ką jau turite' }
      },
      {
        p: [
          { en: 'Tapping Apply checks one thing: does this person already have a profile card? If not, a four-step setup builds one. If they do, applying takes a single screen.', lt: 'Paspaudus „Kandidatuoti“ tikrinamas vienas dalykas: ar žmogus jau turi profilio kortelę? Jei ne, ją sukuria keturių žingsnių eiga. Jei turi, kandidatuoti užtenka vieno ekrano.' }
        ]
      },
      { img: 'img/oftet-app/apply-1.jpg', w: 1600, h: 736 },
      { img: 'img/oftet-app/apply-2.jpg', w: 1600, h: 736 },
      {
        h2: { en: 'Discovery', lt: 'Paieška' },
        sub: { en: 'Find work by place, not only by keyword', lt: 'Darbų paieška pagal vietą, ne tik pagal raktažodį' }
      },
      {
        p: [
          { en: 'The map shows job adverts as pins around you, and “Play all” turns every job in view (129 in this example) into a feed. Filters cover what matters for these roles: country, cities with a search radius, job area, schedule and salary type. Each company has a page with video stories, open adverts and facts such as size and age.', lt: 'Žemėlapyje darbo skelbimai rodomi kaip smeigtukai aplink jus, o „Leisti visus“ visus matomus darbus (šiame pavyzdyje – 129) paverčia srautu. Filtrai apima tai, kas šioms pozicijoms svarbu: šalį, miestus su paieškos spinduliu, darbo sritį, grafiką ir atlyginimo tipą. Kiekviena įmonė turi puslapį su vaizdo istorijomis, aktyviais skelbimais ir faktais, pavyzdžiui, dydžiu ir amžiumi.' }
        ]
      },
      { img: 'img/oftet-app/discovery.jpg', w: 1600, h: 1600, narrow: true },
      {
        h2: { en: 'Messages', lt: 'Žinutės' },
        sub: { en: 'Keeping the job in the conversation', lt: 'Darbas lieka pokalbio centre' }
      },
      {
        p: [
          { en: 'Messages is where an application or a question about a job turns into a real conversation. A candidate may talk to several employers at once, so the section has to answer two questions quickly: which job is this about, and what needs a reply?', lt: 'Žinutėse paraiška ar klausimas apie darbą virsta tikru pokalbiu. Kandidatas gali bendrauti su keliais darbdaviais vienu metu, todėl ši dalis turi greitai atsakyti į du klausimus: apie kurį darbą kalbama ir į ką reikia atsakyti?' },
          { en: 'The inbox is organised around the job. Each row leads with the company logo and the role, followed by the date, a message preview and an unread count. Lidl appears twice in the list, and the role titles, Seller and Hall worker, tell the two conversations apart.', lt: 'Pašto dėžutė sutvarkyta pagal darbą. Kiekvienoje eilutėje pirmiausia matomas įmonės logotipas ir pareigos, tada data, žinutės pradžia ir neperskaitytų skaičius. Lidl sąraše atsiranda du kartus, o pareigos – Pardavėjas ir Salės darbuotojas – atskiria šiuos du pokalbius.' },
          { en: 'Filters stay simple. All, Applications and Unread sit above one shared list, so candidates can narrow the view without learning separate inboxes.', lt: 'Filtrai paprasti. Visi, Paraiškos ir Neperskaityti yra virš vieno bendro sąrašo, todėl kandidatai gali susiaurinti vaizdą nemokydami atskirų dėžučių.' },
          { en: 'Company and person are both visible. The header shows the company, while each reply shows the recruiter’s name and photo. The candidate knows who they are dealing with on both levels.', lt: 'Matoma ir įmonė, ir žmogus. Antraštėje rodoma įmonė, o kiekviename atsakyme – atrankos specialisto vardas ir nuotrauka. Kandidatas žino, su kuo bendrauja abiem lygmenimis.' },
          { en: 'The composer stays clean. Secondary actions sit in bottom sheets: “+” for Add file and Add video, “...” for Mute, Mark as unread, Report and Delete. Delete is the only red action, which sets it apart from the others.', lt: 'Rašymo laukas lieka švarus. Papildomi veiksmai yra apatiniuose languose: „+“ – Pridėti failą ir Pridėti vaizdo įrašą, „...“ – Nutildyti, Pažymėti kaip neperskaitytą, Pranešti ir Ištrinti. Ištrinti – vienintelis raudonas veiksmas, kuris išsiskiria iš kitų.' }
        ]
      },
      { img: 'img/oftet-app/messages.jpg', w: 1600, h: 1600, narrow: true },
      {
        h2: { en: 'Boost', lt: 'Iškėlimas' },
        sub: { en: 'Paying to reach the right employers', lt: 'Mokama galimybė pasiekti tinkamus darbdavius' }
      },
      {
        p: [
          { en: 'Boost is the candidate’s paid feature. Instead of waiting to be found in the feed, a candidate sends a video or CV straight to the companies they choose. A paid feature has to answer three questions before the Pay button: what am I sending, who gets it, and what does it cost?', lt: 'Iškėlimas – mokama kandidato funkcija. Užuot laukęs, kol bus rastas sraute, kandidatas siunčia vaizdo įrašą ar CV tiesiai pasirinktoms įmonėms. Mokama funkcija prieš mokėjimo mygtuką turi atsakyti į tris klausimus: ką siunčiu, kas tai gaus ir kiek tai kainuoja?' }
        ]
      },
      { img: 'img/oftet-app/boost.jpg', w: 1600, h: 804 },
      {
        h2: { en: 'In the live app', lt: 'Veikiančioje programėlėje' },
        sub: { en: 'Daily sessions tripled in September', lt: 'Rugsėjį kasdienių sesijų padaugėjo tris kartus' }
      },
      {
        p: [
          { en: 'Google Analytics 4 for the live Oftet app. In the last 28 days 1,579 people used it. The average session lasted about 10 minutes and covered almost 10 screens. Daily sessions rose from about 51 in July and August to about 157 in the last four weeks.', lt: 'Google Analytics 4 duomenys apie veikiančią Oftet programėlę. Per paskutines 28 dienas ja naudojosi 1 579 žmonės. Vidutinė sesija truko apie 10 minučių ir apėmė beveik 10 ekranų. Kasdienių sesijų padaugėjo nuo maždaug 51 liepą ir rugpjūtį iki maždaug 157 per paskutines keturias savaites.' }
        ]
      },
      {
        stats: [
          { value: 1579, group: true, text: { en: 'Active users', lt: 'Aktyvūs vartotojai' } },
          { value: 1399, group: true, text: { en: 'New users', lt: 'Nauji vartotojai' } },
          { value: 4398, group: true, text: { en: 'Sessions', lt: 'Sesijos' } },
          { value: 43630, group: true, text: { en: 'Screen views', lt: 'Ekrano peržiūros' } },
          { value: 67.8, suffix: '%', text: { en: 'Engagement rate', lt: 'Įsitraukimo rodiklis' } },
          { value: 608, suffix: ' s', text: { en: 'Avg session', lt: 'Vid. sesija' } }
        ]
      },
      { img: 'img/oftet-app/analytics.jpg', w: 1600, h: 572 },
      { h2: { en: 'What I learned', lt: 'Ko išmokau' } },
      {
        p: [
          { en: 'I joined the startup at an early stage, when the product direction could still change and the team needed to move quickly. The challenge was building an app that would remain valuable with or without the wearable.', lt: 'Prie startuolio prisijungiau ankstyvoje stadijoje, kai produkto kryptis dar galėjo keistis, o komandai reikėjo judėti greitai. Iššūkis buvo sukurti programėlę, kuri išliktų vertinga su nešiojamu įrenginiu ar be jo.' },
          {
            quote: { en: 'Starting from zero can be paralyzing unless you follow a few simple principles: speak to real users as early as possible, understand how they already manage the problem, and look for gaps that reveal product opportunities.', lt: 'Pradėti nuo nulio gali būti paralyžiuojanti patirtis, nebent laikaisi kelių paprastų principų: kuo anksčiau kalbėk su tikrais vartotojais, suprask, kaip jie problemą sprendžia jau dabar, ir ieškok spragų, kurios atskleidžia produkto galimybes.' }
          },
          { en: 'Those conversations showed us what the app needed to support day to day and gave the team a concrete basis for decisions.', lt: 'Šie pokalbiai parodė, ką programėlė turi palaikyti kasdien, ir davė komandai tvirtą pagrindą sprendimams.' },
          { en: 'In zero-to-one work, research is not just a way to validate a solution. Sometimes it is how you discover what is worth building in the first place.', lt: 'Kuriant nuo nulio tyrimai nėra vien būdas patvirtinti sprendimą. Kartais būtent per juos ir atrandi, ką apskritai verta kurti.' }
        ]
      }
    ]
  },
  'oftet-web': {
    title: { en: 'Designing a video-first job marketplace for candidates and employers', lt: 'Vaizdo įrašais paremtos darbo platformos dizainas kandidatams ir darbdaviams' },
    summary: { en: 'Taking a video-first hiring marketplace from the phone to the browser, for the people who apply and the companies who hire.', lt: 'Vaizdo įrašais paremtą darbo paieškos platformą perkėliau iš telefono į naršyklę – tiems, kurie ieško darbo, ir įmonėms, kurios samdo.' },
    cover: { img: 'img/oftet-web/cover.jpg', w: 1800, h: 1350 },
    details: [
      [{ en: 'Role', lt: 'Vaidmuo' }, [{ en: 'Product Designer', lt: 'Produkto dizaineris' }]],
      [{ en: 'Timeline', lt: 'Trukmė' }, [{ en: 'Under 3 months', lt: 'Mažiau nei 3 mėnesiai' }, '2025']],
      [
        { en: 'Team', lt: 'Komanda' },
        [{ en: 'Founder', lt: 'Įkūrėjas' }, { en: '2 developers', lt: '2 programuotojai' }]
      ],
      [{ en: 'Tools', lt: 'Įrankiai' }, ['Figma, Maze, Trello, Hotjar']]
    ],
    stats: [
      { value: 1300, suffix: '+', text: { en: 'monthly active users', lt: 'aktyvių vartotojų per mėnesį' } },
      { value: 60, pre: '~', suffix: '%', text: { en: 'of visitors on mobile', lt: 'lankytojų naudoja telefoną' } },
      {
        value: 16,
        text: { en: 'markets: Lithuania, Latvia, Estonia, Sweden, Spain, the Netherlands and more', lt: 'rinkų: Lietuva, Latvija, Estija, Švedija, Ispanija, Nyderlandai ir kitos' }
      }
    ],
    story: [
      { h2: { en: 'Overview', lt: 'Apžvalga' } },
      {
        p: [
          { en: 'Oftet is a job marketplace built around short videos. Employers show their workplace and team on video, and candidates introduce themselves on video instead of sending only a written CV.', lt: 'Oftet – trumpais vaizdo įrašais paremta darbo skelbimų platforma. Darbdaviai vaizdo įrašu parodo savo darbo vietą ir komandą, o kandidatai prisistato vaizdo įrašu, užuot siuntę vien rašytinį CV.' },
          { en: 'Hiring for frontline roles such as kitchen staff, warehouse workers, drivers and shop assistants often runs on text listings and PDFs that say little about the people or the place. Oftet’s goal was to let both sides see each other before the first conversation.', lt: 'Samdant tiesioginio darbo pozicijoms – virtuvės darbuotojus, sandėlininkus, vairuotojus, pardavėjus – dažniausiai pasikliaujama tekstiniais skelbimais ir PDF failais, kurie mažai pasako apie žmones ar vietą. Oftet tikslas – leisti abiem pusėms pamatyti viena kitą dar prieš pirmąjį pokalbį.' },
          { en: 'As Product Designer, I designed the MVP from zero to one in under three months: core product flows, the design system, interactive prototypes and the launch landing page, all handed over dev-ready.', lt: 'Kaip produkto dizaineris per mažiau nei tris mėnesius sukūriau MVP nuo nulio: pagrindinius produkto srautus, dizaino sistemą, interaktyvius prototipus ir paleidimo nukreipimo puslapį – viską perdaviau paruoštą programuotojams.' },
          { quote: { en: '“Show the job, don’t describe it.”', lt: '„Parodyk darbą, o ne jį aprašyk.“' } },
          { en: 'The rule I used for every section: a real screen, a real video frame or a real UI fragment instead of an illustration.', lt: 'Taisyklė, kurios laikiausi kiekvienoje dalyje: tikras ekranas, tikras vaizdo įrašo kadras ar tikra sąsajos dalis vietoje iliustracijos.' }
        ]
      },
      {
        pair: [
          {
            img: 'img/oftet-web/home-candidate.jpg',
            w: 1600,
            h: 1184,
            cap: { en: 'The home screen candidate side: job adverts as a vertical video feed, with About, Apply, Chat, Save and Share beside each video.', lt: 'Pradinis ekranas kandidato pusėje: darbo skelbimai kaip vertikalus vaizdo įrašų srautas, šalia kiekvieno – Apie, Kandidatuoti, Pokalbis, Išsaugoti ir Dalintis.' }
          },
          {
            img: 'img/oftet-web/home-employer.jpg',
            w: 1600,
            h: 1184,
            cap: { en: 'The home screen employer side: the same feed shows candidate video introductions, split into Applicants and Public.', lt: 'Pradinis ekranas darbdavio pusėje: tame pačiame sraute rodomi kandidatų vaizdo prisistatymai, suskirstyti į Kandidatus ir Viešus.' }
          }
        ]
      },
      { img: 'img/oftet-web/overview-wide.jpg', w: 1600, h: 987 },
      { h2: { en: 'Candidate experience', lt: 'Kandidato patirtis' } },
      { h3: { en: 'The problem', lt: 'Problema' } },
      {
        p: [
          { en: 'For hourly and frontline jobs, a text listing and a CV hide what matters most to both sides.', lt: 'Valandiniame ir tiesioginiame darbe tekstinis skelbimas ir CV paslepia tai, kas abiem pusėms svarbiausia.' },
          { en: 'Candidates can’t see the workplace. A listing says "kitchen assistant, €800–1000" but not what the kitchen, the team or the culture is like.', lt: 'Kandidatai nemato darbo vietos. Skelbime parašyta „virtuvės pagalbininkas, 800–1000 €“, bet ne tai, kokia ta virtuvė, komanda ar kultūra.' },
          { en: 'A CV undersells many good candidates. Personality, energy and language skills don’t show up in a PDF.', lt: 'CV nuvertina daug gerų kandidatų. Asmenybė, energija ir kalbų mokėjimas PDF faile nesimato.' },
          { en: 'Many users are cross-border job seekers. They need to pick a home country and a target country, and filter by city and distance.', lt: 'Daug vartotojų ieško darbo kitoje šalyje. Jiems reikia pasirinkti savo šalį ir tikslinę šalį bei filtruoti pagal miestą ir atstumą.' }
        ]
      },
      { h3: { en: 'The approach', lt: 'Sprendimo kryptis' } },
      {
        list: [
          [
            { en: 'Onboarding', lt: 'Pradžia' },
            { en: 'role choice at the very first screen, so each audience gets its own onboarding and feed.', lt: 'vaidmens pasirinkimas pačiame pirmame ekrane, kad kiekviena auditorija gautų savo įvadą ir srautą.' }
          ],
          [
            { en: 'Creating check-ins', lt: 'Registracija' },
            { en: 'low-friction sign-up with phone, Google, Facebook or Apple.', lt: 'paprasta registracija telefonu, per Google, Facebook ar Apple.' }
          ],
          [
            { en: 'Create a questionnaire', lt: 'Klausimynas' },
            { en: 'three short questions to personalise the feed before the user sees it.', lt: 'trys trumpi klausimai, kurie suasmenina srautą dar prieš vartotojui jį pamatant.' }
          ],
          [
            { en: 'Main feed', lt: 'Pagrindinis srautas' },
            { en: 'a vertical video feed of job adverts as the home screen.', lt: 'vertikalus darbo skelbimų vaizdo įrašų srautas kaip pradinis ekranas.' }
          ],
          [
            { en: 'Creating a job card', lt: 'Profilio kortelė' },
            { en: 'a step-by-step builder for the candidate’s own video card.', lt: 'žingsnis po žingsnio kandidato vaizdo kortelės kūrimas.' }
          ],
          [
            { en: 'Features', lt: 'Funkcijos' },
            { en: 'apply, chat and save directly from the video.', lt: 'kandidatuoti, rašyti ir išsaugoti tiesiai iš vaizdo įrašo.' }
          ]
        ]
      },
      { h3: { en: 'Onboarding', lt: 'Pradžia' } },
      {
        p: [
          { en: 'The first screen asks one question: do you want a job or do you want to hire. Sign-up then explains the product’s value in two lines next to the login options, and three questions (home country, target countries, interests) set up the feed.', lt: 'Pirmame ekrane užduodamas vienas klausimas: ieškote darbo ar norite samdyti. Registracijoje šalia prisijungimo būdų dviem eilutėmis paaiškinama produkto nauda, o trys klausimai (gyvenamoji šalis, tikslinės šalys, interesai) paruošia srautą.' }
        ]
      },
      {
        img: 'img/oftet-web/onb-intro.jpg',
        w: 1600,
        h: 1138,
        cap: { en: 'Intro screen to the product.', lt: 'Įvadinis produkto ekranas.' }
      },
      {
        img: 'img/oftet-web/onb-role.jpg',
        w: 1600,
        h: 1138,
        cap: { en: 'One decision splits the product into two experiences.', lt: 'Vienas sprendimas padalija produktą į dvi patirtis.' }
      },
      {
        pair: [
          {
            img: 'img/oftet-web/onb-signup.jpg',
            w: 1600,
            h: 1138,
            cap: { en: 'Sign-up with phone or social accounts, with the value proposition alongside.', lt: 'Registracija telefonu ar socialinėmis paskyromis, šalia – produkto nauda.' }
          },
          {
            img: 'img/oftet-web/onb-questions.jpg',
            w: 1600,
            h: 1138,
            cap: { en: 'Short questions about home and target countries personalise the feed.', lt: 'Trumpi klausimai apie gyvenamąją ir tikslinę šalį suasmenina srautą.' }
          }
        ]
      },
      { h3: { en: 'Video feed and guided first run', lt: 'Vaizdo įrašų srautas ir pirmasis naudojimas' } },
      {
        decision: {
          intro: { en: 'The home screen is the product. Each job advert plays full height with location, company, role and salary on top, and the actions sit in a column on the right. On the first visit, small tooltips point out key features such as the filter, one at a time, instead of a long tutorial.', lt: 'Pradinis ekranas ir yra produktas. Kiekvienas darbo skelbimas rodomas per visą aukštį: viršuje vieta, įmonė, pareigos ir atlyginimas, o veiksmai – stulpelyje dešinėje. Pirmą kartą užsukus maži patarimai po vieną parodo svarbiausias funkcijas, pavyzdžiui, filtrą, vietoje ilgos pamokos.' },
          challenge: { en: 'Video is engaging, but candidates still need the hard facts to decide in seconds whether a job is worth watching.', lt: 'Vaizdo įrašas įtraukia, bet kandidatams vis tiek reikia tikslių faktų, kad per kelias sekundes nuspręstų, ar darbą verta žiūrėti.' },
          decision: { en: 'Pin location, company, role and the net or gross salary range on every advert as chips over the video.', lt: 'Kiekviename skelbime ant vaizdo įrašo prisegti vietą, įmonę, pareigas ir atlyginimo intervalą (neto ar bruto).' },
          why: { en: 'Users get the facts and the atmosphere together, and can scroll past jobs that don’t fit without opening anything.', lt: 'Vartotojai gauna ir faktus, ir atmosferą kartu, o netinkančius darbus gali praleisti nieko neatidarę.' }
        }
      },
      {
        img: 'img/oftet-web/feed-firstrun.jpg',
        w: 1600,
        h: 1184,
        cap: { en: 'Guided first run: one tooltip at a time, each dismissed with “Got it”.', lt: 'Pirmasis naudojimas: po vieną patarimą, kiekvienas uždaromas mygtuku „Supratau“.' }
      },
      { h3: { en: 'Creating a candidate profile', lt: 'Kandidato profilio kūrimas' } },
      {
        p: [
          { en: 'The Create tab is where candidates build the profile that employers see in their feed. Before this, a candidate can only browse and apply. After it, employers can find them, contact them and save them. The flow had two goals: get as many candidates as possible to a finished profile, and then show them that employers are paying attention.', lt: 'Skiltyje „Kurti“ kandidatai susikuria profilį, kurį darbdaviai mato savo sraute. Iki tol kandidatas gali tik naršyti ir kandidatuoti, o po to darbdaviai gali jį rasti, susisiekti ir išsaugoti. Srautas turėjo du tikslus: kuo daugiau kandidatų atvesti iki baigto profilio ir parodyti jiems, kad darbdaviai juos pastebi.' },
          { en: 'The empty Create tab explains the benefit in one line, “Create your professional profile and let companies spot you”, and offers a filming tutorial next to it. The builder then asks only what an employer needs to make a first decision. Each step fits on one screen, and a progress bar shows how much is left.', lt: 'Tuščia „Kurti“ skiltis viena eilute paaiškina naudą – „Susikurkite profesionalų profilį ir leiskite įmonėms jus pastebėti“ – ir šalia pasiūlo filmavimo pamoką. Kūrimo eigoje klausiama tik to, ko darbdaviui reikia pirmam sprendimui. Kiekvienas žingsnis telpa viename ekrane, o eigos juosta rodo, kiek liko.' }
        ]
      },
      { h3: { en: 'Encourage the video, but don’t require it', lt: 'Skatinti vaizdo įrašą, bet jo nereikalauti' } },
      {
        decision: {
          challenge: { en: 'Video is the core of Oftet, but filming yourself is the biggest barrier in the product. A required video step would stop many candidates from finishing a profile at all.', lt: 'Vaizdo įrašas yra Oftet esmė, tačiau filmuoti save – didžiausia kliūtis produkte. Privalomas vaizdo įrašo žingsnis daugeliui kandidatų neleistų baigti profilio.' },
          decision: { en: 'Put the video in step 3, after the easy questions, and make it skippable. The step makes the case for video with three concrete benefits, and a filming tutorial is always available. A profile without video still shows as a complete card with photo, job area and start date.', lt: 'Vaizdo įrašą perkelti į 3 žingsnį, po lengvų klausimų, ir leisti jį praleisti. Šiame žingsnyje trimis konkrečiais privalumais paaiškinama, kodėl verta įrašyti vaizdo įrašą, o filmavimo pamoka visada pasiekiama. Profilis be vaizdo įrašo vis tiek rodomas kaip pilna kortelė su nuotrauka, darbo sritimi ir pradžios data.' },
          why: { en: 'Every candidate can finish a profile and become visible to employers. Video stays the recommended path, and candidates can add one later from the dashboard.', lt: 'Kiekvienas kandidatas gali baigti profilį ir tapti matomas darbdaviams. Vaizdo įrašas lieka rekomenduojamu keliu, o pridėti jį galima vėliau iš skydelio.' }
        }
      },
      {
        pair: [
          {
            img: 'img/oftet-web/create-start.jpg',
            w: 1600,
            h: 1147,
            cap: { en: 'Start. The empty state shows the benefit, a single call to action and a filming tutorial.', lt: 'Pradžia. Tuščiame ekrane – nauda, vienas veiksmo mygtukas ir filmavimo pamoka.' }
          },
          {
            img: 'img/oftet-web/create-step1.jpg',
            w: 1600,
            h: 1147,
            cap: { en: 'Step 1. Start date, up to three job areas, country and driving licence. Schedule and salary sit under optional advanced filters.', lt: '1 žingsnis. Pradžios data, iki trijų darbo sričių, šalis ir vairuotojo pažymėjimas. Grafikas ir atlyginimas – papildomuose filtruose.' }
          }
        ]
      },
      {
        pair: [
          {
            img: 'img/oftet-web/create-cities.jpg',
            w: 1600,
            h: 1138,
            cap: { en: 'Step 1, cities. Cities with a 1–30 km search radius, for candidates willing to commute.', lt: '1 žingsnis, miestai. Miestai su 1–30 km paieškos spinduliu tiems, kas pasiruošę važinėti.' }
          },
          {
            img: 'img/oftet-web/create-step2.jpg',
            w: 1600,
            h: 1147,
            cap: { en: 'Step 2. Name, short bio and phone, with a clear note that employers will see this and a visibility switch.', lt: '2 žingsnis. Vardas, trumpas aprašymas ir telefonas su aiškia pastaba, kad tai matys darbdaviai, ir matomumo jungiklis.' }
          }
        ]
      },
      {
        pair: [
          {
            img: 'img/oftet-web/create-step3.jpg',
            w: 1600,
            h: 1147,
            cap: { en: 'Step 3. The video intro, with three reasons to add one and a “Skip for now” option.', lt: '3 žingsnis. Vaizdo prisistatymas su trimis priežastimis jį įrašyti ir galimybe „Praleisti kol kas“.' }
          },
          {
            img: 'img/oftet-web/create-step4.jpg',
            w: 1600,
            h: 1137,
            cap: { en: 'Step 4. Confirmation that explains what happens next: employers can see the profile, message the candidate, and the profile can be boosted.', lt: '4 žingsnis. Patvirtinimas, paaiškinantis, kas bus toliau: darbdaviai matys profilį, galės parašyti kandidatui, o profilį galima iškelti.' }
          }
        ]
      },
      { h3: { en: 'After publishing: the profile dashboard', lt: 'Po paskelbimo: profilio skydelis' } },
      {
        p: [
          { en: 'Once created, the Create tab becomes a dashboard. A new profile shows as Pending until it is reviewed, then as Verified. The candidate can make it private, edit or delete it from the card menu. Three tiles show what employers are doing with the profile:', lt: 'Sukūrus profilį, „Kurti“ skiltis tampa skydeliu. Naujas profilis rodomas kaip „Laukia patvirtinimo“, kol bus peržiūrėtas, o po to – „Patvirtintas“. Kortelės meniu kandidatas gali profilį paslėpti, redaguoti ar ištrinti. Trys plytelės rodo, ką darbdaviai daro su profiliu:' }
        ]
      },
      {
        list: [
          [
            { en: 'Views', lt: 'Peržiūros' },
            { en: 'which companies opened the profile, when, and how many seconds they watched.', lt: 'kurios įmonės atidarė profilį, kada ir kiek sekundžių žiūrėjo.' }
          ],
          [
            { en: 'Saved', lt: 'Išsaugoję' },
            { en: 'which companies saved the candidate, with the role next to each.', lt: 'kurios įmonės išsaugojo kandidatą ir kokioms pareigoms.' }
          ],
          [
            { en: 'Statistics', lt: 'Statistika' },
            { en: 'time on Oftet, views by channel (Facebook, Instagram, LinkedIn, TikTok) and the candidate’s top job interests.', lt: 'laikas Oftet, peržiūros pagal kanalą (Facebook, Instagram, LinkedIn, TikTok) ir kandidato dažniausios darbo sritys.' }
          ]
        ]
      },
      {
        decision: {
          challenge: { en: 'After publishing a profile, candidates usually hear nothing until an employer writes. Silence makes people think the product isn’t working, and they stop coming back.', lt: 'Paskelbę profilį kandidatai paprastai nieko negirdi, kol neparašo darbdavys. Tyla verčia manyti, kad produktas neveikia, ir žmonės nebegrįžta.' },
          decision: { en: 'Show company names, view time and saves right on the Create tab, with empty states that explain what will appear there. “Boost a profile” sits directly under the card.', lt: 'Įmonių pavadinimus, peržiūros laiką ir išsaugojimus rodyti tiesiai „Kurti“ skiltyje, o tuščios būsenos paaiškina, kas ten atsiras. „Iškelti profilį“ – iškart po kortele.' },
          why: { en: 'Candidates see real interest before the first message arrives, so they have a reason to return. The same screen leads naturally to Boost when interest is low.', lt: 'Kandidatai mato tikrą susidomėjimą dar prieš pirmąją žinutę, todėl turi priežastį grįžti. Tas pats ekranas natūraliai veda į iškėlimą, kai susidomėjimas mažas.' }
        }
      },
      {
        img: 'img/oftet-web/dash-pending.jpg',
        w: 1600,
        h: 987,
        cap: { en: 'A new video profile waits for review with a Pending badge.', lt: 'Naujas vaizdo profilis laukia patvirtinimo su žyma „Laukia“.' }
      },
      {
        img: 'img/oftet-web/dash-verified.jpg',
        w: 1600,
        h: 1184,
        cap: { en: 'Verified profile: card menu (make private, edit, delete) and the Views list with companies and watch time.', lt: 'Patvirtintas profilis: kortelės meniu (paslėpti, redaguoti, ištrinti) ir peržiūrų sąrašas su įmonėmis bei žiūrėjimo laiku.' }
      },
      { h3: { en: 'Map: finding jobs by place', lt: 'Žemėlapis: darbų paieška pagal vietą' } },
      {
        p: [
          { en: 'For frontline work, where the job is matters as much as what it is. People look for work within reach of home or public transport, and cross-border job seekers want to see which cities have openings. The feed answers “what jobs are there”, and the Map answers “what jobs are near me”.', lt: 'Tiesioginiame darbe vieta svarbi ne mažiau nei pats darbas. Žmonės ieško darbo netoli namų ar viešojo transporto, o darbo kitoje šalyje ieškantieji nori matyti, kuriuose miestuose yra laisvų vietų. Srautas atsako į klausimą „kokie yra darbai“, o žemėlapis – „kokie darbai yra šalia manęs“.' }
        ]
      },
      {
        decision: {
          intro: { en: 'Each job advert is a pin on the map. A pin stays small until the user hovers it, then it expands to show the company logo and the role, for example “Cook”. Users can compare jobs across a neighbourhood without opening each one. Search, “Play all” and Filter float over the map so the map keeps the whole screen.', lt: 'Kiekvienas darbo skelbimas – smeigtukas žemėlapyje. Smeigtukas lieka mažas, kol užvedama pelė, tada išsiplečia ir parodo įmonės logotipą bei pareigas, pavyzdžiui, „Virėjas“. Taip galima palyginti darbus visame rajone neatidarant kiekvieno. Paieška, „Leisti visus“ ir filtras plūduriuoja virš žemėlapio, todėl žemėlapis užima visą ekraną.' },
          challenge: { en: 'Map browsing is comparison: users open several jobs in one area one after another. If every pin opened a new page, they would lose their position and zoom each time.', lt: 'Naršymas žemėlapyje yra lyginimas: vartotojai vieną po kito atidaro kelis darbus toje pačioje vietoje. Jei kiekvienas smeigtukas atidarytų naują puslapį, jie kaskart prarastų vietą ir mastelį.' },
          decision: { en: 'Open the job video in a side panel over the map, with the same action column as the feed.', lt: 'Darbo vaizdo įrašą atidaryti šoniniame skydelyje virš žemėlapio su tuo pačiu veiksmų stulpeliu kaip sraute.' },
          why: { en: 'Users keep their place on the map and move from pin to pin quickly. Because the panel reuses the feed’s video card, they don’t have to learn a new layout.', lt: 'Vartotojai nepraranda vietos žemėlapyje ir greitai pereina nuo smeigtuko prie smeigtuko. Kadangi skydelyje naudojama ta pati vaizdo kortelė kaip sraute, nereikia mokytis naujo išdėstymo.' }
        }
      },
      {
        img: 'img/oftet-web/map-pins.jpg',
        w: 1600,
        h: 987,
        cap: { en: 'Job pins expand on hover to show the company and the role.', lt: 'Užvedus pelę, darbų smeigtukai išsiplečia ir parodo įmonę bei pareigas.' }
      },
      {
        img: 'img/oftet-web/map-panel.jpg',
        w: 1600,
        h: 1184,
        cap: { en: 'The job video opens in a side panel. The map stays in place behind it.', lt: 'Darbo vaizdo įrašas atsidaro šoniniame skydelyje, o žemėlapis lieka vietoje už jo.' }
      },
      { h3: { en: 'Messages', lt: 'Žinutės' } },
      {
        p: [
          { en: 'After applying, the conversation with the employer moves to Messages. A candidate may talk to several companies at once, and many of the people who write are recruiters they have never met. The inbox had to make it obvious which job each conversation is about and what needs a reply.', lt: 'Pakandidatavus pokalbis su darbdaviu persikelia į žinutes. Kandidatas gali bendrauti su keliomis įmonėmis vienu metu, o daugelis rašančiųjų – jam nepažįstami atrankos specialistai. Pašto dėžutėje turėjo būti aišku, apie kurį darbą kiekvienas pokalbis ir į ką reikia atsakyti.' }
        ]
      },
      {
        decision: {
          challenge: { en: 'A candidate who applies to several jobs gets messages from recruiters whose names mean nothing to them. A list of names doesn’t say which conversation belongs to which application.', lt: 'Į kelis darbus pakandidatavęs žmogus gauna žinučių iš atrankos specialistų, kurių vardai jam nieko nesako. Vardų sąrašas nepasako, kuris pokalbis kuriai paraiškai priklauso.' },
          decision: { en: 'Show the role and company logo in each row, and open every chat with the company card and the job video the conversation is about.', lt: 'Kiekvienoje eilutėje rodyti pareigas ir įmonės logotipą, o kiekvieną pokalbį pradėti įmonės kortele ir to darbo vaizdo įrašu.' },
          why: { en: 'Candidates recognise the job at a glance and can reply without searching for the advert again. Recruiters see which role the candidate means.', lt: 'Kandidatai iš karto atpažįsta darbą ir gali atsakyti nebeieškodami skelbimo. Atrankos specialistai mato, apie kurias pareigas kalba kandidatas.' }
        }
      },
      {
        img: 'img/oftet-web/messages.jpg',
        w: 1600,
        h: 1184,
        cap: { en: 'An open chat starts with the company card and the job video.', lt: 'Atidarytas pokalbis prasideda įmonės kortele ir darbo vaizdo įrašu.' }
      },
      { h2: { en: 'Employer experience', lt: 'Darbdavio patirtis' } },
      {
        p: [
          { en: 'Employers use the same feed with the roles reversed: they watch candidate introductions and post their own job adverts and company stories. The hard parts were company verification and teams, since a business account is usually shared by several people.', lt: 'Darbdaviai naudoja tą patį srautą, tik vaidmenys sukeisti: jie žiūri kandidatų prisistatymus ir skelbia savo darbo skelbimus bei įmonės istorijas. Sudėtingiausios dalys buvo įmonės patvirtinimas ir komandos, nes verslo paskyra dažniausiai naudojasi keli žmonės.' }
        ]
      },
      { h3: { en: 'Company identification', lt: 'Įmonės identifikavimas' } },
      {
        p: [
          { en: 'After sign-up, an employer selects a country and searches for the company by name or registry code. The system then checks whether the company already exists in Oftet, and the flow branches into three outcomes.', lt: 'Užsiregistravęs darbdavys pasirenka šalį ir ieško įmonės pagal pavadinimą ar registro kodą. Tada sistema patikrina, ar įmonė jau yra Oftet, ir srautas išsišakoja į tris galimus rezultatus.' }
        ]
      },
      {
        img: 'img/oftet-web/employer-flow.jpg',
        w: 1600,
        h: 667,
        cap: { en: 'Company identification: three outcomes after the registry search.', lt: 'Įmonės identifikavimas: trys galimi rezultatai po paieškos registre.' }
      }
    ]
  },
  palanga: {
    title: { en: 'Turning a city’s fee rules into one clear form', lt: 'Miesto rinkliavos taisyklės vienoje aiškioje formoje' },
    summary: { en: 'Hotels, guesthouses and private hosts in Palanga declare their guests’ nights and pay the city’s fee every month. I designed the portal where they do it, from the login screen to the design system.', lt: 'Palangos viešbučiai, svečių namai ir privatūs nakvynės teikėjai kas mėnesį deklaruoja svečių nakvynes ir sumoka miesto rinkliavą. Sukūriau portalą, kuriame jie tai daro, nuo prisijungimo lango iki dizaino sistemos.' },
    cover: { img: 'img/palanga/cover-photo.webp', w: 2000, h: 1500 },
    details: [
      [{ en: 'Role', lt: 'Vaidmuo' }, [{ en: 'UI/UX Designer', lt: 'UI/UX dizaineris' }]],
      [{ en: 'Company', lt: 'Įmonė' }, ['UAB Lexita']],
      [{ en: 'Client', lt: 'Užsakovas' }, [{ en: 'Palanga City Municipality', lt: 'Palangos miesto savivaldybė' }]],
      [
        { en: 'Timeline', lt: 'Laikas' },
        [{ en: 'Designed in 2024', lt: 'Dizainas 2024 m.' }, { en: 'Live since March 2025', lt: 'Veikia nuo 2025 m. kovo' }]
      ]
    ],
    story: [
      { h2: { en: 'The brief', lt: 'Užduotis' } },
      {
        p: [
          { en: 'Holidaymakers in Palanga pay a local fee for every night they stay. The people who host them collect it, declare the nights and pay the city each month.', lt: 'Palangos poilsiautojai už kiekvieną nakvynę moka vietinę rinkliavą. Ją surenka nakvynės teikėjai: kas mėnesį deklaruoja nakvynes ir sumoka miestui.' },
          { en: 'Each rule is simple, but on a form they add up. Some nights are exempt, every property is counted separately, and a company fills in different details than a person.', lt: 'Kiekviena taisyklė paprasta, bet formoje jos susideda. Dalis nakvynių lengvatinės, kiekvienas objektas skaičiuojamas atskirai, o įmonė pildo kitus duomenis nei fizinis asmuo.' }
        ]
      },
      {
        stats: [
          { value: 2, suffix: ' €', text: { en: 'per person, per night', lt: 'už vieną asmens nakvynę' } },
          {
            value: 15,
            text: { en: 'day of the next month: the deadline to declare and pay', lt: 'kito mėnesio diena, iki kurios reikia deklaruoti ir sumokėti' }
          },
          {
            value: 5,
            text: { en: 'kinds of exempt nights, each counted in its own field', lt: 'lengvatinių nakvynių rūšys, kiekviena skaičiuojama savo laukelyje' }
          }
        ]
      },
      { h2: { en: 'The approach', lt: 'Sprendimas' } },
      {
        p: [
          { en: 'So I put the whole declaration into one form with four numbered steps: the period, the owner, the property with its nights, and the total.', lt: 'Todėl visą deklaraciją sudėjau į vieną formą su keturiais sunumeruotais žingsniais: laikotarpis, savininkas, objektas su nakvynėmis ir bendra suma.' },
          { en: 'Each property has its own card, with its nights and its fee shown next to the fields. Another property is one button away, and the last step lists them all with the total.', lt: 'Kiekvienas objektas turi savo kortelę, kurioje šalia laukelių matyti jo nakvynės ir rinkliava. Kitas objektas pridedamas vienu mygtuku, o paskutiniame žingsnyje jie visi surašyti su bendra suma.' }
        ]
      },
      {
        img: 'img/palanga/case/form-top.jpg',
        w: 1600,
        h: 990,
        cap: { en: 'New declaration: the period and the owner’s details. All screens show placeholder data.', lt: 'Nauja deklaracija: laikotarpis ir savininko duomenys. Visuose ekranuose rodomi pavyzdiniai duomenys.' }
      },
      {
        img: 'img/palanga/case/form-nights.jpg',
        w: 1600,
        h: 1247,
        cap: { en: 'Nights are counted per property. The total comes last, right above the submit button.', lt: 'Nakvynės skaičiuojamos kiekvienam objektui. Bendra suma yra pabaigoje, prieš pat pateikimo mygtuką.' }
      },
      {
        p: [
          { en: 'Companies and individuals share the same form. Switching between them changes only the fields that differ, so nobody has to look for the right form first.', lt: 'Įmonės ir fiziniai asmenys naudojasi ta pačia forma. Perjungus pasikeičia tik tie laukeliai, kurie skiriasi, todėl nereikia iš pradžių ieškoti tinkamos formos.' }
        ]
      },
      {
        pair: [
          {
            img: 'img/palanga/case/step2-company.jpg',
            w: 1160,
            h: 545,
            cap: { en: 'Company: name, company code and registered address.', lt: 'Juridinis asmuo: pavadinimas, įmonės kodas ir registracijos adresas.' }
          },
          {
            img: 'img/palanga/case/step2-person.jpg',
            w: 1160,
            h: 545,
            cap: { en: 'Individual: name, surname and personal code are already filled in.', lt: 'Fizinis asmuo: vardas, pavardė ir asmens kodas jau užpildyti.' }
          }
        ]
      },
      { h2: { en: 'Trade-offs', lt: 'Kompromisai' } },
      { h3: { en: 'One long page', lt: 'Vienas ilgas puslapis' } },
      {
        p: [
          { en: 'With several properties the form gets long. In return nothing is hidden: the period, the nights and the sum can all be checked on one page before submitting.', lt: 'Kai objektų keli, forma tampa ilga. Užtat niekas nepaslėpta: laikotarpį, nakvynes ir sumą prieš pateikiant galima patikrinti viename puslapyje.' }
        ]
      },
      { h3: { en: 'Official over playful', lt: 'Oficialu, o ne žaisminga' } },
      {
        p: [
          { en: 'The first direction had waves, a sun and a lifebuoy. The final one is calmer: the city’s coat of arms is on every page, and the login opens with the Palanga pier. It is less playful, but it shows at once who the fee goes to.', lt: 'Pirmoji kryptis buvo su bangomis, saule ir gelbėjimosi ratu. Galutinė ramesnė: miesto herbas yra kiekviename puslapyje, o prisijungimo lange matyti Palangos tiltas. Ji ne tokia žaisminga, bet iškart aišku, kam mokama rinkliava.' }
        ]
      },
      {
        pair: [
          { img: 'img/palanga/case/old-login.jpg', w: 1600, h: 900, cap: { en: 'Login, an early version.', lt: 'Prisijungimas, ankstesnė versija.' } },
          { img: 'img/palanga/case/new-login.jpg', w: 1600, h: 900, cap: { en: 'Login, the final version.', lt: 'Prisijungimas, galutinė versija.' } }
        ]
      },
      {
        pair: [
          { img: 'img/palanga/case/old-inbox.jpg', w: 1438, h: 899, cap: { en: 'Messages, an early version.', lt: 'Pranešimai, ankstesnė versija.' } },
          {
            img: 'img/palanga/case/new-inbox.jpg',
            w: 1600,
            h: 1000,
            cap: { en: 'Messages, the final version. The “tourist fee” in the name became the “local fee”, the term used in the city’s rules.', lt: 'Pranešimai, galutinė versija. Pavadinime „turisto rinkliava“ tapo „vietine rinkliava“, kaip ji vadinama miesto taisyklėse.' }
          }
        ]
      },
      { h3: { en: 'Larger text', lt: 'Didesnis tekstas' } },
      {
        p: [
          { en: 'I proposed 16 pt for the menu and buttons, and the request was for 18. Larger text takes up more room on every screen, but it makes a form this dense easier to read. The final design uses the larger size.', lt: 'Meniu ir mygtukams siūliau 16 pt, o pageidauta 18. Didesnis tekstas kiekviename ekrane užima daugiau vietos, bet tokią tankią formą su juo lengviau skaityti. Galutiniame dizaine naudojamas didesnis dydis.' }
        ]
      },
      {
        img: 'img/palanga/case/font-proposed.jpg',
        w: 1178,
        h: 254,
        cap: { en: 'Proposed: a 40 pt title and a 16 pt menu.', lt: 'Siūlyta: 40 pt pavadinimas ir 16 pt meniu.' }
      },
      {
        img: 'img/palanga/case/font-wanted.jpg',
        w: 1178,
        h: 254,
        cap: { en: 'Requested and used: a 48 pt title and an 18 pt menu.', lt: 'Pageidauta ir panaudota: 48 pt pavadinimas ir 18 pt meniu.' }
      },
      { h2: { en: 'Details', lt: 'Detalės' } },
      {
        p: [
          { en: 'A declaration goes to the cart straight from the list, so several can be paid for together.', lt: 'Deklaracija į krepšelį įdedama tiesiai iš sąrašo, todėl kelias galima apmokėti kartu.' },
          { en: 'A new message has a field for the declaration number, so it is clear from the start what it is about.', lt: 'Naujame pranešime yra laukelis deklaracijos numeriui, todėl iškart aišku, apie ką kalbama.' }
        ]
      },
      {
        img: 'img/palanga/case/list-cart.jpg',
        w: 1600,
        h: 1000,
        cap: { en: 'Declarations: each row has its own cart button, and the badge at the top counts what is waiting to be paid.', lt: 'Deklaracijos: kiekviena eilutė turi savo krepšelio mygtuką, o skaičius viršuje rodo, kiek jų laukia apmokėjimo.' }
      },
      {
        pair: [
          {
            img: 'img/palanga/case/newmsg.jpg',
            w: 1200,
            h: 680,
            cap: { en: 'A new message, linked to a declaration.', lt: 'Naujas pranešimas, susietas su deklaracija.' }
          },
          {
            img: 'img/palanga/case/empty.jpg',
            w: 1200,
            h: 680,
            cap: { en: 'An empty list says so, and the add button stays in its place.', lt: 'Tuščias sąrašas taip ir parašo, o pridėjimo mygtukas lieka savo vietoje.' }
          }
        ]
      },
      {
        p: [
          { en: 'Every screen is built from one set of components, which I made from scratch for this portal: menu items, tabs, search, buttons and two colour scales.', lt: 'Visi ekranai sudėti iš vieno komponentų rinkinio, kurį šiam portalui sukūriau nuo nulio: meniu punktai, skirtukai, paieška, mygtukai ir dvi spalvų skalės.' }
        ]
      },
      { img: 'img/palanga/case/comp.jpg', w: 1460, h: 675, cap: { en: 'Components with their states.', lt: 'Komponentai su jų būsenomis.' } },
      { h2: { en: 'Results', lt: 'Rezultatas' } },
      {
        p: [
          { en: 'The portal went live on 1 March 2025. Companies and individuals who provide accommodation in Palanga now have to declare the nights and pay the fee there.', lt: 'Portalas pradėjo veikti 2025 m. kovo 1 d. Palangoje nakvynę teikiančios įmonės ir fiziniai asmenys dabar turi jame deklaruoti nakvynes ir sumokėti rinkliavą.' },
          { en: 'People sign in through the government’s e-services gateway and pay through NeoPay. The live login page still follows the design shown here.', lt: 'Prisijungiama per Elektroninius valdžios vartus, o mokama per „NeoPay“. Veikiantis prisijungimo langas ir šiandien atitinka čia parodytą dizainą.' }
        ]
      }
    ]
  }
};

window.STACK = {
  title: { en: 'Tech stack', lt: 'Įrankiai' },
  lead: { en: 'The tools I reach for, from the first idea to the final handoff.', lt: 'Įrankiai, kuriuos naudoju nuo pirmos idėjos iki galutinio perdavimo.' },
  groups: [
    {
      name: { en: 'Plan', lt: 'Planavimas' },
      what: { en: 'Research, workshops and the shape of the product.', lt: 'Tyrimai, dirbtuvės ir produkto kontūrai.' },
      tools: [
        { name: 'Notion', logo: '<svg class="tl-logo" aria-hidden="true" viewBox="0 0 256 268"><path fill="#fff" d="M16.092 11.538L164.09.608c18.179-1.56 22.85-.508 34.28 7.801l47.243 33.282C253.406 47.414 256 48.975 256 55.207v182.527c0 11.439-4.155 18.205-18.696 19.24L65.44 267.378c-10.913.517-16.11-1.043-21.825-8.327L8.826 213.814C2.586 205.487 0 199.254 0 191.97V29.726c0-9.352 4.155-17.153 16.092-18.188"/><path fill="#000" d="M164.09.608L16.092 11.538C4.155 12.573 0 20.374 0 29.726v162.245c0 7.284 2.585 13.516 8.826 21.843l34.789 45.237c5.715 7.284 10.912 8.844 21.825 8.327l171.864-10.404c14.532-1.035 18.696-7.801 18.696-19.24V55.207c0-5.911-2.336-7.614-9.21-12.66l-1.185-.856L198.37 8.409C186.94.1 182.27-.952 164.09.608M69.327 52.22c-14.033.945-17.216 1.159-25.186-5.323L23.876 30.778c-2.06-2.086-1.026-4.69 4.163-5.207l142.274-10.395c11.947-1.043 18.17 3.12 22.842 6.758l24.401 17.68c1.043.525 3.638 3.637.517 3.637L71.146 52.095zm-16.36 183.954V81.222c0-6.767 2.077-9.887 8.3-10.413L230.02 60.93c5.724-.517 8.31 3.12 8.31 9.879v153.917c0 6.767-1.044 12.49-10.387 13.008l-161.487 9.361c-9.343.517-13.489-2.594-13.489-10.921M212.377 89.53c1.034 4.681 0 9.362-4.681 9.897l-7.783 1.542v114.404c-6.758 3.637-12.981 5.715-18.18 5.715c-8.308 0-10.386-2.604-16.609-10.396l-50.898-80.079v77.476l16.1 3.646s0 9.362-12.989 9.362l-35.814 2.077c-1.043-2.086 0-7.284 3.63-8.318l9.351-2.595V109.823l-12.98-1.052c-1.044-4.68 1.55-11.439 8.826-11.965l38.426-2.585l52.958 81.113v-71.76l-13.498-1.552c-1.043-5.733 3.111-9.896 8.3-10.404z"/></svg>' },
        { name: 'Miro', logo: '<svg class="tl-logo" aria-hidden="true" viewBox="0 0 256 256"><path fill="#fd3" d="M0 64C0 28.654 28.654 0 64 0h128c35.346 0 64 28.654 64 64v128c0 35.346-28.654 64-64 64H64c-35.346 0-64-28.654-64-64z"/><path fill="#050038" d="M170.195 48.8h-23.239l19.366 34.026L123.717 48.8h-23.239l21.303 41.588L77.239 48.8H54l23.239 52.937L54 207.6h23.239l44.542-113.426L100.478 207.6h23.239l42.605-120.988L146.956 207.6h23.239L212.8 75.263z"/></svg>' },
        { name: 'FigJam', logo: '<svg class="tl-logo" aria-hidden="true" viewBox="0 0 256 384"><path fill="#0acf83" d="M64 384c35.328 0 64-28.672 64-64v-64H64c-35.328 0-64 28.672-64 64s28.672 64 64 64"/><path fill="#a259ff" d="M0 192c0-35.328 28.672-64 64-64h64v128H64c-35.328 0-64-28.672-64-64"/><path fill="#f24e1e" d="M0 64C0 28.672 28.672 0 64 0h64v128H64C28.672 128 0 99.328 0 64"/><path fill="#ff7262" d="M128 0h64c35.328 0 64 28.672 64 64s-28.672 64-64 64h-64z"/><path fill="#1abcfe" d="M256 192c0 35.328-28.672 64-64 64s-64-28.672-64-64s28.672-64 64-64s64 28.672 64 64"/></svg>' },
        { name: 'Hotjar', logo: '<svg class="tl-logo" aria-hidden="true" viewBox="0 0 24 24"><path fill="#ff3c00" d="M10.119 9.814C12.899 8.27 16.704 6.155 16.704 0h-4.609c0 3.444-1.676 4.375-4.214 5.786C5.1 7.33 1.295 9.444 1.295 15.6h4.61c0-3.444 1.676-4.376 4.214-5.786zM18.096 8.4c0 3.444-1.677 4.376-4.215 5.785-2.778 1.544-6.585 3.66-6.585 9.815h4.609c0-3.444 1.676-4.376 4.214-5.786 2.78-1.544 6.586-3.658 6.586-9.814h-4.609z"/></svg>' }   /* Simple Icons, CC0 */
      ]
    },
    {
      name: { en: 'Design', lt: 'Dizainas' },
      what: { en: 'From wireframes to systems, visuals and motion.', lt: 'Nuo karkasų iki sistemų, vizualų ir animacijų.' },
      tools: [
        { name: 'Figma', logo: '<svg class="tl-logo" aria-hidden="true" viewBox="0 0 256 384"><path fill="#0acf83" d="M64 384c35.328 0 64-28.672 64-64v-64H64c-35.328 0-64 28.672-64 64s28.672 64 64 64"/><path fill="#a259ff" d="M0 192c0-35.328 28.672-64 64-64h64v128H64c-35.328 0-64-28.672-64-64"/><path fill="#f24e1e" d="M0 64C0 28.672 28.672 0 64 0h64v128H64C28.672 128 0 99.328 0 64"/><path fill="#ff7262" d="M128 0h64c35.328 0 64 28.672 64 64s-28.672 64-64 64h-64z"/><path fill="#1abcfe" d="M256 192c0 35.328-28.672 64-64 64s-64-28.672-64-64s28.672-64 64-64s64 28.672 64 64"/></svg>' },
        { name: 'Photoshop', logo: '<svg class="tl-logo" aria-hidden="true" viewBox="0 0 256 250"><rect width="256" height="249.6" fill="#001e36" rx="42.5"/><path fill="#31a8ff" d="M57.644 175.035V65.297q0-1.201 1.031-1.202l1.087-.003l1.858-.02l2.582-.051l8.65-.183l9.275-.172q4.893-.085 9.702-.086q13.05 0 21.982 3.263a38.1 38.1 0 0 1 14.34 8.758a33.6 33.6 0 0 1 7.814 12.108a40.2 40.2 0 0 1 2.405 13.824q0 13.741-6.355 22.669a35.9 35.9 0 0 1-16.6 12.756l-.573.21c-6.973 2.601-14.695 3.541-23.164 3.6l-1.316.004l-1.953-.01l-.985-.014l-1.098-.026l-.662-.026l-.402-.021l-.989-.036l-1.209-.025l-1.82-.013l-.405-.001v34.263a1.366 1.366 0 0 1-1.546 1.546H58.847q-1.204.001-1.203-1.374M80.84 84.703v35.792q2.23.173 4.12.172h5.668a40.3 40.3 0 0 0 11.533-1.727l.746-.233a18.5 18.5 0 0 0 8.759-5.668q3.228-3.807 3.344-10.492l.005-.499c.09-3.322-.774-6.6-2.491-9.445a16 16 0 0 0-7.47-6.097a31.8 31.8 0 0 0-12.537-2.146l-2.178.006l-1.374.012l-1.311.017l-1.85.036l-1.35.038l-.701.026l-.937.044l-.798.049l-.455.036l-.393.038l-.173.02zm123.93 29.284a40.2 40.2 0 0 0-9.458-3.442l-.76-.164a54.3 54.3 0 0 0-11.009-1.363l-.926-.011a22.2 22.2 0 0 0-6.44.773a5.8 5.8 0 0 0-3.35 2.146a5.4 5.4 0 0 0-.858 2.92a4.560 4.560 0 0 0 1.03 2.747a11.7 11.7 0 0 0 3.235 2.637l.372.197a72 72 0 0 0 7.556 3.52a75 75 0 0 1 16.4 7.814a24.94 24.94 0 0 1 8.416 8.845a23.6 23.6 0 0 1 2.49 10.99a24.7 24.7 0 0 1-4.122 14.169a27.1 27.1 0 0 1-11.936 9.53q-7.556 3.32-18.557 3.432l-.762.004a70 70 0 0 1-13.556-1.188l-.956-.186a46.3 46.3 0 0 1-10.905-3.435a2.22 2.22 0 0 1-1.202-1.89v-18.718a1.01 1.01 0 0 1 .43-.945a.83.83 0 0 1 .944.086a45.9 45.9 0 0 0 13.223 5.238a54.5 54.5 0 0 0 12.537 1.632q6.009 0 8.844-1.546a4.86 4.86 0 0 0 2.834-4.465q0-2.23-2.576-4.293q-1.08-.864-3.097-1.88l-.643-.316l-.686-.323l-.36-.164l-.754-.334l-.393-.17l-.82-.344l-.427-.175l-.886-.355l-.46-.18l-.953-.367l-.997-.373a63 63 0 0 1-15.199-7.728a26.2 26.2 0 0 1-8.071-9.016a23.7 23.7 0 0 1-2.49-10.905a24.6 24.6 0 0 1 3.606-12.88c2.7-4.27 6.576-7.67 11.163-9.788q7.555-3.776 18.89-3.779a83.6 83.6 0 0 1 13.224.945a34.7 34.7 0 0 1 9.206 2.49c.473.136.854.485 1.03.945c.117.419.174.852.172 1.288v17.345c.025.41-.172.803-.515 1.03a1.66 1.66 0 0 1-1.478 0"/></svg>' },
        { name: 'Illustrator', logo: '<svg class="tl-logo" aria-hidden="true" viewBox="0 0 256 250"><rect width="256" height="249.6" fill="#300" rx="42.5"/><path fill="#ff9a00" d="M124.054 149.79h-39.67l-8.072 25.073a2.02 2.02 0 0 1-2.061 1.546H54.158q-1.718 0-1.202-1.89l34.347-98.918q.515-1.545 1.03-3.52c.45-2.292.68-4.62.687-6.955a1.063 1.063 0 0 1 1.202-1.203h27.306q1.2 0 1.374.86l38.983 109.908q.515 1.72-1.03 1.718h-22.326a1.59 1.59 0 0 1-1.717-1.202zm-33.488-21.638H117.7l-.387-1.277l-.621-2.022l-.443-1.42l-.707-2.236l-1.503-4.707l-1.322-4.173l-3.433-10.87a334 334 0 0 1-2.46-8.138l-.628-2.21l-.734-2.613l-1.12-4.05l-.21-.763h-.171a139 139 0 0 1-3.136 12.23l-2.548 8.196l-1.402 4.528l-1.415 4.584q-.383 1.242-.765 2.456l-.76 2.398l-.756 2.342l-.752 2.284l-.748 2.227q-.372 1.1-.743 2.17zm90.501-46.025a12.46 12.46 0 0 1-9.445-3.778a13.6 13.6 0 0 1-3.607-9.789a12.6 12.6 0 0 1 3.864-9.53a13.27 13.27 0 0 1 9.165-3.697l.366.004q6.183 0 9.704 3.692a13.26 13.26 0 0 1 3.52 9.531a13.4 13.4 0 0 1-3.692 9.79a13.18 13.18 0 0 1-9.508 3.79zm-11.85 92.564V92.603q-.001-1.546 1.374-1.546h21.124q1.373 0 1.374 1.546v82.088q0 1.72-1.374 1.718h-20.952q-1.464 0-1.541-1.542z"/></svg>' },
        { name: 'After Effects', logo: '<svg class="tl-logo" aria-hidden="true" viewBox="0 0 256 250"><rect width="256" height="249.6" fill="#00005b" rx="42.5"/><text x="128" y="170" fill="#99f" font-family="Arial,Helvetica,sans-serif" font-size="128" font-weight="700" text-anchor="middle" letter-spacing="-4">Ae</text></svg>' }
      ]
    },
    {
      name: { en: 'AI', lt: 'DI' },
      what: { en: 'Faster drafts, quick prototypes and sharper reviews.', lt: 'Greitesni juodraščiai, spartūs prototipai ir tikslesnės peržiūros.' },
      tools: [
        { name: 'Claude', logo: '<svg class="tl-logo" aria-hidden="true" viewBox="0 0 256 257"><path fill="#d97757" d="m50.228 170.321l50.357-28.257l.843-2.463l-.843-1.361h-2.462l-8.426-.518l-28.775-.778l-24.952-1.037l-24.175-1.296l-6.092-1.297L0 125.796l.583-3.759l5.12-3.434l7.324.648l16.202 1.101l24.304 1.685l17.629 1.037l26.118 2.722h4.148l.583-1.685l-1.426-1.037l-1.101-1.037l-25.147-17.045l-27.22-18.017l-14.258-10.37l-7.713-5.25l-3.888-4.925l-1.685-10.758l7-7.713l9.397.649l2.398.648l9.527 7.323l20.35 15.75L94.817 91.9l3.889 3.24l1.555-1.102l.195-.777l-1.75-2.917l-14.453-26.118l-15.425-26.572l-6.87-11.018l-1.814-6.61c-.648-2.723-1.102-4.991-1.102-7.778l7.972-10.823L71.42 0l10.63 1.426l4.472 3.888l6.61 15.101l10.694 23.786l16.591 32.34l4.861 9.592l2.592 8.879l.973 2.722h1.685v-1.556l1.36-18.211l2.528-22.36l2.463-28.776l.843-8.1l4.018-9.722l7.971-5.25l6.222 2.981l5.12 7.324l-.713 4.73l-3.046 19.768l-5.962 30.98l-3.889 20.739h2.268l2.593-2.593l10.499-13.934l17.628-22.036l7.778-8.749l9.073-9.657l5.833-4.601h11.018l8.1 12.055l-3.628 12.443l-11.342 14.388l-9.398 12.184l-13.48 18.147l-8.426 14.518l.778 1.166l2.01-.194l30.46-6.481l16.462-2.982l19.637-3.37l8.88 4.148l.971 4.213l-3.5 8.62l-20.998 5.184l-24.628 4.926l-36.682 8.685l-.454.324l.519.648l16.526 1.555l7.065.389h17.304l32.21 2.398l8.426 5.574l5.055 6.805l-.843 5.184l-12.962 6.611l-17.498-4.148l-40.83-9.721l-14-3.5h-1.944v1.167l11.666 11.406l21.387 19.314l26.767 24.887l1.36 6.157l-3.434 4.86l-3.63-.518l-23.526-17.693l-9.073-7.972l-20.545-17.304h-1.36v1.814l4.73 6.935l25.017 37.59l1.296 11.536l-1.814 3.76l-6.481 2.268l-7.13-1.297l-14.647-20.544l-15.1-23.138l-12.185-20.739l-1.49.843l-7.194 77.448l-3.37 3.953l-7.778 2.981l-6.48-4.925l-3.436-7.972l3.435-15.749l4.148-20.544l3.37-16.333l3.046-20.285l1.815-6.74l-.13-.454l-1.49.194l-15.295 20.999l-23.267 31.433l-18.406 19.702l-4.407 1.75l-7.648-3.954l.713-7.064l4.277-6.286l25.47-32.405l15.36-20.092l9.917-11.6l-.065-1.686h-.583L44.07 198.125l-12.055 1.555l-5.185-4.86l.648-7.972l2.463-2.593l20.35-13.999z"/></svg>' },
        { name: 'Claude Code', logo: '<svg class="tl-logo" aria-hidden="true" viewBox="0 0 256 161"><path fill="#d97757" d="M223.979 63.79H256v33.087h-32v32.299h-15.861v31.157H192v-31.157h-15.861v31.157H160v-31.157H96v31.157H79.872v-31.157H64v31.157H47.861v-31.157H32v-32.31H0V63.8h32V.333h191.979zM64 63.79h15.872V33.42H64zm112.107 0H192V33.42h-15.893z"/></svg>' },
        { name: 'ChatGPT', logo: '<svg class="tl-logo" aria-hidden="true" viewBox="0 0 256 260"><path fill="currentColor" d="M239.184 106.203a64.72 64.72 0 0 0-5.576-53.103C219.452 28.459 191 15.784 163.213 21.74A65.586 65.586 0 0 0 52.096 45.22a64.72 64.72 0 0 0-43.23 31.36c-14.31 24.602-11.061 55.634 8.033 76.74a64.67 64.67 0 0 0 5.525 53.102c14.174 24.65 42.644 37.324 70.446 31.36a64.720 64.720 0 0 0 48.754 21.744c28.481.025 53.714-18.361 62.414-45.481a64.77 64.77 0 0 0 43.229-31.36c14.137-24.558 10.875-55.423-8.083-76.483m-97.56 136.338a48.4 48.4 0 0 1-31.105-11.255l1.535-.87l51.67-29.825a8.6 8.6 0 0 0 4.247-7.367v-72.85l21.845 12.636c.218.111.37.32.409.563v60.367c-.056 26.818-21.783 48.545-48.601 48.601M37.158 197.93a48.35 48.35 0 0 1-5.781-32.589l1.534.921l51.722 29.826a8.34 8.34 0 0 0 8.441 0l63.181-36.425v25.221a.87.87 0 0 1-.358.665l-52.335 30.184c-23.257 13.398-52.970 5.431-66.404-17.803M23.549 85.38a48.5 48.5 0 0 1 25.58-21.333v61.39a8.29 8.29 0 0 0 4.195 7.316l62.874 36.272l-21.845 12.636a.82.82 0 0 1-.767 0L41.353 151.53c-23.211-13.454-31.171-43.144-17.804-66.405zm179.466 41.695l-63.08-36.63L161.73 77.86a.82.82 0 0 1 .768 0l52.233 30.184a48.6 48.6 0 0 1-7.316 87.635v-61.391a8.54 8.54 0 0 0-4.4-7.213m21.742-32.69l-1.535-.922l-51.619-30.081a8.39 8.39 0 0 0-8.492 0L99.98 99.808V74.587a.72.72 0 0 1 .307-.665l52.233-30.133a48.652 48.652 0 0 1 72.236 50.391zM88.061 139.097l-21.845-12.585a.87.87 0 0 1-.41-.614V65.685a48.652 48.652 0 0 1 79.757-37.346l-1.535.87l-51.67 29.825a8.6 8.6 0 0 0-4.246 7.367zm11.868-25.58L128.067 97.3l28.188 16.218v32.434l-28.086 16.218l-28.188-16.218z"/></svg>' },
        { name: 'Figma Make', logo: '<svg class="tl-logo" aria-hidden="true" viewBox="0 0 256 384"><path fill="#0acf83" d="M64 384c35.328 0 64-28.672 64-64v-64H64c-35.328 0-64 28.672-64 64s28.672 64 64 64"/><path fill="#a259ff" d="M0 192c0-35.328 28.672-64 64-64h64v128H64c-35.328 0-64-28.672-64-64"/><path fill="#f24e1e" d="M0 64C0 28.672 28.672 0 64 0h64v128H64C28.672 128 0 99.328 0 64"/><path fill="#ff7262" d="M128 0h64c35.328 0 64 28.672 64 64s-28.672 64-64 64h-64z"/><path fill="#1abcfe" d="M256 192c0 35.328-28.672 64-64 64s-64-28.672-64-64s28.672-64 64-64s64 28.672 64 64"/></svg>' }
      ]
    }
  ]
};

window.ARCHIVE = [
  { title: { en: 'Oftet App', lt: 'Oftet programėlė' }, type: { en: 'iOS & Android app', lt: 'iOS ir Android programėlė' }, year: '2025', img: 'img/oftet-app/home-feed.jpg', project: 'oftet-app' },
  { title: 'Oftet Web', type: { en: 'Responsive web app', lt: 'Internetinė programa' }, year: '2025', img: 'img/oftet-web/home-candidate.jpg', project: 'oftet-web' },
  { title: { en: 'Oftet Design System', lt: 'Oftet dizaino sistema' }, type: { en: 'Design system', lt: 'Dizaino sistema' }, year: '2025', img: 'img/oftet-app/design-system-1.jpg', project: 'oftet-app' },
  { title: { en: 'Reward Offer', lt: 'Atlygio pasiūlymas' }, type: { en: 'Mobile UX concept', lt: 'Mobilios UX koncepcija' }, year: '2025', img: 'img/archive/reward.jpg' },
  { title: 'FinoMark', type: { en: 'Homepage redesign', lt: 'Pradžios puslapio redizainas' }, year: '2025', img: 'img/finomark/s1.jpg' },
  { title: 'Tennico', type: { en: 'Tennis academy website', lt: 'Teniso akademijos svetainė' }, year: '2025', img: 'img/tennico/tennico.jpg' },
  { title: { en: 'Podology Clinic', lt: 'Podologijos kabinetas' }, type: { en: 'Clinic website', lt: 'Klinikos svetainė' }, year: '2025', img: 'img/archive/asis.jpg' },
  { title: { en: 'Palanga Resort Fee Portal', lt: 'Palangos rinkliavos portalas' }, type: { en: 'GovTech portal', lt: 'GovTech portalas' }, year: '2024', img: 'img/palanga/declarations.jpg', project: 'palanga' },
  { title: { en: 'Citizenship Basics', lt: 'Pilietiškumo pagrindai' }, type: { en: 'Learning platform', lt: 'Mokymosi platforma' }, year: '2023', img: 'img/archive/pilietiskumas.jpg', project: 'pilietiskumas' }
];

/* Interface words. {i} and {n} are filled in by the code. */
window.UI = {
  en: {
    langName: 'English',
    docTitle: 'Digital Product Designer',
    metaDesc: 'Digital product designer turning complex rules into simple screens. Apps, portals and websites, based in Lithuania.',
    skip: 'Skip to content',
    home: 'Home', work: 'Work', archive: 'Archive', about: 'About', cvAria: 'Download CV (PDF)',
    menu: 'Menu', close: 'Close', menuLabel: '[ Menu ]', getInTouch: 'Get in touch', language: 'Language', darkMode: 'Dark mode',
    approach: '[ Approach ]', moreAbout: 'More about me',
    selected: 'Selected work', seeAll: 'See all work',
    workTitle: ['Made', 'simple'], workLabel: '[ Work ]',
    workIntro: 'A selection of product work: apps, portals and websites where the hard part was making it simple.',
    archiveTitle: ['The', 'archive'], archiveLabel: '[ Archive ]',
    archiveIntro: 'Everything in one list: product work, websites, concepts and experiments from the last few years.',
    colProject: 'Project', colType: 'Type', colYear: 'Year',
    basedIn: 'Based in', credit: 'Credit', creditText: 'Design and development', social: 'Social',
    portraitAlt: 'Portrait of Vilius Rudelevičius',
    visit: 'Visit website', next: 'Next project', imageOf: 'image {i} of {n}',
    keyDecision: 'Key decision', challenge: 'Challenge', decision: 'Decision', why: 'Why it works',
    open: '[ Open ]', contact: '[ Contact ]', email: 'Email :', cv: 'CV :', download: 'Download PDF', sayHello: 'say hello'
  },
  lt: {
    langName: 'Lietuviškai',
    docTitle: 'Skaitmeninių produktų dizaineris',
    metaDesc: 'Skaitmeninių produktų dizaineris, kuris sudėtingas taisykles paverčia paprastais ekranais. Programėlės, portalai ir svetainės, Lietuva.',
    skip: 'Pereiti prie turinio',
    home: 'Pradžia', work: 'Darbai', archive: 'Archyvas', about: 'Apie', cvAria: 'Atsisiųsti CV (PDF)',
    menu: 'Meniu', close: 'Uždaryti', menuLabel: '[ Meniu ]', getInTouch: 'Susisiekti', language: 'Kalba', darkMode: 'Tamsi tema',
    approach: '[ Požiūris ]', moreAbout: 'Daugiau apie mane',
    selected: 'Atrinkti darbai', seeAll: 'Visi darbai',
    workTitle: ['Paprasti', 'sprendimai'], workLabel: '[ Darbai ]',
    workIntro: 'Produkto darbų rinkinys: programėlės, portalai ir svetainės, kuriose sunkiausia buvo viską padaryti paprasta.',
    archiveTitle: ['Visas', 'archyvas'], archiveLabel: '[ Archyvas ]',
    archiveIntro: 'Viskas viename sąraše: produktų dizainas, svetainės, koncepcijos ir eksperimentai iš pastarųjų kelerių metų.',
    colProject: 'Projektas', colType: 'Tipas', colYear: 'Metai',
    basedIn: 'Įsikūręs', credit: 'Autorius', creditText: 'Dizainas ir programavimas', social: 'Socialiniai tinklai',
    portraitAlt: 'Vilius Rudelevičius, portretas',
    visit: 'Aplankyti svetainę', next: 'Kitas projektas', imageOf: 'paveikslas {i} iš {n}',
    keyDecision: 'Pagrindinis sprendimas', challenge: 'Iššūkis', decision: 'Sprendimas', why: 'Kodėl tai veikia',
    open: '[ Atviras pasiūlymams ]', contact: '[ Kontaktai ]', email: 'El. paštas :', cv: 'CV :', download: 'Atsisiųsti PDF', sayHello: 'parašykite'
  }
};

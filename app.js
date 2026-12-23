(() => {
  'use strict';

  const S = window.SITE, P = window.PROJECTS, SEL = window.SELECTED, AR = window.ARCHIVE, UI = window.UI;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const html = document.documentElement, body = document.body;
  const view = $('#view'), stage = $('.stage'), tp = $('.tp'), tpLabel = $('.tp-label'), loader = $('.loader');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  const mail = `mailto:${S.email}`;

  /* ================= language ================= */
  let lang = html.lang === 'lt' ? 'lt' : 'en';          // set before paint by the inline script in index.html
  let ui = UI[lang];
  const tr = v => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] ?? v.en) : v;   // { en, lt } or a plain string
  const T = v => esc(tr(v));

  function setLang(l) {
    lang = l === 'lt' ? 'lt' : 'en';
    ui = UI[lang];
    html.lang = lang;
    try { localStorage.setItem('lang', lang); } catch {}
    $$('[data-t]').forEach(el => { el.textContent = ui[el.dataset.t]; });
    $$('[data-t-aria]').forEach(el => el.setAttribute('aria-label', ui[el.dataset.tAria]));
    $$('[data-t-title]').forEach(el => { el.title = ui[el.dataset.tTitle]; });
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    const desc = $('meta[name="description"]');
    if (desc) desc.content = ui.metaDesc;
  }

  const icon = (id, cls = 'ic') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const mask = h => `<span class="line"><span class="line-in">${h}</span></span>`;
  const cta = (href, text) => `<a class="cta" href="${href}" data-link>${mask(`${icon('arrow')}<span class="u">${esc(text)}</span>`)}</a>`;
  const years = list => { const y = list.map(x => +x.year); const a = Math.min(...y), b = Math.max(...y); return a === b ? `${a}` : `${a} — ${b}`; };
  const timeFmt = new Intl.DateTimeFormat('en-GB', { timeZone: S.timeZone, hour: '2-digit', minute: '2-digit' });
  const clock = () => timeFmt.format(new Date());

  let cleanups = [];
  const onCleanup = fn => cleanups.push(fn);

  /* ================= routes ================= */
  function parse(search = location.search) {
    const q = new URLSearchParams(search);
    if (q.has('project')) {
      const p = P.find(x => x.id === q.get('project'));
      if (p) return { page: 'project', p };
    }
    for (const k of ['work', 'archive', 'about']) if (q.has(k)) return { page: k };
    return { page: 'home' };
  }
  const labelFor = r => r.page === 'project' ? tr(r.p.title) : ui[r.page];

  /* ================= templates ================= */
  /* media: a list of pictures (a card that flips through them, see playTitle) or { file, view, still } (one moving character without a frame, see playArt) */
  function title(left, right, media, label, cls = '') {
    let i = 0;
    const art = !Array.isArray(media);
    const inner = art ? `<span class="tt-art"><img src="${media.still}" alt="" decoding="async"></span>`
      : `<span class="tt-card">${[0, 1].map(f => `<span class="tt-face">${media.map((s, k) => `<img src="${s}" alt="" decoding="async"${k === f % media.length ? ' class="is-on"' : ''}>`).join('')}</span>`).join('')}</span>`;
    const chars = s => [...s].map(ch => `<span class="tt-ch" style="--d:${(0.2 + i++ * 0.05).toFixed(2)}s">${esc(ch)}</span>`).join('');
    return `<h1 class="tt ${cls}${art ? ' has-art' : ''}" aria-label="${esc(label)}">
      <span class="tt-half tt-l" aria-hidden="true">${chars(left)}</span>
      <span class="tt-media" aria-hidden="true">${inner}</span>
      <span class="tt-half tt-r" aria-hidden="true">${chars(right)}</span>
    </h1>`;
  }

  function card(p) {
    const c = p.cover;
    const fit = c.fit === 'phone' ? 'is-contain is-phone' : c.fit === 'contain' ? 'is-contain' : '';
    return `<a class="card" href="?project=${p.id}" data-link data-fade>
      <div class="card-media ${fit}"${c.bg ? ` style="--c:${c.bg}"` : ''}>
        <img src="${c.src}" alt="${T(p.title)}, ${T(p.type)}"${c.pos ? ` style="object-position:${c.pos}"` : ''} loading="lazy" decoding="async">
      </div>
      <p class="card-cap"><span class="card-n">${pad(P.indexOf(p) + 1)}</span><span class="card-t">${T(p.title)}</span>${icon('arrow', 'ic card-arrow')}</p>
    </a>`;
  }

  function introRow(label, text, end) {
    return `<section class="row" data-reveal>
      <span class="rule"></span>
      <p class="lbl c-a" data-split>${esc(label)}</p>
      <div class="c-b numbered"><span class="num">${mask('01')}</span><p class="indent" data-split>${esc(text)}</p></div>
      <div class="c-c">${end}</div>
    </section>`;
  }

  function stack() {
    const K = window.STACK;
    let n = 0;
    return `<section class="sec stk">
      <div class="sec-head" data-reveal><h2 class="h-xl" data-split>${T(K.title)}</h2><p class="stk-lead" data-split>${T(K.lead)}</p></div>
      <div class="stk-cols">${K.groups.map((g, i) => `<div class="stk-g" data-reveal>
        <span class="rule"></span>
        <h3 class="stk-h"><span class="num">${mask(pad(i + 1))}</span><span data-split>${T(g.name)}</span></h3>
        <p class="stk-what" data-split>${T(g.what)}</p>
        <ul class="stk-tiles" data-fade>${g.tools.map(t => `<li class="tl"><span class="tl-n" aria-hidden="true">${pad(++n)}</span>${t.logo || `<span class="tl-sym" aria-hidden="true">${esc(t.sym)}</span>`}<span class="tl-name">${esc(t.name)}</span></li>`).join('')}</ul>
      </div>`).join('')}</div>
    </section>`;
  }

  function footer() {
    return `<footer class="ftr" data-reveal>
      <div class="row">
        <span class="rule"></span>
        <div class="c-a"><p data-split>©${new Date().getFullYear()}</p><p data-split>${T(S.location)} <span data-clock>${clock()}</span></p></div>
        <div class="c-b"><p class="lbl" data-split>${esc(ui.open)}</p><p class="indent" data-split>${T(S.open)} <a class="u-on" href="${mail}">${esc(ui.sayHello)}</a>.</p></div>
        <div class="c-c"><p class="lbl" data-split>${esc(ui.contact)}</p>
          <dl>
            <div><dt data-split>${esc(ui.email)}</dt><dd>${mask(`<a class="u" href="${mail}">${esc(S.email)}</a>`)}</dd></div>
            <div><dt data-split>LinkedIn :</dt><dd>${mask(`<a class="u" href="${S.linkedin}" target="_blank" rel="noopener">${esc(S.name)}</a>`)}</dd></div>
            <div><dt data-split>${esc(ui.cv)}</dt><dd>${mask(`<a class="u" href="${S.cv}" download>${esc(ui.download)}</a>`)}</dd></div>
          </dl>
        </div>
      </div>
    </footer>`;
  }

  /* ================= case study =================
     A project with an entry in window.CASES (data.js) shows its case study in the right column instead of
     the image stack: a carousel of app screens in phone frames that steps on its own (caseCarousel) or one cover
     picture, the case title and summary, the project details (and stats), then numbered sections with sub-headings,
     text, lists, key decision cards and pictures with captions. Stats count up (countUp). */
  const num = (v, s) => {
    let t = v.toFixed(Number.isInteger(s.value) ? 0 : 1);
    if (s.group) t = t.replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'lt' ? '\u00a0' : ',');
    if (lang === 'lt') t = t.replace('.', ',');
    return (s.pre || '') + t + (s.suffix || '');
  };
  function caseStudy(p, C) {
    const fig = (b, h) => `<figure class="cs-fig${b.narrow ? ' is-narrow' : ''}${b.cap ? ' has-cap' : ''}"><div class="cs-img" data-fade><img src="${b.img}" width="${b.w}" height="${b.h}" alt="${T(p.title)}, ${T(h)}" loading="lazy" decoding="async"></div>${b.cap ? `<figcaption class="cs-cap" data-reveal><p data-split>${T(b.cap)}</p></figcaption>` : ''}</figure>`;
    const text = items => `<div class="cs-text" data-reveal>${items.map(x => x.quote ? `<blockquote class="cs-quote" data-split>${T(x.quote)}</blockquote>` : `<p data-split>${T(x)}</p>`).join('')}</div>`;
    const list = items => `<ul class="cs-list" data-reveal>${items.map(x => Array.isArray(x)
      ? `<li><p class="cs-li-h" data-split>${T(x[0])}</p><p data-split>${T(x[1])}</p></li>`
      : `<li class="is-dot"><p data-split>${T(x)}</p></li>`).join('')}</ul>`;
    const stats = items => `<div class="cs-stats">${items.map(s => `<div class="cs-stat" data-reveal><span class="rule"></span><p class="cs-num" data-v="${s.value}"${s.group ? ' data-g' : ''} data-p="${esc(s.pre || '')}" data-x="${esc(s.suffix || '')}">${mask(esc(num(s.value, s)))}</p><p class="cs-stat-t" data-split>${T(s.text)}</p></div>`).join('')}</div>`;
    const decision = d => `<aside class="cs-dec" data-reveal><p class="cs-dec-k" data-split>${esc(ui.keyDecision)}</p>${d.intro ? `<p class="cs-dec-i" data-split>${T(d.intro)}</p>` : ''}<dl>${[['challenge', d.challenge], ['decision', d.decision], ['why', d.why]].map(([k, v]) => `<div><dt data-split>${esc(ui[k])}</dt><dd data-split>${T(v)}</dd></div>`).join('')}</dl></aside>`;
    const block = (b, h) => b.p ? text(b.p) : b.list ? list(b.list) : b.stats ? stats(b.stats)
      : b.h3 ? `<div class="cs-h3" data-reveal><h3 data-split>${T(b.h3)}</h3></div>` : b.decision ? decision(b.decision)
      : b.img ? fig(b, h) : b.pair ? `<div class="cs-pair${b.pair.some(x => x.cap) ? ' has-cap' : ''}">${b.pair.map(x => fig(x, h)).join('')}</div>` : '';
    const blocks = s => { let h = s.h.h2; return s.blocks.map(b => { if (b.h3) h = b.h3; return block(b, h); }).join(''); };   // pictures are named after the heading above them
    const secs = [];
    C.story.forEach(b => b.h2 ? secs.push({ h: b, blocks: [] }) : secs[secs.length - 1].blocks.push(b));
    const shot = k => `${T(p.title)}, ${esc(ui.imageOf.replace('{i}', k + 1).replace('{n}', C.hero.length))}`;
    const top = C.hero
      ? `<div class="cs-car" data-fade><span class="cs-car-glow" aria-hidden="true"></span>${C.hero.map((src, k) => `<figure class="cs-hp"><div><img src="${src}" alt="${shot(k)}" decoding="async"></div></figure>`).join('')}</div>`
      : C.cover ? `<figure class="cs-cover" data-fade><img src="${C.cover.img}" width="${C.cover.w}" height="${C.cover.h}" alt="${T(p.title)}" decoding="async"></figure>` : '';
    return `<div class="cs">
      ${top}
      <div class="cs-intro" data-reveal><p class="cs-lead" data-split>${T(C.title)}</p><p class="cs-sum indent" data-split>${T(C.summary)}</p></div>
      <dl class="cs-det">${C.details.map(([h, v]) => `<div data-reveal><span class="rule"></span><dt data-split>${T(h)}</dt>${v.map(x => `<dd data-split>${T(x)}</dd>`).join('')}</div>`).join('')}</dl>
      ${C.stats ? stats(C.stats) : ''}
      ${secs.map((s, k) => `<section class="cs-sec">
        <div class="cs-head" data-reveal><span class="rule"></span><p class="cs-n">${mask(pad(k + 1))}</p><div><h2 class="cs-t" data-split>${T(s.h.h2)}</h2>${s.h.sub ? `<p class="cs-sub" data-split>${T(s.h.sub)}</p>` : ''}</div></div>
        ${blocks(s)}
      </section>`).join('')}
    </div>`;
  }

  const pages = {
    home() {
      const sel = SEL.map(id => P.find(p => p.id === id)).filter(Boolean);
      return `<div class="pg pg-home">
        <section class="hero" data-reveal="hero" data-delay=".55">
          ${title(S.hero[0], S.hero[1], S.heroImages, `${S.name}, ${tr(S.role)}`, 'tt-hero')}
          <p class="hero-sub" data-split>${T(S.heroLine)}</p>
          <p class="hero-tag" data-split>${T(S.heroTag)}</p>
        </section>
        <div class="home-approach">${introRow(ui.approach, tr(S.approach), cta('?about', ui.moreAbout))}</div>
        ${stack()}
        <section class="sec">
          <div class="sec-head" data-reveal><h2 class="h-xl" data-split>${esc(ui.selected)}</h2>${cta('?work', ui.seeAll)}</div>
          <div class="grid">${sel.map(card).join('')}</div>
        </section>
        ${footer()}
      </div>`;
    },

    work() {
      return `<div class="pg pg-work">
        <section class="page-head" data-reveal="hero">${title(ui.workTitle[0], ui.workTitle[1], S.workArt, ui.work, 'tt-page')}</section>
        ${introRow(ui.workLabel, ui.workIntro, `<p class="lbl" data-split>${years(P)}</p>`)}
        <div class="grid grid-all">${P.map(card).join('')}</div>
        ${footer()}
      </div>`;
    },

    archive() {
      const rows = AR.map(a => {
        const link = a.project && P.some(p => p.id === a.project);
        const tag = link ? 'a' : 'div';
        return `<${tag} class="arow" data-img="${a.img}" data-reveal${link ? ` href="?project=${a.project}" data-link` : ''}>
          <span class="line"><span class="line-in arow-in">
            <span class="arow-t">${T(a.title)}${link ? icon('arrow') : ''}</span>
            <span class="arow-k">${T(a.type)}</span>
            <span class="arow-y">${esc(a.year)}</span>
          </span></span>
          <img class="arow-thumb" src="${a.img}" alt="" loading="lazy" decoding="async">
        </${tag}>`;
      }).join('');
      return `<div class="pg pg-archive">
        <section class="page-head" data-reveal="hero">${title(ui.archiveTitle[0], ui.archiveTitle[1], S.archiveImages, ui.archive, 'tt-page')}</section>
        ${introRow(ui.archiveLabel, ui.archiveIntro, `<p class="lbl" data-split>(${AR.length})</p>`)}
        <div class="alist">
          <div class="ahead" data-reveal><span class="rule"></span>${[ui.colProject, ui.colType, ui.colYear].map(t => `<span>${mask(esc(t))}</span>`).join('')}</div>
          ${rows}
        </div>
        ${footer()}
      </div>`;
    },

    about() {
      const A = S.about;
      const box = (h, lines) => `<div class="ab-box" data-reveal><h2 class="ab-title" data-split>${esc(h)}</h2><div class="ab-text">${lines.join('')}</div></div>`;
      return `<div class="pg pg-about">
        <h1 class="sr">${esc(ui.about)}</h1>
        <section class="ab">
          <div class="ab-photo-box" data-reveal><div class="ab-photo"><img src="${S.portrait}" alt="${esc(ui.portraitAlt)}" decoding="async"></div></div>
          <div class="ab-right">
            <div class="ab-intro" data-reveal>${A.body.map(t => `<p class="indent" data-split>${T(t)}</p>`).join('')}</div>
            <div class="ab-second">
              <ul class="ab-svc" data-reveal>${A.services.map((s, i) => `<li><span class="num">${mask(pad(i + 1))}</span><span class="ab-title" data-split>${T(s)}</span></li>`).join('')}</ul>
              <div class="ab-info">
                ${box(ui.basedIn, [`<p data-split>${T(S.location)}</p>`, `<p data-split>[ ${esc(A.city)} ]</p>`])}
                ${box(ui.credit, [`<p data-split>${esc(ui.creditText)}</p>`, `<p data-split>${esc(S.name)} ©${new Date().getFullYear()}</p>`])}
                ${box(ui.social, [`<p>${mask(`<a class="u" href="${S.linkedin}" target="_blank" rel="noopener">LinkedIn</a>`)}</p>`])}
                <div data-reveal><a class="ab-cta" href="${mail}">${mask(`${icon('arrow')}<span class="u">${esc(ui.getInTouch)}</span>`)}</a></div>
              </div>
            </div>
          </div>
        </section>
      </div>`;
    },

    project(p) {
      const i = P.indexOf(p), next = P[(i + 1) % P.length], C = window.CASES && CASES[p.id];
      const nextLink = cta(`?project=${next.id}`, ui.next);
      const alt = k => `${T(p.title)}, ${esc(ui.imageOf.replace('{i}', k + 1).replace('{n}', p.images.length))}`;
      const ext = (href, label) => `<a class="cta" href="${href}" target="_blank" rel="noopener">${mask(`<span class="u">${esc(label)}</span>${icon('out')}`)}</a>`;
      const links = [p.link && ext(p.link, ui.visit), p.stores && p.stores.ios && ext(p.stores.ios, 'App Store'), p.stores && p.stores.android && ext(p.stores.android, 'Google Play')].filter(Boolean);
      return `<div class="pg pg-project">
        <article class="proj">
          <div class="proj-info" data-reveal="hero" data-delay=".15">
            <div>
              <div class="proj-top"><p class="proj-n" data-split>${pad(i + 1)}</p><h1 class="proj-title" data-split>${T(p.title)}</h1></div>
              <div class="proj-mid">
                <p class="proj-year" data-split>[ ${esc(p.year)} ]</p>
                <div>
                  <div class="proj-roles"><p class="proj-type" data-split>${T(p.type)}</p>${p.roles.map(r => `<p data-split>${T(r)}</p>`).join('')}</div>
                  <p class="proj-text" data-split>${T(p.text)}</p>
                  ${links.length ? `<p class="proj-link">${links.join('')}</p>` : ''}
                </div>
              </div>
            </div>
            <div class="proj-next-wrap">${nextLink}</div>
          </div>
          ${C ? caseStudy(p, C) : `<div class="proj-imgs">${p.images.map((src, k) => `<figure class="proj-img" data-fade><img src="${src}" alt="${alt(k)}"${k > 1 ? ' loading="lazy"' : ''} decoding="async"></figure>`).join('')}</div>`}
        </article>
        <div class="proj-end only-m" data-reveal>${nextLink}</div>
        ${footer()}
      </div>`;
    }
  };

  /* ================= line splitting ================= */
  function split(el) {
    if (el.__src == null) el.__src = el.innerHTML;
    else el.innerHTML = el.__src;
    el.classList.remove('is-split');

    const tokens = [];
    let last = null; // last word span, for glueing punctuation that follows an inline element
    [...el.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { tokens.push(document.createTextNode(' ')); last = null; return; }
          if (last) { last.append(part); return; }
          const w = document.createElement('span');
          w.className = 'w'; w.textContent = part; tokens.push(w); last = w;
        });
      } else if (n.nodeType === 1) {
        const w = document.createElement('span');
        w.className = 'w'; w.append(n.cloneNode(true)); tokens.push(w); last = w;
      }
    });

    el.textContent = '';
    tokens.forEach(t => el.append(t));

    const lines = [];
    let top = null, cur = null;
    tokens.forEach(t => {
      if (t.nodeType === 1) {
        const y = Math.round(t.getBoundingClientRect().top);
        if (top === null || Math.abs(y - top) > 3) { cur = []; lines.push(cur); top = y; }
        cur.push(t);
      } else if (cur) cur.push(t);
    });

    el.textContent = '';
    lines.forEach(ln => {
      while (ln.length && ln[ln.length - 1].nodeType === 3) ln.pop();
      const outer = document.createElement('span'); outer.className = 'line';
      const inner = document.createElement('span'); inner.className = 'line-in';
      ln.forEach(t => inner.append(t));
      outer.append(inner); el.append(outer);
    });
    el.classList.add('is-split');
  }

  function indexGroup(g, extra = 0) {
    const base = parseFloat(g.dataset.delay || 0) + extra;
    $$('.line-in', g).forEach((el, i) => el.style.setProperty('--d', `${(base + i * 0.075).toFixed(3)}s`));
  }

  /* Big titles shrink to fit when a word is too long for the screen (longer Lithuanian words, phones). */
  function fitTitles() {
    $$('.tt', view).forEach(tt => {
      tt.style.setProperty('--k', 1);
      const halves = $$('.tt-half', tt), media = $('.tt-media', tt);
      const gap = parseFloat(getComputedStyle(tt).columnGap) || 0;
      const need = halves.reduce((w, h) => w + h.offsetWidth, 0) + media.offsetWidth + gap * 2;
      const room = tt.parentElement.clientWidth * 0.96;
      if (need > room) tt.style.setProperty('--k', (room / need).toFixed(3));
    });
  }

  function prepare() {
    fitTitles();
    $$('[data-split]', view).forEach(split);
    $$('[data-reveal]', view).forEach(g => indexGroup(g));
  }

  let lastW = innerWidth, rt;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      if (innerWidth === lastW) return;
      lastW = innerWidth;
      prepare();
    }, 180);
  });

  /* ================= reveals ================= */
  function observe() {
    const io = new IntersectionObserver(entries => {
      let k = 0;
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        if (el.hasAttribute('data-fade')) el.style.setProperty('--d', `${(k * 0.12).toFixed(2)}s`);
        else if (k) indexGroup(el, k * 0.06);
        el.classList.add('is-in');
        io.unobserve(el);
        k++;
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0 });
    $$('[data-reveal]:not([data-reveal="hero"]), [data-fade]', view).forEach(el => io.observe(el));
    onCleanup(() => io.disconnect());
  }

  /* The title card flips like a playing card: the face turning to the front already shows the next image,
     and once a flip lands the face now at the back gets the image after that. Every face holds all images
     (so the loader waits for them and nothing has to load mid-flip); .is-on picks the one shown. */
  function playTitle(tt) {
    tt.classList.add('is-play');
    const card = $('.tt-card', tt), faces = $$('.tt-face', tt), art = $('.tt-art', tt);
    if (art) playArt(art);   // the Work title has a moving character instead of the card
    if (!card) return;
    const n = $$('img', faces[0]).length;
    if (n < 2 || reduce) return;
    const show = (face, k) => $$('img', face).forEach((im, j) => im.classList.toggle('is-on', j === k));
    let i = 0, turn = 0, timer, after;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        if (document.hidden) return;
        i = (i + 1) % n; turn++;
        card.style.setProperty('--turn', turn);
        after = setTimeout(() => show(faces[(turn + 1) % 2], (i + 1) % n), 1150);
      }, 1800);
    }, 2200);
    onCleanup(() => { clearTimeout(start); clearInterval(timer); clearTimeout(after); });
  }

  /* The character in the Work title is a vector (Lottie) animation drawn as SVG, so it is sharp at any size.
     The player and the file load once, the first time that page opens. Until they are here the still, which is
     the animation's first frame, stands in; it also stays if they fail to load or animations are turned off. */
  let artReady = null;
  function loadArt() {
    return artReady || (artReady = Promise.all([
      fetch(S.workArt.file).then(r => r.ok ? r.text() : Promise.reject(new Error(r.status))),
      new Promise((ok, fail) => {
        const s = document.createElement('script');
        s.src = 'vendor/lottie_light.min.js';
        s.onload = ok; s.onerror = fail;
        document.head.append(s);
      })
    ]).then(([json]) => json));
  }
  function playArt(box) {
    if (reduce) return;
    let anim, io, gone = false;
    onCleanup(() => { gone = true; if (io) io.disconnect(); if (anim) anim.destroy(); });
    loadArt().then(json => {
      if (gone) return;
      anim = window.lottie.loadAnimation({
        container: box, renderer: 'svg', loop: true, autoplay: false,
        animationData: JSON.parse(json),                    // a fresh copy each time: the player changes it
        rendererSettings: { viewBoxSize: S.workArt.view }
      });
      anim.addEventListener('DOMLoaded', () => {
        $('img', box).remove();
        io = new IntersectionObserver(([e]) => e.isIntersecting ? anim.play() : anim.pause());   // rests while scrolled away
        io.observe(box);
      });
    }).catch(() => { artReady = null; });
  }

  /* ================= page features ================= */
  let apv;
  function archiveHover() {
    const list = $('.alist', view);
    if (!list || !canHover || reduce) return;
    if (!apv) { apv = document.createElement('div'); apv.className = 'apv'; apv.setAttribute('aria-hidden', 'true'); body.append(apv); }
    apv.textContent = '';
    let x = -1, y = -1, cx = 0, cy = 0, raf = 0, cur = null, z = 1, lo = 0, hi = 0;
    /* The preview sits in the free gap between the longest title and the type column (measured, so it works
       for both languages) and drifts a little with the cursor inside that gap. */
    const bounds = () => {
      const half = apv.offsetWidth / 2, m = innerWidth * 0.012;
      const ends = $$('.arow-t', list).map(t => { const r = document.createRange(); r.selectNodeContents(t); return r.getBoundingClientRect().right; });
      lo = Math.max(...ends) + innerWidth * 0.008 + half + m;   // + the .8vw hover shift
      hi = $('.arow-k', list).getBoundingClientRect().left - half - m;
      if (lo > hi) lo = hi = (lo + hi) / 2;
    };
    const place = (tx, ty) => {
      const mid = (lo + hi) / 2;
      return [Math.min(Math.max(mid + (tx - mid) * 0.12, lo), hi), ty];
    };
    const tick = () => {
      const [tx, ty] = place(x, y);
      cx += (tx - cx) * 0.13; cy += (ty - cy) * 0.13;
      apv.style.setProperty('--x', `${cx.toFixed(1)}px`);
      apv.style.setProperty('--y', `${cy.toFixed(1)}px`);
      raf = (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3) ? requestAnimationFrame(tick) : 0;
    };
    const show = row => {
      if (row === cur) return;
      cur && cur.classList.remove('is-hover');
      cur = row;
      if (!row) { list.classList.remove('is-hover'); apv.classList.remove('is-on'); return; }
      if (!apv.classList.contains('is-on')) { bounds(); [cx, cy] = place(x, y); }
      row.classList.add('is-hover'); list.classList.add('is-hover'); apv.classList.add('is-on');
      const img = new Image(); img.alt = ''; img.src = row.dataset.img; img.className = 'is-top'; img.style.zIndex = ++z;
      apv.append(img);
      while (apv.children.length > 3) apv.firstElementChild.remove();
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const update = () => {
      if (x < 0) return;
      const el = document.elementFromPoint(x, y);
      const row = el && el.closest('.arow');
      show(row && list.contains(row) ? row : null);
    };
    const move = e => { x = e.clientX; y = e.clientY; update(); if (!raf) raf = requestAnimationFrame(tick); };
    const scroll = () => update();
    addEventListener('mousemove', move, { passive: true });
    addEventListener('scroll', scroll, { passive: true });
    onCleanup(() => { removeEventListener('mousemove', move); removeEventListener('scroll', scroll); cancelAnimationFrame(raf); show(null); });
  }

  /* About: the sticky portrait zooms out from 1.3 to 1 over the whole scroll of the page */
  function aboutPhoto() {
    const ph = $('.ab-photo', view);
    if (!ph || reduce) return;
    const img = $('img', ph);
    let raf = 0;
    const upd = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(Math.max(scrollY / max, 0), 1) : 0;
      img.style.setProperty('--s', (1.3 - p * 0.3).toFixed(4));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    upd();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    onCleanup(() => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); });
  }

  /* Case study carousel, as on the motion portfolio's project page: the phones sit in slots -3…4 (one phone
     width ≈ 104.7% apart, the middle one full size, the rest at 280/360) and all step one slot left every
     2.4 s (1.4 s move, 1 s hold). The phone that leaves at slot -3 jumps, hidden, to slot 4. The loop is one
     Web Animation per phone; it waits ~1 s after the page enters and pauses while out of view or the tab is hidden. */
  function caseCarousel() {
    const box = $('.cs-car', view);
    if (!box) return;
    const phones = $$('.cs-hp', box), n = phones.length, STEP = 2.4, MOVE = 1.4, N = n * STEP, small = 280 / 360;
    const X = { '-3': -1061, '-2': -713, '-1': -377, 0: 0, 1: 377, 2: 713, 3: 1061, 4: 1409 };   // px at a 360px phone
    const at = (slot, s) => `translateX(${(X[slot] / 3.6).toFixed(3)}%) scale(${s})`, E = 'cubic-bezier(.4,0,.2,1)', runs = [];
    phones.forEach((el, i) => {
      let slot = i <= 4 ? i : i - n;
      const f = [{ offset: 0, transform: at(slot, slot === 0 ? 1 : small), opacity: 1 }];
      const add = (sec, sl, s, o, easing = 'linear') => { f[f.length - 1].easing = easing; f.push({ offset: Math.min(sec / N, 1), transform: at(sl, s), opacity: o }); };
      for (let k = 0; k < n; k++) {
        const t0 = STEP * k, to = slot - 1, s = to === 0 ? 1 : small, last = k === n - 1;
        add(t0 + MOVE, to, s, 1, E);
        if (to < -2) {
          add(t0 + STEP - .004, to, s, 1); add(t0 + STEP - .002, to, s, 0); add(t0 + STEP - .001, 4, s, 0);
          add(t0 + STEP, 4, s, last ? 1 : 0); if (!last) add(t0 + STEP + .002, 4, s, 1);
          slot = 4;
        } else { add(t0 + STEP, to, s, 1); slot = to; }
      }
      el.style.transform = f[0].transform;
      if (!reduce) runs.push(el.animate(f, { duration: N * 1000, delay: 980, iterations: Infinity }));
    });
    if (!runs.length) return;
    let vis = true;
    const sync = () => runs.forEach(r => vis && !document.hidden ? r.play() : r.pause());
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; sync(); }, { threshold: .08 });
    io.observe(box);
    document.addEventListener('visibilitychange', sync);
    onCleanup(() => { io.disconnect(); document.removeEventListener('visibilitychange', sync); runs.forEach(r => r.cancel()); });
  }

  /* Case study stats count up from zero the first time they are seen */
  function countUp() {
    const els = $$('.cs-num', view);
    if (!els.length || reduce) return;
    let alive = true;
    const run = el => {
      const out = $('.line-in', el) || el;
      const s = { value: +el.dataset.v, group: el.hasAttribute('data-g'), pre: el.dataset.p, suffix: el.dataset.x };
      const t0 = performance.now();
      const step = now => {
        if (!alive) return;
        const k = Math.min((now - t0) / 1600, 1);
        out.textContent = num(s.value * (1 - Math.pow(1 - k, 3)), s);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    els.forEach(el => { ($('.line-in', el) || el).textContent = num(0, { value: +el.dataset.v, pre: el.dataset.p, suffix: el.dataset.x }); });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); run(e.target); } }), { rootMargin: '0px 0px -7% 0px' });
    els.forEach(el => io.observe(el));
    onCleanup(() => { alive = false; io.disconnect(); });
  }

  /* ================= render + enter ================= */
  function render(r) {
    view.innerHTML = r.page === 'project' ? pages.project(r.p) : pages[r.page]();
    document.title = r.page === 'home' ? `${S.name} — ${ui.docTitle}` : `${labelFor(r)} — ${S.name}`;
    $$('[data-nav]').forEach(a => {
      const on = a.dataset.nav === r.page;
      a.classList.toggle('is-active', on);
      on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    });
  }

  function enter() {
    body.classList.add('ready');
    const hero = $('[data-reveal="hero"]', view);
    if (hero) {
      hero.classList.add('is-in');
      const tt = $('.tt', hero);
      if (tt) playTitle(tt);
    }
    observe();
    archiveHover();
    aboutPhoto();
    caseCarousel();
    countUp();
  }

  function teardown() {
    cleanups.forEach(fn => fn());
    cleanups = [];
  }

  /* ================= navigation ================= */
  /* Navigation never drops a click:
     - a click while the curtain is coming in is remembered and runs right after it;
     - the page is clickable again as soon as the new page is in (the curtain slides away on its own);
     - if anything fails, the browser simply loads the address. */
  let busy = false, queued = null, outTimer = 0;
  const here = () => location.pathname + location.search;
  /* The current address without ?lang= (a ?lang= link only sets the language on arrival). */
  const hereClean = () => {
    const q = new URLSearchParams(location.search);
    q.delete('lang');
    const s = q.toString().replace(/=(?=&|$)/g, '');
    return location.pathname + (s ? `?${s}` : '');
  };

  /* url: where to go (null = stay on this page). push: add a history entry. opts.lang: switch language. */
  async function go(url, push = true, opts = {}) {
    if (busy) { queued = [url, push, opts]; return; }
    if (url == null) url = hereClean();
    busy = true;
    clearTimeout(outTimer);
    try {
      const next = parse(new URL(url, location.href).search);
      setMenu(false);
      tpLabel.textContent = opts.lang ? UI[opts.lang].langName : labelFor(next);
      tp.classList.remove('is-run', 'is-out');
      void tp.offsetWidth;                     // restarts the curtain if it was still sliding away
      tp.classList.add('is-run');
      hdr.classList.remove('is-scrolled');
      stage.classList.add('is-leaving');
      await wait(1000);
      if (opts.lang) setLang(opts.lang);
      history[push ? 'pushState' : 'replaceState']({}, '', url);
      teardown();
      render(next);
      prepare();
      scrollTo(0, 0);
      stage.classList.remove('is-leaving');
      tp.classList.add('is-out');
      view.focus({ preventScroll: true });
      enter();
    } catch (err) {
      console.error(err);
      if (opts.lang) { try { localStorage.setItem('lang', opts.lang); } catch {} }
      location.assign(url);
      return;
    } finally {
      busy = false;
    }
    outTimer = setTimeout(() => tp.classList.remove('is-run', 'is-out'), reduce ? 0 : 950);
    if (queued) {
      const [u, p, o] = queued;
      queued = null;
      const target = u == null ? null : new URL(u, location.href);
      const changes = o.lang ? o.lang !== lang : (target.pathname + target.search) !== here();
      if (changes) go(u, p, o);
    }
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-link]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const url = new URL(a.href, location.href);
    if (url.search === location.search && url.pathname === location.pathname) {
      setMenu(false);
      scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      return;
    }
    go(url.pathname + url.search);
  });

  /* Language buttons: same page, other language, behind the same curtain. */
  $$('[data-lang]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang && !busy) return;
    go(null, false, { lang: b.dataset.lang });
  }));

  addEventListener('popstate', () => go(here(), false));

  /* ================= light / dark ================= */
  /* The theme is set before first paint by the inline script in index.html (dark unless the visitor chose light).
     Switching spreads the new theme from the switch as a growing circle where the browser supports it. */
  const themeMeta = $('meta[name="theme-color"]');
  const syncTheme = () => {
    const dark = html.dataset.theme === 'dark';
    $$('[data-theme-toggle]').forEach(b => b.setAttribute('aria-checked', String(dark)));
    if (themeMeta) themeMeta.content = dark ? '#0b0b0b' : '#ffffff';
  };
  function setTheme(next, from) {
    const apply = () => {
      html.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch {}
      syncTheme();
    };
    if (reduce || !from || !document.startViewTransition) return apply();
    const r = from.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => {
      html.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
        { duration: 750, easing: 'cubic-bezier(.76,0,.24,1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(() => {});
  }
  $$('[data-theme-toggle]').forEach(b => b.addEventListener('click', () => {
    setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark', b);
  }));
  syncTheme();

  /* ================= menu ================= */
  const burger = $('.burger'), menu = $('#menu');
  $$('.menu-in', menu).forEach((el, i) => el.style.setProperty('--i', i));
  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
  }
  burger.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
  $('[data-close]', menu).addEventListener('click', () => setMenu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  matchMedia('(min-width: 769px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  /* ================= static bits ================= */
  setLang(lang);
  $$('[data-mail]').forEach(a => { a.href = mail; });
  /* CV in the menu: downloads the PDF from data.js (SITE.cv); on phones the menu closes after the tap */
  $$('[data-cv]').forEach(a => { a.href = S.cv; a.addEventListener('click', () => setMenu(false)); });
  $$('[data-count]').forEach(el => { el.textContent = `(${el.dataset.count === 'work' ? P.length : AR.length})`; });
  $$('.hdr .mi').forEach((el, i) => el.style.setProperty('--d', `${(0.05 + i * 0.06).toFixed(2)}s`));
  /* Frosted pills behind the top bar groups once the page is scrolled (see .is-scrolled in style.css) */
  const hdr = $('.hdr');
  const pills = () => hdr.classList.toggle('is-scrolled', scrollY > 30);
  addEventListener('scroll', pills, { passive: true });
  pills();
  setInterval(() => $$('[data-clock]').forEach(el => { el.textContent = clock(); }), 10000);

  /* ================= boot with loader ================= */
  async function boot() {
    render(parse());
    const count = $('.loader-count');
    const imgs = $$('img', view).filter(im => im.loading !== 'lazy');
    const total = imgs.length + 1;
    let done = 0;
    const tick = () => { done++; };
    imgs.forEach(im => {
      if (im.complete) tick();
      else { im.addEventListener('load', tick, { once: true }); im.addEventListener('error', tick, { once: true }); }
    });
    const fonts = (document.fonts ? document.fonts.ready : Promise.resolve()).then(tick);

    if (reduce) {
      await fonts; prepare(); loader.classList.add('is-gone'); enter(); return;
    }

    /* The counter follows real progress but never runs faster than ~1.3 s, and it is time-based,
       so a throttled tab still finishes. */
    const t0 = performance.now();
    await new Promise(res => {
      let shown = 0, prev = t0;
      const step = () => {
        const now = performance.now(), dt = now - prev; prev = now;
        const real = (done / total) * 100;
        const paced = Math.min((now - t0) / 1300, 1) * 100;
        const goal = now - t0 > 9000 ? 100 : Math.min(real, paced);
        shown += (goal - shown) * (1 - Math.exp(-dt / 110));
        if (goal >= 100 && shown > 99) shown = 100;
        count.textContent = `${Math.floor(shown)}%`;
        if (shown >= 100) return res();
        setTimeout(step, 16);
      };
      step();
    });
    await fonts;
    prepare();
    await wait(180);
    loader.classList.add('is-done');
    await wait(650);
    enter();
    await wait(1000);
    loader.classList.add('is-gone');
  }

  boot();
})();

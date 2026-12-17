/* ═══════════════════════════════════════════════════════════════════
   FONT AESTHETICS — Exhibition interactions
   Vanilla JS. No dependencies, no build step.
   ═══════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const CATALOG = window.FA_CATALOG;
  if (!CATALOG) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const BASE = 'https://greatbeing.github.io/font-aesthetics/';
  const GH_BLOB = 'https://github.com/Greatbeing/font-aesthetics/blob/master/';

  const html = document.documentElement;
  const body = document.body;
  const header = $('#siteHeader');
  const main = $('#main');

  /* ── Helpers ──────────────────────────────────────────────────── */
  function getWord(lang, id) {
    return CATALOG[lang].find(w => w.id === id);
  }
  function sourceUrl(word) {
    const prefix = word.lang === 'zh' ? 'examples/' : 'examples/english/';
    return GH_BLOB + encodeURI(prefix + word.file);
  }
  function variantsAttr(image, sizes) {
    if (!image) return '';
    return `srcset="${image.variants.map(v => `${esc(v.path)} ${v.w}w`).join(', ')}" sizes="${sizes}"`;
  }
  function applyImage(img, image, sizes) {
    img.srcset = image.variants.map(v => `${v.path} ${v.w}w`).join(', ');
    img.sizes = sizes;
    img.src = image.fallback;
    img.width = image.width;
    img.height = image.height;
  }
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
      } catch (err) { return false; }
    }
  }
  let toastTimer;
  const toast = $('#toast');
  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add('is-on'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-on');
      setTimeout(() => { toast.hidden = true; }, 320);
    }, 1900);
  }
  function flashLabel(btn, label, ms = 1700) {
    const original = btn.dataset.label || btn.textContent;
    btn.dataset.label = original;
    btn.textContent = label;
    clearTimeout(btn._timer);
    btn._timer = setTimeout(() => { btn.textContent = original; }, ms);
  }

  /* ── Theme ────────────────────────────────────────────────────── */
  const themeBtn = $('#themeToggle');
  function applyTheme(theme) {
    const t = theme === 'paper' ? 'paper' : 'ink';
    html.dataset.theme = t;
    themeBtn.setAttribute('aria-pressed', t === 'paper' ? 'true' : 'false');
    themeBtn.setAttribute('aria-label', t === 'paper' ? '切换为夜展灯光' : '切换为纸色灯光');
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'paper' ? '#f2ecdf' : '#08090b');
  }
  applyTheme(html.dataset.theme || 'ink');
  themeBtn.addEventListener('click', () => {
    const next = html.dataset.theme === 'paper' ? 'ink' : 'paper';
    applyTheme(next);
    try { localStorage.setItem('fa-theme', next); } catch (e) { /* ignore */ }
  });

  /* ── Mobile menu ──────────────────────────────────────────────── */
  const menu = $('#mobileMenu');
  const menuOpen = $('#menuOpen');
  let menuOpenState = false;
  function openMenu() {
    if (menuOpenState) return;
    menuOpenState = true;
    menu.hidden = false;
    menuOpen.setAttribute('aria-expanded', 'true');
    menuOpen.setAttribute('aria-label', '关闭导航菜单');
    body.classList.add('is-locked');
    requestAnimationFrame(() => menu.classList.add('is-open'));
    const first = menu.querySelector('a');
    if (first) first.focus({ preventScroll: true });
  }
  function closeMenu(restoreFocus = true) {
    if (!menuOpenState) return;
    menuOpenState = false;
    menu.classList.remove('is-open');
    menuOpen.setAttribute('aria-expanded', 'false');
    menuOpen.setAttribute('aria-label', '打开导航菜单');
    body.classList.remove('is-locked');
    const hide = () => { if (!menuOpenState) menu.hidden = true; };
    setTimeout(hide, reduceMotion.matches ? 0 : 300);
    if (restoreFocus) menuOpen.focus({ preventScroll: true });
  }
  menuOpen.addEventListener('click', () => (menuOpenState ? closeMenu() : openMenu()));
  $$('a', menu).forEach(a => a.addEventListener('click', () => closeMenu(false)));
  window.matchMedia('(min-width: 1021px)').addEventListener('change', e => { if (e.matches) closeMenu(false); });

  /* ── Hero selected works ──────────────────────────────────────── */
  const FEATURED = [
    { word: '自由', scheme: '边界消失', metaphor: '自由不是飞向天空，而是框不再能定义你。', accent: '#7fb8d8', key: 'freedom', label: 'FREEDOM' },
    { word: '控制', scheme: '看不见的线', metaphor: '控制不是锁链，是你以为自己在选择。', accent: '#4fd6e0', key: 'control', label: 'CONTROL' },
    { word: '时间', scheme: '握不住的长度', metaphor: '时间不是钟表，是你握不住的长度。', accent: '#c9a36a', key: 'time', label: 'TIME' },
    { word: '沉默', scheme: '压回去的声音', metaphor: '沉默不是没有声音，是所有的声音都停在字里。', accent: '#9aa4ac', key: 'silence', label: 'SILENCE' },
    { word: '梦', scheme: '边界溶解', metaphor: '梦不解释，它只让形状变得不确定。', accent: '#b9a6ff', key: 'dream', label: 'DREAM' },
    { word: '远方', scheme: '不可抵达的坐标', metaphor: '远方不是一个地方，是眼睛的延长线。', accent: '#f0a64a', key: 'elsewhere', label: 'ELSEWHERE' },
  ].map(h => ({
    ...h,
    image: {
      ratio: 0.75, width: 900, height: 1200,
      variants: [
        { w: 480, path: `assets/atelier/${h.key}/${h.key}-480.webp` },
        { w: 900, path: `assets/atelier/${h.key}/${h.key}-900.webp` },
      ],
      fallback: `assets/atelier/${h.key}/${h.key}-900.webp`,
    },
  }));
  const featured = FEATURED;
  const hero = $('.hero');
  const heroStage = $('#heroStage');
  const stageArt = $('#stageArt');
  const stageGlow = $('#stageGlow');
  const heroPosterA = $('#heroPosterA');
  const heroPosterB = $('#heroPosterB');
  const heroPosterBtn = $('#heroPosterBtn');
  const heroWord = $('#heroWord');
  const heroScheme = $('#heroScheme');
  const heroMetaphor = $('#heroMetaphor');
  const heroCount = $('#heroCount');
  const heroDots = $('#heroDots');
  let heroIdx = -1;
  let activePoster = heroPosterA;
  let heroTimer = null;
  let heroPaused = false;

  function stopHeroTimer() { clearInterval(heroTimer); heroTimer = null; }
  function startHeroTimer() {
    stopHeroTimer();
    if (reduceMotion.matches || heroPaused || document.hidden) return;
    heroTimer = setInterval(() => showHero(heroIdx + 1), 5600);
  }
  function renderHeroDots() {
    heroDots.innerHTML = featured.map((f, i) => `<button class="stage-dot" type="button" aria-label="精选作品 ${i + 1}：${esc(f.word)} · ${esc(f.scheme)}"></button>`).join('');
    $$('.stage-dot', heroDots).forEach((dot, i) => dot.addEventListener('click', () => { showHero(i); startHeroTimer(); }));
  }
  function showHero(index) {
    if (!featured.length) return;
    const i = ((index % featured.length) + featured.length) % featured.length;
    const f = featured[i];
    heroIdx = i;
    const image = f.image;
    heroWord.textContent = f.word;
    heroScheme.textContent = f.scheme;
    heroMetaphor.textContent = f.metaphor;
    heroCount.innerHTML = `${String(i + 1).padStart(2, '0')} <i>/ ${String(featured.length).padStart(2, '0')}</i>`;
    heroPosterBtn.setAttribute('aria-label', `前往造像台：${f.word} · ${f.scheme}`);
    hero.style.setProperty('--hero-accent', f.accent);
    stageGlow.style.setProperty('--stage-accent', f.accent);
    stageArt.style.setProperty('--poster-ratio', image.ratio);
    const incoming = activePoster === heroPosterA ? heroPosterB : heroPosterA;
    const outgoing = activePoster;
    const swap = () => {
      incoming.classList.add('is-active');
      outgoing.classList.remove('is-active');
      activePoster = incoming;
    };
    applyImage(incoming, image, '(max-width: 1020px) 80vw, 34vw');
    incoming.alt = `${f.word} · ${f.scheme}`;
    if (incoming.complete && incoming.naturalWidth > 0) {
      requestAnimationFrame(swap);
    } else {
      incoming.onload = () => requestAnimationFrame(swap);
      incoming.onerror = () => requestAnimationFrame(swap);
    }
    $$('.stage-dot', heroDots).forEach((d, di) => {
      d.classList.toggle('is-active', di === i);
      if (di === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
  }
  renderHeroDots();
  showHero(0);
  startHeroTimer();
  heroStage.addEventListener('pointerenter', () => { heroPaused = true; stopHeroTimer(); });
  heroStage.addEventListener('pointerleave', () => { heroPaused = false; startHeroTimer(); });
  heroStage.addEventListener('focusin', () => { heroPaused = true; stopHeroTimer(); });
  heroStage.addEventListener('focusout', () => { heroPaused = false; startHeroTimer(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopHeroTimer(); else startHeroTimer(); });
  $('#heroPrev').addEventListener('click', () => { showHero(heroIdx - 1); startHeroTimer(); });
  $('#heroNext').addEventListener('click', () => { showHero(heroIdx + 1); startHeroTimer(); });
  heroPosterBtn.addEventListener('click', () => {
    const target = document.getElementById('atelier');
    if (target) target.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
  });

  // Gentle pointer parallax — fine pointers only, never with reduced motion.
  hero.addEventListener('pointermove', e => {
    if (!finePointer.matches || reduceMotion.matches) return;
    const r = hero.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    hero.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    hero.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    const sr = stageArt.getBoundingClientRect();
    if (e.clientX >= sr.left - 30 && e.clientX <= sr.right + 30 && e.clientY >= sr.top - 30 && e.clientY <= sr.bottom + 30) {
      const rx = ((e.clientY - (sr.top + sr.height / 2)) / sr.height) * -4.5;
      const ry = ((e.clientX - (sr.left + sr.width / 2)) / sr.width) * 4.5;
      heroPosterBtn.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      heroPosterBtn.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    } else {
      heroPosterBtn.style.setProperty('--rx', '0deg');
      heroPosterBtn.style.setProperty('--ry', '0deg');
    }
  });
  hero.addEventListener('pointerleave', () => {
    heroPosterBtn.style.setProperty('--rx', '0deg');
    heroPosterBtn.style.setProperty('--ry', '0deg');
    hero.style.setProperty('--mx', '68%');
    hero.style.setProperty('--my', '42%');
  });

  /* ── Gallery ──────────────────────────────────────────────────── */
  const gallerySection = $('#gallery');
  const roomStage = $('#roomStage');
  const wordList = $('#wordList');
  const railCount = $('#railCount');
  const galleryState = { lang: 'zh', wordIndex: 0, userNavigated: false };

  const PENDING_BG = {
    loneliness: ['#0c0e13', '#10151d', '#14181d', '#171411', '#10151c'],
    LOVE: ['#190d0f', '#171113', '#1a0f08', '#0e121b', '#171018'],
    HAPPINESS: ['#1b1710', '#151b20', '#1a1915', '#1e1510', '#1a170f'],
    DESIRE: ['#1b0d10', '#1b130e', '#1a0b12', '#10131b', '#1b130d'],
    STRUGGLE: ['#11161b', '#181613', '#1d120d', '#101810', '#14181b'],
    LONELINESS: ['#10141b', '#141820', '#171b20', '#1c1915', '#0f151c'],
  };
  function pendingPlate(word, scheme) {
    const variant = ((scheme.n - 1) % 5) + 1;
    const bg = (PENDING_BG[word.id] || ['#11141b'])[(scheme.n - 1) % 5];
    const fg = word.lang === 'zh' ? '#eee6d8' : '#ece4d6';
    const state = scheme.prompt ? '提示词已就绪 · PROMPT READY' : '仅概念稿 · CONCEPT ONLY';
    return `<div class="unprinted unprinted--p${variant}${word.lang === 'en' ? ' unprinted--en' : ''}" style="--p-bg:${esc(bg)};--p-a:${esc(word.accent)};--p-fg:${fg}">
      <div class="unprinted-top"><span>${word.lang === 'en' ? 'EN' : 'ZH'} · ${esc(word.word)}</span><b>未显影 / UNREALIZED</b></div>
      <div class="unprinted-word" aria-hidden="true">${esc(word.word)}</div>
      <div class="unprinted-bottom"><div><span class="unprinted-title">${esc(scheme.shortMetaphor)}</span><span class="unprinted-note">${state}</span></div></div>
    </div>`;
  }

  function renderWordList() {
    const words = CATALOG[galleryState.lang];
    wordList.classList.toggle('room-tab-en', galleryState.lang === 'en');
    wordList.innerHTML = words.map((w, i) => {
      const active = i === galleryState.wordIndex;
      const local = galleryState.lang === 'zh' ? w.latin : w.local;
      return `<button class="word-tab${active ? ' is-active' : ''}" type="button" role="tab" id="word-tab-${i}" aria-selected="${active}" aria-controls="roomPanel" tabindex="${active ? '0' : '-1'}" data-index="${i}">
        <span class="word-tab-no">${esc(w.index)}</span>
        <span class="word-tab-word">${esc(w.word)}</span>
        <span class="word-tab-latin">${esc(local)}</span>
      </button>`;
    }).join('');
    $$('.word-tab', wordList).forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.index);
        if (idx === galleryState.wordIndex) return;
        galleryState.wordIndex = idx;
        galleryState.userNavigated = true;
        renderWordList();
        renderRoom();
        updateGalleryHash();
        const active = $(`#word-tab-${idx}`, wordList);
        if (active) active.focus({ preventScroll: true });
      });
      btn.addEventListener('keydown', e => {
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const dir = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : -1;
        const count = CATALOG[galleryState.lang].length;
        galleryState.wordIndex = (galleryState.wordIndex + dir + count) % count;
        galleryState.userNavigated = true;
        renderWordList();
        renderRoom();
        updateGalleryHash();
        const active = $(`#word-tab-${galleryState.wordIndex}`, wordList);
        if (active) active.focus({ preventScroll: true });
      });
    });
    railCount.textContent = `${galleryState.lang === 'zh' ? 'ZH' : 'EN'} · ${words.length} WORDS / 25 VISIONS`;
  }

  function renderRoom() {
    const word = CATALOG[galleryState.lang][galleryState.wordIndex];
    roomStage.dataset.lang = galleryState.lang;
    roomStage.style.setProperty('--room-accent', word.accent);
    gallerySection.style.setProperty('--room-accent', word.accent);
    const withPoster = word.schemes.filter(s => s.image).length;
    const palette = word.colors.map((c, i) => `<span class="room-swatch" style="--sw:${esc(c)}" title="${esc(word.palette[i] || '')}"></span>`).join('');
    const plates = word.schemes.map((scheme, i) => {
      const big = i < 2;
      const sizes = big
        ? '(max-width: 760px) 92vw, (max-width: 1020px) 46vw, 36vw'
        : '(max-width: 760px) 92vw, (max-width: 1020px) 30vw, 24vw';
      const media = scheme.image
        ? `<img src="${esc(scheme.image.fallback)}" ${variantsAttr(scheme.image, sizes)} width="${scheme.image.width}" height="${scheme.image.height}" alt="${esc(word.word)} · ${esc(scheme.displayTitle)}" loading="lazy" decoding="async">`
        : pendingPlate(word, scheme);
      const stateLabel = scheme.image ? '已显影 · POSTER' : '未显影 · CONCEPT';
      return `<button class="plate${scheme.image ? '' : ' plate--pending'}" type="button" data-n="${scheme.n}" style="--ratio:${scheme.image ? scheme.image.ratio : (word.lang === 'zh' ? 1 : 0.75)}" aria-label="查看作品：${esc(word.word)} · ${esc(scheme.displayTitle)}，${esc(scheme.shortMetaphor)}">
        <figure class="plate-media">
          ${media}
          <span class="plate-no">${String(scheme.n).padStart(2, '0')} / 05</span>
        </figure>
        <div class="plate-caption">
          <div class="plate-meta"><span>PLATE ${String(scheme.n).padStart(2, '0')}</span><span class="plate-state">${stateLabel}</span></div>
          <h4 class="plate-name">${esc(scheme.displayTitle)}</h4>
          <p class="plate-metaphor">${esc(scheme.shortMetaphor)}</p>
        </div>
      </button>`;
    }).join('');
    roomStage.innerHTML = `<div class="room-head" id="roomPanel" role="tabpanel" aria-labelledby="word-tab-${galleryState.wordIndex}">
        <div class="room-head-top">
          <span class="room-label"><b>ROOM ${esc(word.index)}</b> &nbsp;/&nbsp; ${galleryState.lang === 'zh' ? '中文展厅' : 'ENGLISH ROOM'}</span>
          <div class="room-palette" aria-hidden="true">${palette}<span>${word.palette.slice(0, 3).join(' · ')}</span></div>
        </div>
        <div class="room-title-line">
          <h3 class="room-word">${esc(word.word)}</h3>
          <span class="${galleryState.lang === 'zh' ? 'room-word-latin' : 'room-word-zh'}">${esc(galleryState.lang === 'zh' ? word.latin : word.local)}</span>
        </div>
        <p class="room-essence">${esc(word.essence)}</p>
        <p class="room-statement">${esc(word.statement)}</p>
      </div>
      <div class="room-grid">${plates}</div>
      <div class="room-foot">
        <p>本厅 <strong>${withPoster}</strong> 张海报已显影，<strong>${word.schemes.length - withPoster}</strong> 个命题等待显影。${withPoster < word.schemes.length ? '虚线文字为概念牌，不代表已生成海报。' : '点击任意作品，阅读完整意象与生成提示词。'}</p>
        <span class="room-foot-mark">${withPoster}/${word.schemes.length} REALISED — ${galleryState.lang === 'zh' ? '点击作品详阅' : 'SELECT A PLATE'}</span>
      </div>`;
    $$('.plate', roomStage).forEach(btn => {
      btn.addEventListener('click', () => openLightbox(galleryState.lang, word.id, Number(btn.dataset.n)));
    });
    roomStage.classList.remove('is-entering');
    void roomStage.offsetWidth;
    roomStage.classList.add('is-entering');
  }

  function updateGalleryHash() {
    const word = CATALOG[galleryState.lang][galleryState.wordIndex];
    try { history.replaceState(null, '', `#gallery/${galleryState.lang}/${word.id}`); } catch (e) { /* ignore */ }
  }
  function gotoRoom(lang, wordId) {
    const words = CATALOG[lang] || [];
    const idx = words.findIndex(w => w.id === wordId);
    if (idx < 0) return;
    galleryState.lang = lang;
    galleryState.wordIndex = idx;
    galleryState.userNavigated = true;
    $$('.lang-btn').forEach(b => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    renderWordList();
    renderRoom();
    updateGalleryHash();
    const g = document.getElementById('gallery');
    if (g) g.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
  }
  function setGalleryFromHash() {
    const m = location.hash.match(/^#gallery\/(zh|en)\/([a-z]+)$/);
    if (!m) return false;
    const words = CATALOG[m[1]] || [];
    const index = words.findIndex(w => w.id === m[2]);
    if (index < 0) return false;
    galleryState.lang = m[1];
    galleryState.wordIndex = index;
    return true;
  }

  $$('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (lang === galleryState.lang) return;
      galleryState.lang = lang;
      galleryState.userNavigated = true;
      $$('.lang-btn').forEach(b => {
        const on = b.dataset.lang === lang;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      renderWordList();
      renderRoom();
      updateGalleryHash();
    });
  });
  setGalleryFromHash();
  const initialLang = galleryState.lang;
  $$('.lang-btn').forEach(b => {
    const on = b.dataset.lang === initialLang;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  renderWordList();
  renderRoom();

  /* ── Atelier : commissioned studies ───────────────────────────── */
  const PRESETS = [
    {
      id: 'freedom', word: '自由', latin: 'FREEDOM', fig: '01', caption: 'BOUNDARY, DISSOLVED', artSub: '3:4 · 宣纸 / 风 / 天青',
      essence: '自由不是飞向天空，而是框不再能定义你。',
      meta: {
        core: '边界失效——风从被打开的字形里穿过',
        form: '3:4 竖版 · 让字有地方消失',
        palette: '雾白 · 天青 · 冷灰',
        material: '宣纸 / 风 / 留白 / 极细墨线',
        gesture: '打开“自”的外框，让“由”的竖笔越出纸界',
      },
      prompt: "电影级字体主视觉，竖版 3:4。画面主体是巨大的简体中文「自由」二字，横排一行，占画面宽度约 80%，粗壮端正的现代黑体，笔画厚重、结构清晰，是绝对的第一视觉焦点，在小尺寸下依然清晰可读。字的材质与状态：「自」字的外框被一道水平裂口打开，墨迹沿着裂口被风带走，框不再闭合；「由」字的竖笔越出画面边界，向上生长成一道极细的天青线，消失在留白中；字的材质是雾白色的宣纸与天青墨，笔画清晰锐利。围绕字的多元素场景：风从字的开口穿过，带走细小的纸屑与墨粒，背景是深色与天青的雾气。光影：柔和的侧逆光，风的轨迹在光里可见；强烈的体积光与轮廓光，粒子在光束中浮动。画面层次：前景是飘散的纸屑，中景是字，远景是雾气。极致的明暗对比与色彩张力，超高清细节，构图居中、字占满画面，极具视觉冲击力，像一部年度大片的终极主视觉。画面只出现「自由」二字，结构准确、无错别字；无其他文字、字母、数字、标志、签名或水印。",
      image: 'assets/atelier/freedom/freedom',
    },
    {
      id: 'control', word: '控制', latin: 'CONTROL', fig: '02', caption: 'THE INVISIBLE THREAD', artSub: '3:4 · 金属网格 / 玻璃 / 细线',
      essence: '控制不是锁链，是你以为自己在选择。',
      meta: {
        core: '看不见的牵引——所有自由都在同一根线上',
        form: '3:4 竖版 · 精确、封闭、不可逃逸的秩序',
        palette: '墨黑 · 冷白 · 荧光青',
        material: '金属网格 / 玻璃 / 极细丝线',
        gesture: '等距网格切割笔画，每根笔画末端连向同一个消失点',
      },
      prompt: "电影级字体主视觉，竖版 3:4。画面主体是巨大的简体中文「控制」二字，横排一行，占画面宽度约 80%，粗壮端正的现代黑体，笔画厚重、结构清晰，是绝对的第一视觉焦点，在小尺寸下依然清晰可读。字的材质与状态：字被等距的细金属网格精确切割成规整模块，每个笔画的末端都连着一根极细的荧光青线，所有线向上汇入同一个看不见的中心；网格间隙里是深黑而光滑的玻璃反光。围绕字的多元素场景：悬浮的金属碎屑与细线在周围漂浮，背景是冷峻的深黑与磁场光晕。光影：冷白的硬光与荧光青的体积光；强烈的体积光与轮廓光，粒子在光束中浮动。画面层次：前景是悬浮碎屑，中景是字与细线，远景是光晕。极致的明暗对比与色彩张力，超高清细节，构图居中、字占满画面，极具视觉冲击力，像一部年度大片的终极主视觉。画面只出现「控制」二字，结构准确、无错别字；无其他文字、字母、数字、标志、签名或水印。",
      image: 'assets/atelier/control/control',
    },
    {
      id: 'time', word: '时间', latin: 'TIME', fig: '03', caption: 'A LENGTH YOU CANNOT HOLD', artSub: '3:4 · 旧金 / 深褐 / 日影',
      essence: '时间不是钟表，是你握不住的长度。',
      meta: {
        core: '流逝的刻度——一切都是同一束光的回声',
        form: '3:4 竖版 · 让目光沿着时间走',
        palette: '旧金 · 深褐 · 象牙白',
        material: '氧化铜 / 斜阳 / 金尘',
        gesture: '“时”的竖钩被拉长成日晷指针，末端化作飘散的金尘',
      },
      prompt: "电影级字体主视觉，竖版 3:4。画面主体是巨大的简体中文「时间」二字，横排一行，占画面宽度约 80%，粗壮端正的现代黑体，笔画厚重、结构清晰，是绝对的第一视觉焦点，在小尺寸下依然清晰可读。字的材质与状态：字以深褐色古铜衬线写成，端庄厚重；「时」的竖钩被极度拉长为日晷的指针，斜斜投下一道金色的长影，指针末端碎成飘散的金色微尘。围绕字的多元素场景：飘散的金尘与铜绿碎屑在周围浮动，背景是由暗夜渐变到斜阳的天空。光影：一束斜射的暖光穿过字身，金尘在光中闪烁；强烈的体积光与轮廓光，粒子在光束中浮动。画面层次：前景是金尘，中景是字与指针，远景是天空。极致的明暗对比与色彩张力，超高清细节，构图居中、字占满画面，极具视觉冲击力，像一部年度大片的终极主视觉。画面只出现「时间」二字，结构准确、无错别字；无其他文字、字母、数字、标志、签名或水印。",
      image: 'assets/atelier/time/time',
    },
    {
      id: 'silence', word: '沉默', latin: 'SILENCE', fig: '04', caption: 'THE WEIGHT OF WHAT IS UNSAID', artSub: '3:4 · 石 / 雾 / 厚纸',
      essence: '沉默不是没有声音，是所有的声音都停在字里。',
      meta: {
        core: '说不出口的重量——所有声音被压回笔画',
        form: '3:4 竖版 · 让沉默向下沉淀',
        palette: '墨黑 · 骨白 · 冷灰',
        material: '厚纸 / 石灰岩 / 雾 / 印刷颗粒',
        gesture: '字形被压成极扁的横带，大量负形成为唯一的回声',
      },
      prompt: "电影级字体主视觉，竖版 3:4。画面主体是巨大的简体中文「沉默」二字，横排一行，占画面宽度约 80%，粗壮端正的现代黑体，笔画厚重、结构清晰，是绝对的第一视觉焦点，在小尺寸下依然清晰可读。字的材质与状态：字形被无形重量压成极扁的横向比例，笔画粗重、相互贴近，像把话咽回去；「沉」与「默」之间被压出一条极细的黑色缝隙；字的下方是层层加深的黑色阴影。围绕字的多元素场景：下沉的墨粒与雾气在字的下方缓缓沉降，背景是深墨黑与冷灰。光影：顶光垂直打下，字的下方沉入黑暗；强烈的体积光与轮廓光，粒子在光束中浮动。画面层次：前景是下沉的墨粒，中景是字，远景是深黑。极致的明暗对比与色彩张力，超高清细节，构图居中、字占满画面，极具视觉冲击力，像一部年度大片的终极主视觉。画面只出现「沉默」二字，结构准确、无错别字；无其他文字、字母、数字、标志、签名或水印。",
      image: 'assets/atelier/silence/silence',
    },
    {
      id: 'dream', word: '梦', latin: 'DREAM', fig: '05', caption: 'WHERE BOUNDARIES DISSOLVE', artSub: '3:4 · 墨 / 雾 / 叠影',
      essence: '梦不解释，它只让形状变得不确定。',
      meta: {
        core: '边界的溶解——字的轮廓在醒来的边缘失焦',
        form: '3:4 竖版 · 像一场向下坠落的睡眠',
        palette: '靛青 · 藕紫 · 月白',
        material: '湿墨 / 雾 / 胶片叠影 / 微光',
        gesture: '笔画向下融成流动的墨，字的边缘失焦成倒影',
      },
      prompt: "电影级字体主视觉，竖版 3:4。画面主体是巨大的简体中文「梦」二字，横排一行，占画面宽度约 80%，粗壮端正的现代黑体，笔画厚重、结构清晰，是绝对的第一视觉焦点，在小尺寸下依然清晰可读。字的材质与状态：字以月白色写成，字形微微倾斜；字的边缘失焦，向下方拖出两层由藕紫到靛青的柔软倒影，笔画像被水慢慢化开的湿墨。围绕字的多元素场景：漂浮的微光与雾气在周围弥漫，背景是午夜蓝与深紫的渐变。光影：一缕极淡的月光从上方斜照下来，雾气中有体积光；强烈的体积光与轮廓光，粒子在光束中浮动。画面层次：前景是微光，中景是字与倒影，远景是深紫。极致的明暗对比与色彩张力，超高清细节，构图居中、字占满画面，极具视觉冲击力，像一部年度大片的终极主视觉。画面只出现「梦」二字，结构准确、无错别字；无其他文字、字母、数字、标志、签名或水印。",
      image: 'assets/atelier/dream/dream',
    },
    {
      id: 'elsewhere', word: '远方', latin: 'ELSEWHERE', fig: '06', caption: 'A COORDINATE NEVER REACHED', artSub: '3:4 · 沙 / 地平线 / 逆光',
      essence: '远方不是一个地方，是眼睛的延长线。',
      meta: {
        core: '不可抵达的坐标——目光的尽头仍是更远',
        form: '3:4 竖版 · 让距离成为画面的主角',
        palette: '沙金 · 暮蓝 · 暖白 · 余烬橙',
        material: '沙 / 地平线 / 逆光 / 薄膜颗粒',
        gesture: '“远”的长捺化入地平线，笔画在逆光里越来越淡',
      },
      prompt: "电影级字体主视觉，竖版 3:4。画面主体是巨大的简体中文「远方」二字，横排一行，占画面宽度约 80%，粗壮端正的现代黑体，笔画厚重、结构清晰，是绝对的第一视觉焦点，在小尺寸下依然清晰可读。字的材质与状态：字形极为疏朗、字距开阔，以暖白色立于黄昏天光里；背景只有一条极低的地平线，上方是由暮蓝渐变到余烬橙的天空，下方是沙金色的荒原；「远」的长捺被拉得极长，渐渐变细、变淡，最终与地平线融为一体。围绕字的多元素场景：沙尘在逆光中缓缓悬浮，远处有极淡的山影。光影：逆光从字的背后穿过，笔画边缘有金色亮线；强烈的体积光与轮廓光，粒子在光束中浮动。画面层次：前景是沙尘，中景是字与地平线，远景是天空。极致的明暗对比与色彩张力，超高清细节，构图居中、字占满画面，极具视觉冲击力，像一部年度大片的终极主视觉。画面只出现「远方」二字，结构准确、无错别字；无其他文字、字母、数字、标志、签名或水印。",
      image: 'assets/atelier/elsewhere/elsewhere',
    },
  ].map(p => ({
    ...p,
    img: {
      ratio: 0.75, width: 900, height: 1200,
      variants: [{ w: 480, path: `${p.image}-480.webp` }, { w: 900, path: `${p.image}-900.webp` }],
      fallback: `${p.image}-900.webp`,
    },
  }));
  const workbench = $('#workbench');
  const wordChips = $('#wordChips');
  const wordForm = $('#wordForm');
  const wordInput = $('#wordInput');
  const dossierEl = $('#atelierDossier');
  const artStage = $('#artStage');
  const atelierState = { kind: 'preset', index: 0, customWord: '' };

  function customPromptFor(word) {
    return `请以“${word}”为题，创作一张字体美学概念海报。先潜入词义深处，感受它的情绪、核心作用力与精神气质；让隐喻决定画幅、色彩、材质与风格；让字形本身成为隐喻——笔画可以被拉伸、断裂、打开或消散，但“${word}”必须拼写准确、占据画面 50% 以上，成为第一眼的绝对主角。画面只出现“${word}”，无其他文字、无水印。`;
  }

  function renderChips() {
    wordChips.innerHTML = PRESETS.map((p, i) => `<button class="word-chip" type="button" data-index="${i}" aria-pressed="false">${esc(p.word)}</button>`).join('');
    $$('.word-chip', wordChips).forEach(btn => btn.addEventListener('click', () => selectPreset(Number(btn.dataset.index), true)));
  }
  function syncChips() {
    $$('.word-chip', wordChips).forEach((btn, i) => {
      const on = atelierState.kind === 'preset' && i === atelierState.index;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function copyButton(label = '复制指令') {
    return `<button class="copy-btn" type="button" data-copy-atelier>${label}</button>`;
  }
  function bindCopy(root, getText, label = '复制指令') {
    const btn = $('[data-copy-atelier]', root);
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const ok = await copyText(getText());
      if (ok) {
        flashLabel(btn, '已复制 ✓');
        showToast('造像指令已复制');
      } else { showToast('复制失败，请手动选择文本'); }
    });
  }
  function selectPreset(index, userAction = false) {
    const p = PRESETS[index];
    if (!p) return;
    atelierState.kind = 'preset';
    atelierState.index = index;
    workbench.dataset.art = p.id;
    workbench.classList.remove('is-custom');
    artStage.classList.add('is-image');
    artStage.innerHTML = `<img class="art-img" src="${p.img.fallback}" srcset="${p.img.variants.map(v => `${v.path} ${v.w}w`).join(', ')}" sizes="(max-width: 1020px) 92vw, 30vw" width="${p.img.width}" height="${p.img.height}" alt="${esc(p.word)} · ${esc(p.caption)}" decoding="async">
      <span class="art-caption">FIG. ${p.fig} — ${esc(p.caption)}</span>
      <span class="art-sublabel">${esc(p.artSub)}</span>
      <span class="art-stamp">造像<br>已显影</span>`;
    syncChips();
    dossierEl.innerHTML = `
      <div class="dossier-top"><span><b>策展示例 ${p.fig} / 06</b></span><span>${esc(p.latin)} · WORD → FORM</span></div>
      <div class="dossier-name"><h3>${esc(p.word)}</h3><i lang="en">${esc(p.latin)}</i></div>
      <p class="dossier-essence">${esc(p.essence)}</p>
      <dl class="dossier-meta">
        <div class="dossier-row"><dt>核心隐喻</dt><dd>${esc(p.meta.core)}</dd></div>
        <div class="dossier-row"><dt>画幅</dt><dd>${esc(p.meta.form)}</dd></div>
        <div class="dossier-row"><dt>色彩</dt><dd>${esc(p.meta.palette)}</dd></div>
        <div class="dossier-row"><dt>材质</dt><dd>${esc(p.meta.material)}</dd></div>
        <div class="dossier-row"><dt>字形动作</dt><dd>${esc(p.meta.gesture)}</dd></div>
      </dl>
      <div class="dossier-prompt">
        <div class="dossier-prompt-head"><span>造像指令 · PROMPT</span>${copyButton()}</div>
        <p class="dossier-prompt-body">${esc(p.prompt)}</p>
      </div>
      <p class="dossier-foot">这是依据本 Skill 方法撰写的策展示例，可在下方复制为完整提示词。</p>`;
    bindCopy(dossierEl, () => p.prompt);
    if (userAction) wordInput.value = '';
  }
  function selectCustom(rawWord) {
    const word = rawWord.trim().slice(0, 6);
    if (!word) { wordInput.focus(); return; }
    const presetIndex = PRESETS.findIndex(p => p.word === word);
    if (presetIndex >= 0) { selectPreset(presetIndex, true); return; }
    atelierState.kind = 'custom';
    atelierState.customWord = word;
    workbench.dataset.art = 'custom';
    workbench.classList.add('is-custom');
    artStage.classList.remove('is-image');
    artStage.innerHTML = '';
    syncChips();
    const prompt = customPromptFor(word);
    dossierEl.innerHTML = `
      <div class="dossier-top"><span><b>造像委托</b></span><span>YOUR WORD · TO BE SEEN</span></div>
      <div class="dossier-name"><h3>${esc(word)}</h3><i lang="en">Untitled Study</i></div>
      <p class="dossier-essence">这个词的命题，还没有被命名。它等待一次真正的潜入。</p>
      <dl class="dossier-meta">
        <div class="dossier-row"><dt>此时可知</dt><dd>只有这个词本身。它的温度、重量与方向，需要被重新感受。</dd></div>
        <div class="dossier-row"><dt>下一步</dt><dd>把下面的造像委托交给你的 Agent，让它替这个词选择画幅、色彩、材质与笔画命运。</dd></div>
        <div class="dossier-row"><dt>判据</dt><dd>字形是否成为隐喻？文字是否第一眼被读到？去掉任意一笔，意义是否就会受损？</dd></div>
      </dl>
      <div class="dossier-prompt">
        <div class="dossier-prompt-head"><span>造像委托 · PROMPT</span>${copyButton('复制委托')}</div>
        <p class="dossier-prompt-body">${esc(prompt)}</p>
      </div>
      <p class="dossier-foot">六个预设词展示了完整的策展命题；任意词将得到一份可以交给 Agent 的起点。</p>`;
    bindCopy(dossierEl, () => prompt, '复制委托');
    showToast(`已为“${word}”准备造像委托`);
  }
  renderChips();
  selectPreset(0);
  wordForm.addEventListener('submit', e => {
    e.preventDefault();
    selectCustom(wordInput.value);
  });

  /* ── Reveal on scroll ─────────────────────────────────────────── */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -7% 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-in'));
  }

  /* ── Header, scroll progress & nav spy ────────────────────────── */
  const progressBar = $('#progressBar');
  const sections = ['gallery', 'atelier', 'method', 'install'].map(id => document.getElementById(id));
  const deskLinks = $$('.desk-nav a');
  let scrollTicking = false;
  function updateOnScroll() {
    const y = window.scrollY || window.pageYOffset;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${docH > 0 ? Math.min(100, (y / docH) * 100) : 0}%`;
    header.classList.toggle('is-scrolled', y > 12);
    let current = '';
    const marker = y + window.innerHeight * 0.32;
    sections.forEach(sec => { if (sec && sec.offsetTop <= marker) current = sec.id; });
    deskLinks.forEach(a => {
      const on = current && a.dataset.nav === current;
      a.classList.toggle('is-active', !!on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
    scrollTicking = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollTicking) { requestAnimationFrame(updateOnScroll); scrollTicking = true; }
  }, { passive: true });
  updateOnScroll();

  /* ── Lightbox ─────────────────────────────────────────────────── */
  const lightbox = $('#lightbox');
  const lbMedia = $('#lbMedia');
  const lbKicker = $('#lbKicker');
  const lbCount = $('#lbCount');
  const lbTitle = $('#lightboxTitle');
  const lbMetaphor = $('#lbMetaphor');
  const lbColor = $('#lbColor');
  const lbComposition = $('#lbComposition');
  const lbImagery = $('#lbImagery');
  const lbPromptBlock = $('#lbPromptBlock');
  const lbPrompt = $('#lbPrompt');
  const lbCopy = $('#lbCopy');
  const lbStatus = $('#lbStatus');
  const lbSource = $('#lbSource');
  const lbClose = $('#lbClose');
  const lbPrev = $('#lbPrev');
  const lbNext = $('#lbNext');
  const lbState = { open: false, lang: 'zh', wordId: '', index: 0, lastFocus: null, currentPrompt: '' };

  function renderLightbox() {
    const word = getWord(lbState.lang, lbState.wordId);
    if (!word) return;
    const scheme = word.schemes[lbState.index];
    if (!scheme) return;
    lbKicker.textContent = `${word.word} · ${word.lang === 'en' ? 'ENGLISH' : '中文'}`;
    lbCount.textContent = `PLATE ${String(scheme.n).padStart(2, '0')} / ${String(word.schemes.length).padStart(2, '0')}`;
    lbTitle.textContent = scheme.displayTitle;
    lbTitle.title = scheme.title;
    lbMetaphor.textContent = scheme.metaphor;
    lbColor.textContent = scheme.color;
    lbComposition.textContent = scheme.composition;
    lbImagery.textContent = scheme.imagery;
    lbSource.href = sourceUrl(word);
    lbMedia.innerHTML = '';
    lbMedia.style.removeProperty('--lb-ratio');
    if (scheme.image) {
      const img = document.createElement('img');
      img.alt = `${word.word} · ${scheme.displayTitle}`;
      applyImage(img, scheme.image, '(max-width: 760px) 90vw, 45vw');
      img.decoding = 'async';
      img.addEventListener('error', () => {
        if (img.dataset.fallback) return;
        img.dataset.fallback = '1';
        img.removeAttribute('srcset');
        img.src = 'https://raw.githubusercontent.com/Greatbeing/font-aesthetics/master/' + encodeURI(scheme.image.source);
      });
      lbMedia.appendChild(img);
    } else {
      lbMedia.style.setProperty('--lb-ratio', word.lang === 'zh' ? '1' : '0.75');
      lbMedia.innerHTML = pendingPlate(word, scheme);
    }
    if (scheme.prompt) {
      lbPromptBlock.hidden = false;
      lbPromptBlock.classList.remove('is-empty');
      lbState.currentPrompt = scheme.prompt;
      lbPrompt.textContent = scheme.prompt;
      lbCopy.disabled = false;
      lbCopy.textContent = '复制提示词';
    } else {
      lbPromptBlock.hidden = true;
      lbPromptBlock.classList.add('is-empty');
      lbState.currentPrompt = '';
      lbPrompt.textContent = '';
    }
    lbStatus.textContent = scheme.image
      ? (scheme.prompt ? '海报已入库 · 提示词已就绪' : '海报已入库 · 原文未附独立提示词')
      : (scheme.prompt ? '概念方案 · 海报待显影 · 提示词已就绪' : '概念方案 · 海报与提示词待补全');
    lbInfoScrollReset();
  }
  let lbInfoEl;
  function lbInfoScrollReset() {
    lbInfoEl = lbInfoEl || $('#lbInfo');
    if (lbInfoEl) lbInfoEl.scrollTop = 0;
  }
  function getFocusable() {
    return $$('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])', lightbox).filter(el => {
      if (el.hidden || el.closest('[hidden]')) return false;
      const style = getComputedStyle(el);
      return style.display !== 'none' && style.visibility !== 'hidden';
    });
  }
  function openLightbox(lang, wordId, n) {
    if (menuOpenState) closeMenu(false);
    const word = getWord(lang, wordId);
    if (!word) return;
    lbState.open = true;
    lbState.lang = lang;
    lbState.wordId = wordId;
    const idx = word.schemes.findIndex(s => s.n === n);
    lbState.index = idx >= 0 ? idx : 0;
    lbState.lastFocus = document.activeElement;
    lightbox.hidden = false;
    header.inert = true;
    main.inert = true;
    body.classList.add('is-locked');
    renderLightbox();
    requestAnimationFrame(() => lbClose.focus({ preventScroll: true }));
  }
  function closeLightbox() {
    if (!lbState.open) return;
    lbState.open = false;
    lightbox.hidden = true;
    header.inert = false;
    main.inert = false;
    body.classList.remove('is-locked');
    const prev = lbState.lastFocus;
    if (prev && typeof prev.focus === 'function') prev.focus({ preventScroll: true });
  }
  function stepLightbox(dir) {
    const word = getWord(lbState.lang, lbState.wordId);
    if (!word) return;
    const count = word.schemes.length;
    lbState.index = (lbState.index + dir + count) % count;
    renderLightbox();
  }
  lbClose.addEventListener('click', closeLightbox);
  $$('[data-close]', lightbox).forEach(el => el.addEventListener('click', closeLightbox));
  lbPrev.addEventListener('click', () => stepLightbox(-1));
  lbNext.addEventListener('click', () => stepLightbox(1));
  lbCopy.addEventListener('click', async () => {
    if (!lbState.currentPrompt) return;
    const ok = await copyText(lbState.currentPrompt);
    if (ok) { flashLabel(lbCopy, '已复制 ✓'); showToast('生成提示词已复制'); }
    else showToast('复制失败，请选中文本手动复制');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (lbState.open) { closeLightbox(); return; }
      if (menuOpenState) { closeMenu(); return; }
    }
    if (!lbState.open) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); }
    else if (e.key === 'Tab') {
      const items = getFocusable();
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || !lightbox.contains(document.activeElement))) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    }
  });

  /* ── Copy buttons outside the lightbox ───────────────────────── */
  $$('.copy-btn[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const ok = await copyText(btn.dataset.copy || '');
      if (ok) { flashLabel(btn, '已复制 ✓'); showToast('命令已复制'); }
      else showToast('复制失败，请手动选择命令');
    });
  });

  /* ── Hash navigation (back/forward) ───────────────────────────── */
  window.addEventListener('hashchange', () => {
    if (setGalleryFromHash()) {
      $$('.lang-btn').forEach(b => {
        const on = b.dataset.lang === galleryState.lang;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      renderWordList();
      renderRoom();
    }
  });

  /* ── Entrance ─────────────────────────────────────────────────── */
  requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('is-loaded')));
  // If the browser restores a scrolled position or the observer misses the first paint.
  setTimeout(() => $$('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.96) el.classList.add('is-in');
  }), 350);
})();

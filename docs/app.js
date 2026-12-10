/* Font Aesthetics — 画廊数据、筛选、灯箱、主题与滚动效果 */

const RAW = 'https://raw.githubusercontent.com/Greatbeing/font-aesthetics/master/examples/';

// 中文：5 词 × 5 方案，配图文件名逐一核对自 examples/*.md
const ZH = [
  { word: '爱情', schemes: [
    { name: '双旋共舞', metaphor: '相遇 · 纠缠', img: '84f104ec95c64cbf9ba9442556422247.png' },
    { name: '水彩泪痕', metaphor: '脆弱 · 真实', img: '2a92d61080fe4e7886e87055567ccbcf.png' },
    { name: '咫尺呼吸', metaphor: '亲密 · 距离', img: '7535562ddfba4e2983ddae6bbe43caea.png' },
    { name: '双星轨道', metaphor: '永恒 · 引力', img: '73389eb4b6d2461c9307eb14b08940f2.png' },
    { name: '双墨交融', metaphor: '融合 · 化一', img: 'd3c3946a43b64d6d9975455a5f631dc2.png' },
  ]},
  { word: '幸福', schemes: [
    { name: '剪影童趣', metaphor: '纯真 · 回望', img: 'ac90f420e97d496ab184af79889c1038.png' },
    { name: '人间烟火', metaphor: '日常 · 丰盛', img: 'f587d107f4964d6bb7806be34b9d6fe7.png' },
    { name: '暖光镂空', metaphor: '通透 · 温暖', img: '8cb36155c26b4552babcd44767e83741.png' },
    { name: '剪纸囍字', metaphor: '民俗 · 喜庆', img: '3e4b23e9b0a141baa67f4475a9fe8dfd.png' },
    { name: '霓虹家宴', metaphor: '现代 · 团聚', img: '9a1788da841947f299942e26a4584567.png' },
  ]},
  { word: '欲望', schemes: [
    { name: '丝绒金液', metaphor: '贪婪 · 流动', img: 'b1c9ed7128e9447eb7b1d9198f2b46c4.png' },
    { name: '万手攀援', metaphor: '执念 · 群体', img: '2c0a8d0ee0ff421088136166e6186ef0.png' },
    { name: '毒花荆棘', metaphor: '诱惑 · 危险', img: 'c3e3e81520c645a59a555b682f0e0924.png' },
    { name: '屏幕之城', metaphor: '消费 · 幻象', img: 'd193f69f6cbf4ef895ce8da93101c0fd.png' },
    { name: '巴洛克幻梦', metaphor: '过度 · 奢华', img: '2e05a0380fe04fa493f4466c7857c68e.png' },
  ]},
  { word: '奋斗', schemes: [
    { name: '攀登者', metaphor: '目标 · 攀登', img: 'd53daf4588b5485b80f4aa54025fa4d9.png' },
    { name: '血印攀岩', metaphor: '代价 · 坚持', img: '74aaab6d3ab8442188674e34dd401e9f.png' },
    { name: '熔炉锻造', metaphor: '淬炼 · 成形', img: 'dd1f86e370294f32bb0de40b9219d331.png' },
    { name: '破石而出', metaphor: '突破 · 束缚', img: '13a17b8688e94ee58d764f18df795e45.png' },
    { name: '千里长跑', metaphor: '漫长 · 坚持', img: '55500f54730445f2996d9968ba322315.png' },
  ]},
  { word: '孤独', schemes: [
    { name: '消散的回声', metaphor: '回应 · 缺席', img: null },
    { name: '尺度的失衡', metaphor: '个体 · 虚空', img: null },
    { name: '断裂的纪念碑', metaphor: '记忆 · 断裂', img: null },
    { name: '未抵达的微粒', metaphor: '声音 · 未达', img: null },
    { name: '秩序中的失位', metaphor: '位置 · 错位', img: null },
  ]},
];

// 英文：5 词 × 5 方案；仅已有海报者给出 img，其余为提示词待生成
const EN = [
  { word: 'LOVE', schemes: [
    { name: 'The O Is a Living Heart', metaphor: '心即 O', img: 'LOVE-heart.png' },
    { name: 'Kintsugi', metaphor: '破碎后以金相接', img: 'LOVE-kintsugi.png' },
    { name: 'The Word Burns', metaphor: '燃而不尽', img: null },
    { name: 'The Word Is a Lighthouse', metaphor: '黑暗中的光', img: 'LOVE-lighthouse.png' },
    { name: 'The O Is an Eclipse', metaphor: '罕见而完整的天象', img: null },
  ]},
  { word: 'HAPPINESS', schemes: [
    { name: 'Steps Toward the Sun', metaphor: '向光而行', img: 'HAPPINESS.png' },
    { name: 'The Ascenders Reach Up', metaphor: '上升的笔画', img: null },
    { name: 'Light Weight, Barely There', metaphor: '轻盈', img: null },
    { name: 'The Double P, Two Heartbeats', metaphor: '双 P 心跳', img: null },
    { name: 'Sunshine in the Counters', metaphor: '字怀中的阳光', img: null },
  ]},
  { word: 'DESIRE', schemes: [
    { name: 'Letters Stretched Like Flame', metaphor: '如火焰拉伸', img: 'DESIRE.png' },
    { name: 'The Pull Toward the Center', metaphor: '向心牵引', img: null },
    { name: 'The Hollow Counters', metaphor: '空洞的字怀', img: null },
    { name: 'Tight Tracking, No Air', metaphor: '没有呼吸的紧排', img: null },
    { name: 'The S as a River', metaphor: 'S 如河流', img: null },
  ]},
  { word: 'STRUGGLE', schemes: [
    { name: 'Fractured Letters Under Pressure', metaphor: '压力下的碎裂', img: 'STRUGGLE.png' },
    { name: 'The Sinking Descender', metaphor: '下沉的降部', img: null },
    { name: 'The T as a Pillar About to Fall', metaphor: '欲倾的柱', img: null },
    { name: 'Two Weights Arguing', metaphor: '两种重量的争执', img: null },
    { name: 'The Baseline Shattered', metaphor: '破碎的基线', img: null },
  ]},
  { word: 'LONELINESS', schemes: [
    { name: 'A Small Word in a Vast Empty Field', metaphor: '广袤空场中的小字', img: 'LONELINESS.png' },
    { name: 'The Dot of the I, Lost', metaphor: '迷失的点', img: null },
    { name: 'The Long Word as a Horizon', metaphor: '词即地平线', img: null },
    { name: 'The Counters Closing Down', metaphor: '闭合的字怀', img: null },
    { name: 'One Letter Left Behind', metaphor: '被留下的字母', img: null },
  ]},
];

function imgURL(lang, file) {
  const base = lang === 'zh' ? 'images/zh/' : 'english/images/';
  return RAW + base + file;
}
function localURL(lang, file) {
  const base = lang === 'zh' ? 'examples/images/zh/' : 'examples/english/images/';
  return '../' + base + file;
}

const gallery = document.getElementById('gallery');
const filtersZh = document.getElementById('filtersZh');
const filtersEn = document.getElementById('filtersEn');
const galleryNote = document.getElementById('galleryNote');
let activeFilter = 'all';

function makeFilter(word, lang) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'filter';
  btn.textContent = word === 'all' ? '全部' : word;
  btn.setAttribute('aria-pressed', word === 'all' ? 'true' : 'false');
  btn.addEventListener('click', () => {
    activeFilter = word === activeFilter ? 'all' : word;
    document.querySelectorAll('.filter').forEach(b => {
      const on = b.textContent === (activeFilter === 'all' ? '全部' : activeFilter);
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    render();
  });
  return btn;
}

function render() {
  gallery.innerHTML = '';
  const groups = [
    ...ZH.map(g => ({ ...g, lang: 'zh' })),
    ...EN.map(g => ({ ...g, lang: 'en' })),
  ].filter(g => activeFilter === 'all' || g.word === activeFilter);

  groups.forEach(group => {
    group.schemes.forEach((scheme, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'card' + (scheme.img ? '' : ' card--noimg');
      card.style.animationDelay = Math.min(idx * 60, 420) + 'ms';
      card.setAttribute('aria-label', `${group.word} · ${scheme.name}，${scheme.metaphor}`);

      const figure = document.createElement('div');
      figure.className = 'card-figure';
      if (scheme.img) {
        const img = document.createElement('img');
        img.src = imgURL(group.lang, scheme.img);
        img.alt = `${group.word} · ${scheme.name}`;
        img.loading = 'lazy';
        img.onerror = function () {
          if (!this.dataset.fallback) {
            this.dataset.fallback = '1';
            this.src = localURL(group.lang, scheme.img);
          }
        };
        figure.appendChild(img);

        const overlay = document.createElement('div');
        overlay.className = 'card-overlay';
        const s = document.createElement('span');
        s.textContent = scheme.metaphor;
        const t = document.createElement('strong');
        t.textContent = scheme.name;
        overlay.append(s, t);
        figure.appendChild(overlay);
      } else {
        const glyph = document.createElement('span');
        glyph.className = 'card-glyph';
        glyph.textContent = group.lang === 'zh' ? group.word.slice(0, 1) : group.word.slice(0, 1);
        figure.appendChild(glyph);
        const wait = document.createElement('span');
        wait.className = 'card-wait';
        wait.textContent = 'PROMPT READY · POSTER PENDING';
        figure.appendChild(wait);
      }

      const meta = document.createElement('div');
      meta.className = 'card-meta';
      const name = document.createElement('strong');
      name.textContent = scheme.name;
      const tag = document.createElement('span');
      tag.textContent = group.word + ' / ' + String(idx + 1).padStart(2, '0');
      meta.append(name, tag);

      card.append(figure, meta);
      card.addEventListener('click', () => openLightbox(group, scheme));
      gallery.appendChild(card);
    });
  });

  const withPoster = groups.reduce((n, g) => n + g.schemes.filter(s => s.img).length, 0);
  galleryNote.textContent = `当前显示 ${groups.length} 个词 · ${groups.reduce((n, g) => n + g.schemes.length, 0)} 个方案，其中 ${withPoster} 张海报已入库；标注 PROMPT READY 的方案已备好生成提示词，海报尚未生成。`;
}

// ── Lightbox ────────────────────────────────────────────
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lightboxImg');
const lbWord = document.getElementById('lightboxWord');
const lbTitle = document.getElementById('lightboxTitle');
const lbDesc = document.getElementById('lightboxDesc');
const lbSrc = document.getElementById('lightboxSrc');
let lastFocused = null;

function openLightbox(group, scheme) {
  lastFocused = document.activeElement;
  lbWord.textContent = group.word + (group.lang === 'en' ? ' · EN' : ' · 中文');
  lbTitle.textContent = scheme.name;
  lbDesc.textContent = '核心隐喻：' + scheme.metaphor + '。文字不是画面的装饰，而是隐喻本身——笔画的形状、材质的选择、画幅与色彩，都由这个词决定。';
  if (scheme.img) {
    lbImg.src = imgURL(group.lang, scheme.img);
    lbImg.alt = `${group.word} · ${scheme.name}`;
    lbImg.onerror = function () {
      if (!this.dataset.fallback) { this.dataset.fallback = '1'; this.src = localURL(group.lang, scheme.img); }
    };
    lbImg.hidden = false;
    lbSrc.textContent = 'SOURCE / examples/' + (group.lang === 'zh' ? 'images/zh/' : 'english/images/') + scheme.img;
  } else {
    lbImg.hidden = true;
    lbSrc.textContent = '此方案的生成提示词见仓库 examples/ 对应文档，海报尚未生成。';
  }
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('lightboxClose').focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
  if (lastFocused) lastFocused.focus();
}

document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lightbox.hidden) closeLightbox(); });

// ── 主题切换 ────────────────────────────────────────────
const themeToggle = document.getElementById('themeToggle');
try {
  const saved = localStorage.getItem('fa-theme');
  if (saved) document.documentElement.dataset.theme = saved;
} catch (e) { /* file:// 下可能禁用存储 */ }
function syncTheme() {
  const light = document.documentElement.dataset.theme === 'light';
  themeToggle.setAttribute('aria-pressed', light ? 'true' : 'false');
  themeToggle.title = light ? '切换到墨色' : '切换到纸色';
}
themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'ink' : 'light';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('fa-theme', next); } catch (e) { /* ignore */ }
  syncTheme();
});
syncTheme();

// ── 滚动：进度条、Hero 字距、步骤显现 ────────────────────
const progressBar = document.getElementById('progressBar');
const heroLines = document.querySelectorAll('.hero-line');
const steps = document.querySelectorAll('.step');
let ticking = false;

function onScroll() {
  const y = window.scrollY || window.pageYOffset;
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (docH > 0 ? (y / docH) * 100 : 0) + '%';

  heroLines.forEach(line => {
    const depth = Number(line.dataset.depth || 1);
    const shift = Math.min(y * 0.06 * depth, 80);
    const spacing = Math.max(0, 0.04 - y * 0.00004 * depth);
    line.style.transform = `translateY(${shift}px)`;
    line.style.letterSpacing = `${-spacing}em`;
    line.style.opacity = String(Math.max(0.15, 1 - y / (window.innerHeight * 0.9)));
  });

  steps.forEach(step => {
    if (step.getBoundingClientRect().top < window.innerHeight * 0.88) step.classList.add('is-visible');
  });
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });

// ── 初始化 ──────────────────────────────────────────────
filtersZh.appendChild(makeFilter('all'));
['爱情', '幸福', '欲望', '奋斗', '孤独'].forEach(w => filtersZh.appendChild(makeFilter(w)));
filtersEn.appendChild(makeFilter('all'));
['LOVE', 'HAPPINESS', 'DESIRE', 'STRUGGLE', 'LONELINESS'].forEach(w => filtersEn.appendChild(makeFilter(w)));
// 两组各有一个「全部」，默认激活中文组的
document.querySelectorAll('.filter')[0].classList.add('is-active');
document.querySelectorAll('.filter')[0].setAttribute('aria-pressed', 'true');
render();
onScroll();

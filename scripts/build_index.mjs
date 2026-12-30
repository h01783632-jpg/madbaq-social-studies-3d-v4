import fs from 'node:fs';

const SRC = '/home/antigravity/upload/f2e6f579-b768-4594-9c9e-af564ae447de/index_(3)_(1).html';
const OUT = '/home/antigravity/madbaq-v4/index.html';

let html = fs.readFileSync(SRC, 'utf8');

// 1. Update <head> title + add PWA / OG / Twitter meta tags
const headMeta = `<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>مدرسة الشهيد أحمد محمد المدبق للتعليم الأساسي | المراجعة العامة للدراسات الاجتماعية 3D</title>
<meta name="description" content="المنصة التفاعلية العالمية ثلاثية الأبعاد — مدرسة الشهيد أحمد محمد المدبق للتعليم الأساسي (إدارة شربين التعليمية — محافظة الدقهلية) • المراجعة العامة لمنهج الدراسات الاجتماعية • الصف الأول الإعدادي • الترم الأول 2026/2027 • 113 بندًا" />
<meta name="theme-color" content="#04091a" />
<meta property="og:type" content="website" />
<meta property="og:title" content="مدرسة الشهيد أحمد محمد المدبق للتعليم الأساسي — المراجعة العامة للدراسات الاجتماعية 3D" />
<meta property="og:description" content="إدارة شربين التعليمية — محافظة الدقهلية • الصف الأول الإعدادي • الترم الأول 2026/2027 • 113 بندًا" />
<meta property="og:image" content="/assets/og-share.jpg" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="مدرسة الشهيد أحمد محمد المدبق للتعليم الأساسي — الدراسات الاجتماعية 3D" />
<meta name="twitter:image" content="/assets/og-share.jpg" />
<link rel="manifest" href="/manifest.json" />
<link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/icon-192.png" />
<link rel="apple-touch-icon" href="/assets/icons/icon-192.png" />`;

html = html.replace(
  /<meta charset="UTF-8" \/>\s*<meta name="viewport"[^>]*>\s*<title>[^<]*<\/title>/s,
  headMeta
);

// 2. Embed base64 ASSETS so index.html works 100% standalone (even on file:// or subpaths)
const b64 = (rel) => 'data:image/webp;base64,' + fs.readFileSync('/home/antigravity/madbaq-v4/assets/' + rel).toString('base64');
const externalAssets = `const ASSETS = {
  boy_idle: "${b64('boy_idle.webp')}",
  boy_win: "${b64('boy_win.webp')}",
  girl_idle: "${b64('girl_idle.webp')}",
  girl_win: "${b64('girl_win.webp')}",
  falcon: "${b64('falcon.webp')}",
  world_map: "${b64('world_map.webp')}",
  school_emblem: "${b64('school-emblem.webp')}",
  school_logo_official: "${b64('school-logo-official.webp')}"
};`;

html = html.replace(/const ASSETS = \{.*?\};/s, externalAssets);

// 3. Remove "التحدي الأكبر" from GAME_DATA.meta and certificate
html = html.replace(
  '"gameTitle": "التحدي الأكبر – المراجعة العامة على الفصل الدراسي الأول"',
  '"gameTitle": "مدرسة الشهيد أحمد محمد المدبق للتعليم الأساسي — المراجعة العامة على الفصل الدراسي الأول"'
);
html = html.replace(
  '"altTitle": "التحدي الأكبر – مغامرة الدراسات الاجتماعية"',
  '"altTitle": "مدرسة الشهيد أحمد محمد المدبق للتعليم الأساسي — الدراسات الاجتماعية"'
);
html = html.replace(
  '<strong>التحدي الأكبر ⭐</strong>',
  '<strong>مدرسة الشهيد أحمد محمد المدبق ⭐</strong>'
);
html = html.replace(
  '«التحدي الأكبر – المراجعة العامة على الفصل الدراسي الأول»',
  '«مدرسة الشهيد أحمد محمد المدبق للتعليم الأساسي – المراجعة العامة على الفصل الدراسي الأول»'
);
html = html.replace(
  '<h3 style="margin:6px 0;font-size:1.45rem;">التحدي الأكبر – المراجعة العامة على الفصل الدراسي الأول</h3>',
  '<img src="${ASSETS.school_emblem}" alt="شعار المدرسة" style="width:68px;height:68px;border-radius:50%;border:2px solid var(--gold);margin-bottom:6px;" /><div style="font-size:0.86rem;color:#bae6fd;font-weight:800;">إدارة شربين التعليمية — محافظة الدقهلية</div><h3 style="margin:6px 0;font-size:1.4rem;color:#fde047;">مدرسة الشهيد أحمد محمد المدبق للتعليم الأساسي</h3><div style="font-size:0.96rem;font-weight:800;margin-bottom:4px;">المراجعة العامة لمنهج الدراسات الاجتماعية • الترم الأول 2026/2027</div>'
);

// 4. Inject v4 AAA CSS before </style>
const v4CSS = `
  /* ===== V4 AAA INTRO THEATER & GLOBAL LOBBY ===== */
  #intro-theater {
    position: fixed; inset: 0; z-index: 9999;
    display: flex; align-items: center; justify-content: center;
    background: radial-gradient(circle at 50% 45%, #0a1b42 0%, #030714 75%);
    opacity: 1; transition: opacity 0.65s ease, transform 0.65s ease;
    padding: 16px;
  }
  #intro-theater.hidden {
    opacity: 0; pointer-events: none; transform: scale(1.04);
  }
  .theater-frame {
    position: relative; width: min(1040px, 100%); aspect-ratio: 16 / 9;
    border-radius: 24px; overflow: hidden;
    border: 2px solid rgba(251,191,36,0.65);
    box-shadow: 0 30px 90px rgba(0,0,0,0.85), 0 0 60px rgba(251,191,36,0.25);
    background: #020612;
  }
  #intro-video {
    width: 100%; height: 100%; object-fit: cover; display: block;
    background: #020612;
  }
  .theater-cover {
    position: absolute; inset: 0; z-index: 4;
    display: flex; flex-direction: column; align-items: center; justify-content: flex-end;
    padding: 24px; text-align: center;
    background: linear-gradient(180deg, rgba(2,6,18,0.12) 0%, rgba(2,6,18,0.45) 55%, rgba(2,6,18,0.92) 100%);
    transition: opacity 0.4s ease;
  }
  .theater-cover.playing { opacity: 0; pointer-events: none; }
  .theater-cover-bg {
    position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -1;
  }
  .theater-cover-title {
    font-size: clamp(1.1rem, 2.8vw, 1.85rem); font-weight: 900; color: #fde047;
    text-shadow: 0 4px 16px rgba(0,0,0,0.9); margin-bottom: 4px;
  }
  .theater-cover-sub {
    font-size: clamp(0.8rem, 1.8vw, 1.05rem); font-weight: 700; color: #bae6fd;
    text-shadow: 0 2px 10px rgba(0,0,0,0.9); margin-bottom: 14px;
  }
  .btn-skip-intro {
    position: absolute; top: 14px; left: 14px; z-index: 10;
    padding: 9px 18px; border-radius: 999px; font-family: inherit;
    font-size: 0.88rem; font-weight: 800; cursor: pointer;
    background: rgba(4,9,26,0.82); color: #f8fafc;
    border: 1.5px solid rgba(255,255,255,0.35);
    backdrop-filter: blur(10px);
    transition: transform 0.15s ease, border-color 0.2s ease;
  }
  .btn-skip-intro:hover { transform: translateY(-1px); border-color: var(--gold); color: #fde047; }

  /* Lobby AAA Global Hierarchy */
  .lobby-header-center {
    text-align: center; padding: 10px 10px 18px;
    border-bottom: 1px solid rgba(255,255,255,0.12);
    margin-bottom: 18px;
  }
  .school-emblem-3d {
    width: 108px; height: 108px; margin: 0 auto 12px; border-radius: 50%; padding: 4px;
    background: linear-gradient(135deg, #fef08a, #f59e0b, #b45309);
    box-shadow: 0 0 36px rgba(251,191,36,0.55), 0 0 70px rgba(56,189,248,0.22);
    animation: emblemFloat 4.2s ease-in-out infinite;
  }
  .school-emblem-3d img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; display: block; }
  @keyframes emblemFloat {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-6px); }
  }
  .gov-banner {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 5px 16px; border-radius: 999px;
    background: rgba(56,189,248,0.14); border: 1px solid rgba(56,189,248,0.45);
    color: #bae6fd; font-size: 0.86rem; font-weight: 800; margin-bottom: 8px;
  }
  .school-main-title {
    margin: 4px 0 6px;
    font-size: clamp(1.45rem, 3.6vw, 2.35rem); font-weight: 900; line-height: 1.25;
    background: linear-gradient(180deg, #fffbeb 0%, #fde047 50%, #f59e0b 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    filter: drop-shadow(0 4px 18px rgba(245,158,11,0.38));
  }
  .curriculum-sub {
    font-size: clamp(0.95rem, 2vw, 1.2rem); font-weight: 800; color: #f1f5f9; margin: 0 0 10px;
  }
  .term-badge {
    display: inline-flex; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: center;
    padding: 6px 18px; border-radius: 999px;
    background: linear-gradient(90deg, rgba(245,158,11,0.2), rgba(168,85,247,0.18), rgba(6,182,212,0.2));
    border: 1px solid rgba(251,191,36,0.55);
    color: #fde68a; font-size: 0.84rem; font-weight: 800;
  }

  /* 3D Globe Widget */
  .globe-box {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    padding: 12px; border-radius: 20px;
    background: rgba(4,9,26,0.55); border: 1px solid rgba(56,189,248,0.28);
    margin-bottom: 14px;
  }
  #globe-3d {
    width: 190px; height: 190px; cursor: grab; touch-action: none;
    filter: drop-shadow(0 0 26px rgba(56,189,248,0.35));
  }
  #globe-3d:active { cursor: grabbing; }
  .globe-hint {
    font-size: 0.76rem; color: #bae6fd; font-weight: 700; margin-top: 6px;
  }

  /* Badges Grid */
  .badges-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 10px;
  }
  .badge-card {
    padding: 12px; border-radius: 16px; text-align: center;
    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.15);
    transition: transform 0.2s ease, border-color 0.2s ease;
  }
  .badge-card.unlocked {
    background: linear-gradient(145deg, rgba(245,158,11,0.22), rgba(15,23,42,0.7));
    border-color: rgba(251,191,36,0.7);
    box-shadow: 0 8px 24px rgba(245,158,11,0.2);
  }
  .badge-card.locked { opacity: 0.55; filter: grayscale(0.75); }
  .badge-ico { font-size: 2rem; margin-bottom: 6px; }
  .badge-name { font-weight: 900; font-size: 0.9rem; color: #fde68a; margin-bottom: 4px; }
  .badge-desc { font-size: 0.76rem; color: var(--text-sub); }

  /* ===== HOLLYWOOD CINEMATIC MOTION ENGINE (V4.1) ===== */
  .screen {
    animation: cinemaScreenIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  @keyframes cinemaScreenIn {
    0% { opacity: 0; transform: perspective(1200px) translateY(22px) scale(0.97) rotateX(2deg); filter: blur(6px); }
    100% { opacity: 1; transform: perspective(1200px) translateY(0) scale(1) rotateX(0deg); filter: blur(0); }
  }

  /* Living 3D Characters (Breathing + Floating + Rim Aura) */
  .char-card {
    position: relative; overflow: hidden;
    transform-style: preserve-3d;
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease, border-color 0.3s ease;
  }
  .char-card::after, .badge-card.unlocked::after, .btn-3d::after {
    content: ""; position: absolute; top: -60%; left: -120%; width: 70%; height: 220%;
    background: linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.26) 50%, transparent 80%);
    transform: rotate(18deg);
    pointer-events: none;
    transition: left 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .char-card:hover::after, .badge-card.unlocked:hover::after, .btn-3d:hover::after {
    left: 150%;
  }
  .char-img-wrap img {
    animation: heroBreathe 3.8s ease-in-out infinite;
    transform-origin: center bottom;
    will-change: transform, filter;
  }
  .char-card.selected .char-img-wrap img {
    animation: heroHeroicHover 3.2s ease-in-out infinite;
    filter: drop-shadow(0 12px 24px rgba(251,191,36,0.45));
  }
  @keyframes heroBreathe {
    0%, 100% { transform: translateY(0px) scale(1); }
    50% { transform: translateY(-5px) scale(1.025); }
  }
  @keyframes heroHeroicHover {
    0%, 100% { transform: translateY(0px) scale(1.03) rotateZ(0deg); }
    50% { transform: translateY(-8px) scale(1.06) rotateZ(-1deg); }
  }

  /* Falcon Mentor Soaring + Hud Avatar Pulse */
  .guide-orb img, .victory-hero-img, .cert-hero-thumb {
    animation: falconSoar 3.4s ease-in-out infinite;
  }
  @keyframes falconSoar {
    0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
    50% { transform: translateY(-6px) rotate(2deg) scale(1.05); }
  }
  .hud-avatar {
    animation: emblemAura 3.6s ease-in-out infinite;
  }
  @keyframes emblemAura {
    0%, 100% { box-shadow: 0 0 14px rgba(251,191,36,0.45); }
    50% { box-shadow: 0 0 26px rgba(251,191,36,0.85), 0 0 12px rgba(56,189,248,0.5); }
  }

  /* Hollywood Icon Choreography */
  .icon-btn, .pill {
    transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.28s ease, border-color 0.25s ease;
  }
  .icon-btn:hover {
    transform: translateY(-3px) scale(1.12) rotate(-4deg);
    box-shadow: 0 8px 20px rgba(251,191,36,0.35);
    border-color: var(--gold);
  }
  .pill:hover {
    transform: translateY(-2px) scale(1.05);
  }
  .badge-card.unlocked .badge-ico {
    display: inline-block;
    animation: badgeFloat 2.8s ease-in-out infinite;
  }
  @keyframes badgeFloat {
    0%, 100% { transform: translateY(0) scale(1) rotate(0deg); }
    50% { transform: translateY(-5px) scale(1.14) rotate(5deg); }
  }

  /* Floating Map Islands & Station Cards Stagger */
  .island-node, .station-card {
    transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.3s ease;
    animation: islandBob 4.4s ease-in-out infinite;
  }
  .island-node:nth-child(even), .station-card:nth-child(even) { animation-delay: -2.2s; }
  .island-node:hover, .station-card:hover {
    transform: translateY(-7px) scale(1.06);
    filter: drop-shadow(0 16px 30px rgba(56,189,248,0.45));
  }
  @keyframes islandBob {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-6px); }
  }

  .btn-3d {
    position: relative; overflow: hidden;
    transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
  }
  .btn-3d:hover:not(:disabled) {
    transform: translateY(-3px) scale(1.03);
  }
  .btn-3d:active:not(:disabled) {
    transform: translateY(1px) scale(0.98);
  }

  /* Luxury 3D Frosted Glassmorphism Upgrade */
  .glass-panel {
    background: linear-gradient(145deg, rgba(255,255,255,0.16) 0%, rgba(16,32,72,0.46) 45%, rgba(6,13,34,0.68) 100%) !important;
    backdrop-filter: blur(28px) saturate(200%) !important;
    -webkit-backdrop-filter: blur(28px) saturate(200%) !important;
    border: 1.5px solid rgba(255,255,255,0.32) !important;
    box-shadow: 0 28px 65px rgba(0,0,0,0.58), inset 0 1.5px 0 rgba(255,255,255,0.48), inset 0 -2px 10px rgba(56,189,248,0.14) !important;
  }
  .island-node {
    background: radial-gradient(circle at 30% 25%, rgba(255,255,255,0.45), rgba(255,255,255,0.08) 55%, rgba(4,9,26,0.65) 100%) !important;
    backdrop-filter: blur(12px) saturate(180%);
    -webkit-backdrop-filter: blur(12px) saturate(180%);
    box-shadow: 0 14px 32px rgba(0,0,0,0.65), 0 0 24px rgba(56,189,248,0.35), inset 0 2px 4px rgba(255,255,255,0.65) !important;
  }
  .station-card {
    background: linear-gradient(145deg, rgba(255,255,255,0.14), rgba(11,23,54,0.55)) !important;
    backdrop-filter: blur(18px) saturate(180%);
    -webkit-backdrop-filter: blur(18px) saturate(180%);
    border: 1.5px solid rgba(255,255,255,0.24) !important;
    box-shadow: 0 14px 34px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.35) !important;
  }

  @media (prefers-reduced-motion: reduce) {
    .screen, .char-img-wrap img, .guide-orb img, .victory-hero-img, .cert-hero-thumb,
    .hud-avatar, .school-emblem-3d, .badge-card.unlocked .badge-ico,
    .island-node, .station-card {
      animation: none !important;
      transition: none !important;
    }
  }
`;

html = html.replace('</style>', v4CSS + '\n</style>');

// 5. Update HUD brand logo & title + 3-layer sound controls + badges button
html = html.replace(
  /<div class="hud-avatar">[\s\S]*?<\/div>\s*<div>\s*<strong>[^<]*<\/strong>\s*<span id="hud-hero-label">[^<]*<\/span>\s*<\/div>/,
  `<div class="hud-avatar"><img src="${b64('school-emblem.webp')}" alt="شعار المدرسة" /></div>
      <div>
        <strong>مدرسة الشهيد أحمد محمد المدبق</strong>
        <span id="hud-hero-label">الدراسات الاجتماعية 3D</span>
      </div>`
);

html = html.replace(
  '<button type="button" class="icon-btn" id="btn-sound" aria-label="الصوت">🔊</button>',
  `<button type="button" class="icon-btn" id="btn-badges-nav" title="الأوسمة الملكية">🏅</button>
      <button type="button" class="icon-btn" id="btn-bgm" title="الموسيقى الخلفية">🎵</button>
      <button type="button" class="icon-btn" id="btn-voice" title="التعليق الصوتي">🎙️</button>
      <button type="button" class="icon-btn" id="btn-sound" aria-label="المؤثرات الصوتية" title="المؤثرات الصوتية">🔊</button>`
);

// 6. Inject Intro Theater HTML + Badges Dialog right after <body>
const introTheaterHTML = `
<!-- Smart Intro Video Theater (v4) -->
<div id="intro-theater" role="dialog" aria-label="العرض الافتتاحي الرسمي" aria-modal="true">
  <div class="theater-frame">
    <button type="button" class="btn-skip-intro" id="btn-skip-intro">⏭ تخطّي المقدمة</button>
    <video id="intro-video" playsinline preload="metadata" poster="${b64('school-logo-official.webp')}">
      <source src="./assets/video/intro.mp4" type="video/mp4" />
      <source src="./assets/video/intro.webm" type="video/webm" />
    </video>
    <div class="theater-cover" id="theater-cover">
      <img class="theater-cover-bg" src="${b64('school-logo-official.webp')}" alt="شعار مدرسة الشهيد أحمد محمد المدبق الرسمي" />
      <div class="theater-cover-title">مدرسة الشهيد أحمد محمد المدبق للتعليم الأساسي</div>
      <div class="theater-cover-sub">إدارة شربين التعليمية — محافظة الدقهلية • المراجعة العامة للدراسات الاجتماعية 3D</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
        <button type="button" class="btn-3d btn-gold" id="btn-play-intro">▶ ابدأ العرض الرسمي</button>
        <button type="button" class="btn-3d btn-glass" id="btn-enter-fast">دخول مباشر إلى اللوبي</button>
      </div>
    </div>
  </div>
</div>

<!-- 8 Royal Badges Dialog -->
<dialog class="glass-dialog" id="dlg-badges" style="width:min(760px,94vw);">
  <div class="dlg-head">
    <h2 style="margin:0;font-size:1.12rem;">🏅 الأوسمة الملكية الثمانية</h2>
    <button type="button" class="icon-btn" data-close-dlg>✖</button>
  </div>
  <div class="dlg-body" id="badges-body"></div>
</dialog>
`;

html = html.replace('<div class="app-shell">', introTheaterHTML + '\n<div class="app-shell">');

// 7. Upgrade renderHome() to the new AAA Lobby + 3D Globe + Replay Intro button
const oldRenderHomeStart = html.indexOf('function renderHome() {');
const oldRenderHomeEnd = html.indexOf('// ==================== 3D FLOATING ISLANDS WORLD MAP ====================');
if (oldRenderHomeStart === -1 || oldRenderHomeEnd === -1) {
  throw new Error('Could not locate renderHome() block');
}

const newRenderHome = `function renderHome() {
  const stats = getStats(), hero = HERO_INFO[state.hero], badges = getUnlockedBadges();
  root.innerHTML = \`
    <section class="screen glass-panel hero-wrap">
      <div class="lobby-header-center">
        <div class="school-emblem-3d"><img src="\${ASSETS.school_emblem}" alt="شعار مدرسة الشهيد أحمد محمد المدبق" /></div>
        <div class="gov-banner">🏛️ إدارة شربين التعليمية — محافظة الدقهلية</div>
        <h1 class="school-main-title">مدرسة الشهيد أحمد محمد المدبق للتعليم الأساسي</h1>
        <p class="curriculum-sub">المراجعة العامة لمنهج الدراسات الاجتماعية</p>
        <div class="term-badge">🎓 الصف الأول الإعدادي • الترم الأول 2026/2027 • 113 بندًا • 🏅 \${badges.filter(b=>b.unlocked).length}/8 أوسمة</div>
      </div>

      <div class="hero-grid">
        <div>
          <p class="hero-sub" style="margin-top:0;">
            اختر بطلك المفضل وخض رحلة ملحمية عبر <strong>الجزر العائمة ثلاثية الأبعاد</strong> برفقة الصقر السحري <strong>حورس</strong> — مع الحفاظ التام حرفياً على جميع أسئلة وإجابات المراجعة (\${TOTAL_ITEMS} بندًا من الصفحات ٩٦ إلى ١٠٠).
          </p>
          <div class="globe-box">
            <canvas id="globe-3d" width="190" height="190"></canvas>
            <div class="globe-hint">🌍 إفريقيا ومصر 3D بسحب متحركة — اسحب للتدوير</div>
          </div>
          <input id="student-name-inp" class="glass-input" type="text" value="\${esc(state.studentName)}"
                 placeholder="اكتب اسمك ليظهر على شهادة الإنجاز الرسمية (اختياري)..." style="margin-bottom:14px;" />
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
            <button type="button" class="btn-3d btn-gold" id="btn-start">🚀 ابدأ المغامرة</button>
            <button type="button" class="btn-3d btn-primary" id="btn-continue" \${stats.answered > 0 ? "" : "disabled"}>▶ استكمال اللعب</button>
            <button type="button" class="btn-3d btn-glass" id="btn-replay-intro">🎬 إعادة العرض</button>
            <button type="button" class="btn-3d btn-glass" id="btn-badges-open">🏅 الأوسمة</button>
            <button type="button" class="btn-3d btn-glass" id="btn-help">📜 التعليمات</button>
          </div>
          <div style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.16);border-radius:16px;padding:10px 14px;">
            <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:800;margin-bottom:6px;">
              <span>تقدم الرحلة</span>
              <span><bdi dir="ltr">\${stats.answered} / \${TOTAL_ITEMS}</bdi> (\${stats.pct}%)</span>
            </div>
            <div class="st-bar"><div class="st-bar-fill" style="width:\${stats.pct}%;background:linear-gradient(90deg,#22d3ee,#a855f7,#fbbf24);"></div></div>
          </div>
        </div>

        <div class="char-select-panel">
          <div style="font-size:0.9rem;font-weight:900;color:#fde68a;text-align:center;">✨ اختر بطلك للمغامرة ✨</div>
          <div class="char-cards">
            <button type="button" class="char-card \${state.hero==='boy'?'selected':''}" data-pick-hero="boy">
              \${state.hero==='boy' ? \`<span class="selected-badge">✓ المختار</span>\` : ""}
              <div class="char-img-wrap"><img src="\${ASSETS.boy_idle}" alt="المستكشف عمر" /></div>
              <div class="char-name">المستكشف عمر</div>
              <div class="char-role">بطل البوصلة الذهبية</div>
            </button>
            <button type="button" class="char-card \${state.hero==='girl'?'selected':''}" data-pick-hero="girl">
              \${state.hero==='girl' ? \`<span class="selected-badge">✓ المختار</span>\` : ""}
              <div class="char-img-wrap"><img src="\${ASSETS.girl_idle}" alt="المستكشفة نور" /></div>
              <div class="char-name">المستكشفة نور</div>
              <div class="char-role">بطلة اللوح الكريستالي</div>
            </button>
          </div>
          <div class="guide-banner">
            <div class="guide-orb"><img src="\${ASSETS.falcon}" alt="الصقر حورس" /></div>
            <div style="font-size:0.86rem;line-height:1.6;">
              <strong style="color:#a5f3fc;">🦅 الصقر حورس (رفيقك الذكي):</strong><br/>
              أهلاً يا \${esc(state.studentName || hero.name)}! أمامك 8 أوسمة ملكية و30 نجمة ذهبية!
            </div>
          </div>
        </div>
      </div>
    </section>
  \`;
  document.getElementById("student-name-inp").addEventListener("input", e => { state.studentName = e.target.value; saveState(); });
  root.querySelectorAll("[data-pick-hero]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.hero = btn.dataset.pickHero; saveState(); playTone("coin");
      const r = btn.getBoundingClientRect(); spawnBurst(r.left + r.width/2, r.top + r.height/2, undefined, 26);
      render();
    });
  });
  document.getElementById("btn-start").addEventListener("click", () => go("map"));
  document.getElementById("btn-continue").addEventListener("click", () => go("station", state.lastStationId || 1, state.lastItemIndex || 0));
  document.getElementById("btn-replay-intro").addEventListener("click", () => openIntroTheater(true));
  document.getElementById("btn-badges-open").addEventListener("click", openBadgesModal);
  document.getElementById("btn-help").addEventListener("click", () => document.getElementById("dlg-help").showModal());
  initGlobe3D();
}
`;

html = html.slice(0, oldRenderHomeStart) + newRenderHome + html.slice(oldRenderHomeEnd);

// 8. Append V4 systems (3-Layer Audio, 8 Royal Badges, 3D Globe, Smart Intro Theater, Service Worker) before </script>
const v4Script = `
// ==================== V4: 3-LAYER AUDIO SYSTEM ====================
let bgmOn = false;
let voiceOn = true;
const bgmAudio = new Audio('./assets/audio/bgm.mp3');
bgmAudio.loop = true;
bgmAudio.volume = 0.22;
let currentVoice = null;

function playVoiceover(track) {
  if (!voiceOn) return;
  try {
    if (currentVoice) { currentVoice.pause(); currentVoice.currentTime = 0; }
    currentVoice = new Audio('./assets/audio/' + track + '.mp3');
    currentVoice.volume = 0.9;
    currentVoice.play().catch(() => {});
  } catch {}
}

function toggleBGM() {
  bgmOn = !bgmOn;
  if (bgmOn) bgmAudio.play().catch(() => {});
  else bgmAudio.pause();
  const btn = document.getElementById('btn-bgm');
  if (btn) btn.style.opacity = bgmOn ? '1' : '0.55';
}

function toggleVoice() {
  voiceOn = !voiceOn;
  if (!voiceOn && currentVoice) currentVoice.pause();
  const btn = document.getElementById('btn-voice');
  if (btn) btn.style.opacity = voiceOn ? '1' : '0.55';
}

document.getElementById('btn-bgm').addEventListener('click', toggleBGM);
document.getElementById('btn-voice').addEventListener('click', toggleVoice);
document.getElementById('btn-bgm').style.opacity = '0.55';

// ==================== V4: 8 ROYAL BADGES ====================
function getUnlockedBadges() {
  const s = getStats();
  const completedStations = GAME_DATA.stations.filter(st => getStationStats(st).done === st.items.length).length;
  const st1Done = getStationStats(GAME_DATA.stations[0]).done === GAME_DATA.stations[0].items.length;
  const acc = s.answered > 0 ? Math.round((s.score / (s.answered * 10)) * 100) : 0;
  return [
    { icon: '🌟', name: 'وسام البداية المشرقة', desc: 'أجب عن أول سؤال في الرحلة', unlocked: s.answered >= 1 },
    { icon: '🔥', name: 'وسام السلسلة الذهبية', desc: 'حقق سلسلة 3 إجابات صحيحة متتالية', unlocked: state.bestStreak >= 3 },
    { icon: '🦅', name: 'وسام صقر الدقهلية', desc: 'حقق سلسلة 7 إجابات صحيحة متتالية', unlocked: state.bestStreak >= 7 },
    { icon: '🗺️', name: 'وسام مستكشف الخرائط', desc: 'أكمل محطة خريطة إفريقيا بالكامل', unlocked: st1Done },
    { icon: '🏛️', name: 'وسام الحضارة المصرية', desc: 'أكمل 5 جزر تعليمية بنجاح', unlocked: completedStations >= 5 },
    { icon: '🎯', name: 'وسام الدقة الأسطورية', desc: 'حقق دقة 90% فأكثر في 20 بندًا على الأقل', unlocked: s.answered >= 20 && acc >= 90 },
    { icon: '⭐', name: 'وسام النجوم الثلاثين', desc: 'اجمع 30 نجمة ذهبية كاملة', unlocked: totalStars() >= 30 },
    { icon: '👑', name: 'وسام التاج الذهبي', desc: 'أتمم جميع بنود المراجعة الـ 113', unlocked: s.answered >= TOTAL_ITEMS }
  ];
}

function openBadgesModal() {
  const dlg = document.getElementById('dlg-badges');
  const body = document.getElementById('badges-body');
  const list = getUnlockedBadges();
  body.innerHTML = '<div class="badges-grid">' + list.map(b => \`
    <div class="badge-card \${b.unlocked ? 'unlocked' : 'locked'}">
      <div class="badge-ico">\${b.icon}</div>
      <div class="badge-name">\${esc(b.name)}</div>
      <div class="badge-desc">\${esc(b.desc)}</div>
      <div style="margin-top:6px;font-size:0.74rem;font-weight:800;color:\${b.unlocked ? '#6ee7b7' : '#94a3b8'};">
        \${b.unlocked ? '✓ مكتسب' : '🔒 مقفل'}
      </div>
    </div>\`).join('') + '</div>';
  if (!dlg.open) dlg.showModal();
}
document.getElementById('btn-badges-nav').addEventListener('click', openBadgesModal);

// Play results voiceover when entering results
const _origRenderResults = renderResults;
renderResults = function() {
  _origRenderResults();
  playVoiceover('results');
};

// ==================== V4: INTERACTIVE 3D GLOBE WITH CLOUDS & GOLD SHIMMER ====================
let globeAnimId = null;
function initGlobe3D() {
  const c = document.getElementById('globe-3d');
  if (!c) return;
  if (globeAnimId) cancelAnimationFrame(globeAnimId);
  const ctx = c.getContext('2d');
  const W = c.width, H = c.height, cx = W / 2, cy = H / 2, R = 76;
  let rot = 0.35, dragging = false, lastX = 0;

  c.onpointerdown = (e) => { dragging = true; lastX = e.clientX; c.setPointerCapture(e.pointerId); };
  c.onpointermove = (e) => { if (dragging) { rot += (e.clientX - lastX) * 0.012; lastX = e.clientX; } };
  c.onpointerup = () => { dragging = false; };

  const clouds = Array.from({ length: 18 }, (_, i) => ({
    a: (i / 18) * Math.PI * 2,
    y: -0.7 + ((i * 37) % 140) / 100,
    w: 16 + (i % 4) * 8,
    sp: 0.004 + (i % 3) * 0.002
  }));

  function draw(t) {
    if (!document.getElementById('globe-3d')) return;
    if (!dragging) rot += 0.005;
    ctx.clearRect(0, 0, W, H);

    // Outer cyan & gold aura
    const aura = ctx.createRadialGradient(cx, cy, R * 0.8, cx, cy, R * 1.22);
    aura.addColorStop(0, 'rgba(56,189,248,0.35)');
    aura.addColorStop(0.7, 'rgba(251,191,36,0.14)');
    aura.addColorStop(1, 'transparent');
    ctx.fillStyle = aura;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.22, 0, Math.PI * 2); ctx.fill();

    // Sphere ocean
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    const ocean = ctx.createRadialGradient(cx - 26, cy - 26, 12, cx, cy, R);
    ocean.addColorStop(0, '#0ea5e9');
    ocean.addColorStop(0.55, '#0369a1');
    ocean.addColorStop(1, '#082f49');
    ctx.fillStyle = ocean;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

    // Continents (Africa / Arabia / Europe stylized)
    const shift = Math.sin(rot) * R * 0.72;
    const vis = Math.cos(rot);
    if (vis > -0.35) {
      ctx.fillStyle = '#10b981';
      ctx.globalAlpha = 0.82;
      // Africa polygon
      ctx.beginPath();
      ctx.ellipse(cx + shift * 0.5, cy + 8, 28 * Math.max(0.4, Math.abs(vis) + 0.3), 38, 0.15, 0, Math.PI * 2);
      ctx.fill();
      // Egypt golden beacon
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(cx + shift * 0.5 + 8, cy - 12, 4.2 + Math.sin(t * 0.006) * 1.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Animated Clouds
    ctx.fillStyle = 'rgba(255,255,255,0.42)';
    for (const cl of clouds) {
      cl.a += cl.sp;
      const x = cx + Math.sin(cl.a) * (R * 0.88);
      if (Math.cos(cl.a) > 0) {
        ctx.beginPath();
        ctx.ellipse(x, cy + cl.y * R * 0.8, cl.w, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Specular lighting & dark limb
    const shade = ctx.createRadialGradient(cx - 28, cy - 28, 8, cx, cy, R);
    shade.addColorStop(0, 'rgba(255,255,255,0.22)');
    shade.addColorStop(0.65, 'rgba(0,0,0,0)');
    shade.addColorStop(1, 'rgba(2,6,23,0.68)');
    ctx.fillStyle = shade;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.restore();

    // Golden equatorial ring shimmer
    ctx.strokeStyle = 'rgba(251,191,36,0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, R + 1, 0, Math.PI * 2);
    ctx.stroke();

    globeAnimId = requestAnimationFrame(draw);
  }
  globeAnimId = requestAnimationFrame(draw);
}

// ==================== V4: SMART INTRO VIDEO THEATER ====================
const theater = document.getElementById('intro-theater');
const introVideo = document.getElementById('intro-video');
const theaterCover = document.getElementById('theater-cover');
const btnPlayIntro = document.getElementById('btn-play-intro');
const btnEnterFast = document.getElementById('btn-enter-fast');
const btnSkipIntro = document.getElementById('btn-skip-intro');

function closeIntroTheater(playWelcome = true) {
  sessionStorage.setItem('madbaq_intro_seen', '1');
  try { introVideo.pause(); } catch {}
  theater.classList.add('hidden');
  setTimeout(() => { theater.style.display = 'none'; }, 650);
  if (playWelcome) playVoiceover('welcome');
}

function openIntroTheater(autoplay = false) {
  theater.style.display = 'flex';
  requestAnimationFrame(() => theater.classList.remove('hidden'));
  introVideo.currentTime = 0;
  if (autoplay) {
    theaterCover.classList.add('playing');
    introVideo.muted = false;
    introVideo.play().catch(() => { theaterCover.classList.remove('playing'); });
  } else {
    theaterCover.classList.remove('playing');
  }
}

btnPlayIntro.addEventListener('click', () => {
  theaterCover.classList.add('playing');
  introVideo.muted = false;
  introVideo.currentTime = 0;
  introVideo.play().catch(() => {});
});
btnEnterFast.addEventListener('click', () => closeIntroTheater(true));
btnSkipIntro.addEventListener('click', () => closeIntroTheater(true));
introVideo.addEventListener('ended', () => closeIntroTheater(true));

document.addEventListener('keydown', (e) => {
  if (theater.style.display === 'none' || theater.classList.contains('hidden')) return;
  if (e.key === 'Escape') { e.preventDefault(); closeIntroTheater(true); }
  else if (e.key === ' ') {
    e.preventDefault();
    if (introVideo.paused) {
      theaterCover.classList.add('playing');
      introVideo.muted = false;
      introVideo.play().catch(() => {});
    } else {
      introVideo.pause();
    }
  }
});

// Respect prefers-reduced-motion & sessionStorage
const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduceMotion || sessionStorage.getItem('madbaq_intro_seen')) {
  theater.style.display = 'none';
  theater.classList.add('hidden');
} else {
  openIntroTheater(false);
}

// ==================== V4.1: HOLLYWOOD 3D POINTER TILT ====================
(function initHollywoodTilt() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.char-card, .badge-card, .station-card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = \`perspective(900px) rotateX(\${(-y * 10).toFixed(2)}deg) rotateY(\${(x * 10).toFixed(2)}deg) translateY(-4px) scale(1.02)\`;
  });
  document.addEventListener('pointerout', (e) => {
    const card = e.target.closest('.char-card, .badge-card, .station-card');
    if (card && !card.contains(e.relatedTarget)) {
      card.style.transform = '';
    }
  });
})();

// Register Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').catch(() => {});
}
`;

html = html.replace('render();\n</script>', v4Script + '\nrender();\n</script>');

fs.writeFileSync(OUT, html, 'utf8');
console.log('Successfully built', OUT, 'size:', (Buffer.byteLength(html) / 1024).toFixed(1), 'KB');

import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = '/home/antigravity/madbaq-v4';
const FRAMES_DIR = path.join(ROOT, 'tmp_frames');
const QC_DIR = path.join(ROOT, 'qc_frames');
fs.mkdirSync(FRAMES_DIR, { recursive: true });
fs.mkdirSync(QC_DIR, { recursive: true });

const emblemB64 = 'data:image/png;base64,' + fs.readFileSync(path.join(ROOT, 'assets/school-emblem.png')).toString('base64');
const officialLogoB64 = 'data:image/webp;base64,' + fs.readFileSync(path.join(ROOT, 'assets/school-logo-official.webp')).toString('base64');

const isQC = process.argv.includes('--qc');
const FPS = 30;
const DURATION = 12;
const TOTAL_FRAMES = FPS * DURATION; // 360 frames

const introHTML = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8" />
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;800;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1280px; height: 720px; overflow: hidden;
    background: #030714;
    font-family: 'Cairo', 'Noto Sans Arabic', 'Segoe UI', Tahoma, Arial, sans-serif;
    color: #f8fafc;
    direction: rtl;
  }
  .stage {
    position: relative; width: 1280px; height: 720px; overflow: hidden;
    background:
      radial-gradient(circle at 50% 45%, rgba(14,165,233,0.22), transparent 55%),
      radial-gradient(circle at 50% 60%, rgba(251,191,36,0.16), transparent 60%),
      linear-gradient(160deg, #020612 0%, #071330 50%, #0c173d 100%);
  }
  canvas#particles { position: absolute; inset: 0; width: 1280px; height: 720px; }

  .rays {
    position: absolute; inset: -30%;
    background: conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(251,191,36,0.08) 18deg, transparent 36deg, rgba(34,211,238,0.07) 72deg, transparent 108deg, rgba(251,191,36,0.08) 162deg, transparent 198deg, rgba(34,211,238,0.06) 252deg, transparent 288deg, rgba(251,191,36,0.08) 324deg, transparent 360deg);
    pointer-events: none;
  }

  .scene {
    position: absolute; inset: 0;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    text-align: center; padding: 48px;
    opacity: 0;
  }

  .emblem-ring {
    width: 196px; height: 196px; border-radius: 50%;
    padding: 5px;
    background: linear-gradient(135deg, #fef08a, #f59e0b, #fde047, #b45309);
    box-shadow: 0 0 60px rgba(251,191,36,0.55), 0 0 120px rgba(56,189,248,0.3);
    margin-bottom: 24px;
  }
  .emblem-ring img {
    width: 100%; height: 100%; border-radius: 50%; object-fit: cover; display: block;
    background: #04091a;
  }

  .gov-pill {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 10px 28px; border-radius: 999px;
    background: rgba(15,23,42,0.72);
    border: 1.5px solid rgba(56,189,248,0.55);
    box-shadow: 0 10px 30px rgba(0,0,0,0.45);
    font-size: 26px; font-weight: 800; color: #bae6fd;
    margin-bottom: 18px;
  }

  .school-title {
    font-size: 54px; font-weight: 900; line-height: 1.25;
    background: linear-gradient(180deg, #fffbeb 0%, #fde047 45%, #f59e0b 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    filter: drop-shadow(0 6px 24px rgba(245,158,11,0.45));
    margin-bottom: 14px;
  }

  .sub-title {
    font-size: 30px; font-weight: 800; color: #f1f5f9;
    text-shadow: 0 4px 18px rgba(0,0,0,0.75);
    margin-bottom: 20px;
  }

  .badge-row {
    display: inline-flex; align-items: center; gap: 14px;
    padding: 12px 32px; border-radius: 999px;
    background: linear-gradient(90deg, rgba(245,158,11,0.22), rgba(168,85,247,0.22), rgba(6,182,212,0.22));
    border: 1.5px solid rgba(251,191,36,0.65);
    font-size: 24px; font-weight: 900; color: #fde68a;
    box-shadow: 0 12px 34px rgba(0,0,0,0.5);
  }

  .official-scene {
    position: absolute; inset: 0;
    opacity: 0;
    background: #020612;
  }
  .official-scene img {
    width: 1280px; height: 720px; object-fit: cover; display: block;
  }
  .official-vignette {
    position: absolute; inset: 0;
    box-shadow: inset 0 0 120px rgba(2,6,18,0.65);
    pointer-events: none;
  }
  .official-caption {
    position: absolute; bottom: 26px; left: 50%; transform: translateX(-50%);
    padding: 10px 28px; border-radius: 999px;
    background: rgba(4,9,26,0.84);
    border: 1.5px solid rgba(251,191,36,0.7);
    color: #fde68a; font-size: 22px; font-weight: 800;
    white-space: nowrap;
    box-shadow: 0 10px 30px rgba(0,0,0,0.7);
  }
  .cinema-bars::before, .cinema-bars::after {
    content: ""; position: absolute; left: 0; right: 0; height: 22px; background: rgba(2,4,12,0.92); z-index: 50;
  }
  .cinema-bars::before { top: 0; }
  .cinema-bars::after { bottom: 0; }
</style>
</head>
<body>
  <div class="stage cinema-bars">
    <div class="rays" id="rays"></div>
    <canvas id="particles" width="1280" height="720"></canvas>

    <!-- Scene 1: 0s - 3.6s -->
    <div class="scene" id="scene1">
      <div class="emblem-ring" id="emblem1"><img src="${emblemB64}" /></div>
      <div class="gov-pill">🏛️ إدارة شربين التعليمية — محافظة الدقهلية</div>
      <div class="sub-title" style="font-size:34px;color:#fde68a;">المنصة التفاعلية العالمية ثلاثية الأبعاد</div>
    </div>

    <!-- Scene 2: 3.4s - 8.0s -->
    <div class="scene" id="scene2">
      <div class="gov-pill" style="font-size:22px;margin-bottom:14px;">إدارة شربين التعليمية — محافظة الدقهلية</div>
      <div class="school-title">مدرسة الشهيد أحمد محمد المدبق<br/>للتعليم الأساسي</div>
      <div class="sub-title">المراجعة العامة لمنهج الدراسات الاجتماعية</div>
      <div class="badge-row">🎓 الصف الأول الإعدادي • الترم الأول 2026/2027 • 113 بندًا</div>
    </div>

    <!-- Scene 3: 7.8s - 12.0s (Official verbatim 16:9 logo) -->
    <div class="official-scene" id="scene3">
      <img id="official-img" src="${officialLogoB64}" />
      <div class="official-vignette"></div>
      <div class="official-caption">مدرسة الشهيد أحمد محمد المدبق للتعليم الأساسي • كفر أبو فودة</div>
    </div>
  </div>

<script>
  // Deterministic particle field
  const pts = Array.from({ length: 85 }, (_, i) => ({
    x: ((i * 197) % 1280),
    y: ((i * 313) % 720),
    r: 1.5 + (i % 4) * 0.9,
    vy: 18 + (i % 5) * 9,
    gold: i % 3 !== 0,
    phase: i * 0.7
  }));

  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  const rays = document.getElementById('rays');
  const s1 = document.getElementById('scene1');
  const s2 = document.getElementById('scene2');
  const s3 = document.getElementById('scene3');
  const oimg = document.getElementById('official-img');

  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  function easeOut(v) { v = clamp01(v); return 1 - Math.pow(1 - v, 3); }

  window.__setTime = function(t) {
    // Draw particles
    ctx.clearRect(0, 0, 1280, 720);
    for (const p of pts) {
      const py = (p.y - p.vy * t + 7200) % 720;
      const px = p.x + Math.sin(t * 1.4 + p.phase) * 14;
      const alpha = 0.35 + 0.45 * Math.sin(t * 2.5 + p.phase);
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold ? \`rgba(251,191,36,\${alpha})\` : \`rgba(56,189,248,\${alpha})\`;
      ctx.fill();
    }
    rays.style.transform = \`rotate(\${t * 8}deg)\`;

    // Scene 1: 0 -> 3.6
    let o1 = 0, sc1 = 1;
    if (t < 3.6) {
      o1 = Math.min(easeOut(t / 0.7), easeOut((3.6 - t) / 0.5));
      sc1 = 0.92 + 0.08 * easeOut(t / 3.2);
    }
    s1.style.opacity = o1;
    s1.style.transform = \`scale(\${sc1})\`;

    // Scene 2: 3.3 -> 8.1
    let o2 = 0, sc2 = 1;
    if (t >= 3.2 && t <= 8.2) {
      o2 = Math.min(easeOut((t - 3.2) / 0.7), easeOut((8.2 - t) / 0.6));
      sc2 = 0.94 + 0.06 * easeOut((t - 3.2) / 4.5);
    }
    s2.style.opacity = o2;
    s2.style.transform = \`scale(\${sc2})\`;

    // Scene 3: 7.6 -> 12.0 (official logo hold)
    let o3 = 0, sc3 = 1;
    if (t >= 7.5) {
      o3 = easeOut((t - 7.5) / 0.8);
      sc3 = 1.04 - 0.04 * easeOut((t - 7.5) / 4.5);
    }
    s3.style.opacity = o3;
    oimg.style.transform = \`scale(\${sc3})\`;
  };
  window.__setTime(0);
</script>
</body>
</html>`;

const ogHTML = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8" />
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@700;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px; height: 630px; overflow: hidden;
    font-family: 'Cairo', 'Noto Sans Arabic', 'Segoe UI', Tahoma, Arial, sans-serif;
    background: #04091a; color: #f8fafc; direction: rtl;
  }
  .card {
    width: 1200px; height: 630px; position: relative;
    display: flex; align-items: center; justify-content: space-between;
    padding: 46px 56px;
    background:
      radial-gradient(circle at 18% 20%, rgba(34,211,238,0.28), transparent 45%),
      radial-gradient(circle at 82% 78%, rgba(251,191,36,0.26), transparent 48%),
      linear-gradient(145deg, #04091a 0%, #09183c 52%, #0e1742 100%);
    border: 4px solid rgba(251,191,36,0.65);
  }
  .info { flex: 1; padding-left: 36px; }
  .pill {
    display: inline-block; padding: 8px 20px; border-radius: 999px;
    background: rgba(56,189,248,0.16); border: 1.5px solid rgba(56,189,248,0.55);
    color: #bae6fd; font-size: 20px; font-weight: 700; margin-bottom: 18px;
  }
  h1 {
    font-size: 46px; font-weight: 900; line-height: 1.28;
    color: #fde047; margin-bottom: 14px;
    text-shadow: 0 4px 20px rgba(245,158,11,0.45);
  }
  p { font-size: 26px; font-weight: 700; color: #e2e8f0; margin-bottom: 24px; }
  .meta {
    display: inline-block; padding: 10px 24px; border-radius: 16px;
    background: rgba(245,158,11,0.18); border: 1.5px solid rgba(251,191,36,0.6);
    color: #fde68a; font-size: 21px; font-weight: 900;
  }
  .emblem-box {
    width: 340px; height: 340px; border-radius: 50%; padding: 8px;
    background: linear-gradient(135deg, #fef08a, #f59e0b, #b45309);
    box-shadow: 0 0 60px rgba(251,191,36,0.5);
    flex: none;
  }
  .emblem-box img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; display: block; }
</style>
</head>
<body>
  <div class="card">
    <div class="info">
      <div class="pill">🏛️ إدارة شربين التعليمية — محافظة الدقهلية</div>
      <h1>مدرسة الشهيد أحمد محمد المدبق للتعليم الأساسي</h1>
      <p>المراجعة العامة لمنهج الدراسات الاجتماعية (النسخة العالمية 3D)</p>
      <div class="meta">🎓 الصف الأول الإعدادي • الترم الأول 2026/2027 • 113 بندًا</div>
    </div>
    <div class="emblem-box">
      <img src="${emblemB64}" />
    </div>
  </div>
</body>
</html>`;

(async () => {
  const browser = await chromium.launch({ headless: true });

  // 1. Render og-share.jpg
  const ogPage = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await ogPage.setContent(ogHTML, { waitUntil: 'networkidle' });
  await ogPage.screenshot({ path: path.join(ROOT, 'assets/og-share.jpg'), type: 'jpeg', quality: 90 });
  await ogPage.close();
  console.log('Generated assets/og-share.jpg');

  // 2. Render intro video frames (or QC frames)
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.setContent(introHTML, { waitUntil: 'networkidle' });

  if (isQC) {
    for (const sec of [0.8, 2.2, 4.8, 7.0, 9.5, 11.5]) {
      await page.evaluate((t) => window.__setTime(t), sec);
      const out = path.join(QC_DIR, `qc_${sec.toFixed(1)}s.png`);
      await page.screenshot({ path: out });
      console.log('QC frame:', out);
    }
  } else {
    for (let f = 0; f < TOTAL_FRAMES; f++) {
      const t = f / FPS;
      await page.evaluate((time) => window.__setTime(time), t);
      const fname = String(f).padStart(4, '0') + '.png';
      await page.screenshot({ path: path.join(FRAMES_DIR, fname) });
      if (f % 60 === 0) console.log(`Rendered frame ${f}/${TOTAL_FRAMES}`);
    }
  }

  await browser.close();
})();

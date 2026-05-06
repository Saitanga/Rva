/* ═══════════════════════════════════════════════════════════
   GE ELEC 3 PORTFOLIO — app.js
   Daves Andrew Villapa · Reading Visual Arts · Finals
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ════════════════════════════════════════════════════════════
   MODULE DATA
   ─────────────────────────────────────────────────────────
   To add your real artwork photos, add a `photo` property:
     photo: 'images/mod01.jpg'
   The modal will automatically display it instead of the
   generated SVG placeholder.
════════════════════════════════════════════════════════════ */
const MODULES = [
  {
    num: 'MOD-01',
    title: 'DIGITAL WORLD COLLAGE',
    tag: 'digital',
    tagLabel: 'DIGITAL',
    week: 'Week 1',
    medium: 'Digital Collage',
    tools: 'Canva',
    desc: 'Anime art, Japanese text, and social media icons layered into one collage — exploring how global pop culture lives on our screens.',
    reflection: 'Making mismatched images feel like one piece taught me that color and scale do more work than the images themselves.',
    photo: 'images/collage.jpg'
  },
  {
    num: 'MOD-02',
    title: 'OBSERVATIONAL DRAWING',
    tag: 'drawing',
    tagLabel: 'DRAWING',
    week: 'Week 2',
    medium: 'Pencil Drawing',
    tools: 'Pencil',
    desc: 'A pencil still life of household objects — bottle, cylinder, base — studying how light and shadow create the illusion of form.',
    reflection: 'Getting the ellipses right alone took multiple attempts. Everyday objects are harder to draw than they look.',
    photo: 'images/draw.jpg'
  },
  {
    num: 'MOD-03',
    title: 'ABSTRACT COMPOSITION',
    tag: 'digital',
    tagLabel: 'ABSTRACT',
    week: 'Week 3',
    medium: 'Colored Paper',
    tools: 'Colored Paper',
    desc: 'Hand-cut pinwheel shapes in brown, orange, and blue arranged to create rhythm and rotational movement without using any recognizable subject.',
    reflection: 'Cutting paper forces commitment. I rearranged the whole thing three times before it finally felt right.',
    photo: 'images/ABS.jpg'
  },
  {
    num: 'MOD-04',
    title: 'TRANSFORMATION SERIES',
    tag: 'drawing',
    tagLabel: 'SERIES',
    week: 'Week 4',
    medium: 'Pencil Sketch',
    tools: 'Pencil',
    desc: 'Three pencil sketches of overlapping spheres — same subject, different arrangements — showing how composition alone changes meaning.',
    reflection: 'Drawing the same shape three times sounds simple. It is not.',
    photo: 'images/obje.jpg'
  },
  {
    num: 'MOD-05',
    title: 'FILIPINO PATTERN DESIGN',
    tag: 'design',
    tagLabel: 'CULTURAL',
    week: 'Week 5',
    medium: 'Pencil Sketch',
    tools: 'Pencil',
    desc: 'Baybayin script characters framed within a geometric triangle border — merging pre-colonial Filipino writing with structured pattern design.',
    reflection: 'Drawing Baybayin correctly required more research than I expected. The script has a natural rhythm that pairs well with geometric repetition.',
    photo: 'images/baybay.jpg'
  },
  {
    num: 'MOD-06 / MOD-07',
    title: 'DRAWING / PAINTING',
    tag: 'drawing',
    tagLabel: 'FINE ART',
    week: 'Week 6 / 7',
    medium: 'Pencil Sketch',
    tools: 'Pencil',
    desc: 'A pencil drawing of a guitar headstock — tuning pegs, strings, and fretboard rendered with attention to mechanical structure and texture.',
    reflection: 'Easy to rush the repeating hardware. Slowing down on each peg is what made it look real.',
    photo: 'images/bos.jpg'
  },
  {
    num: 'MOD-08',
    title: 'DIGITAL POSTER',
    tag: 'design',
    tagLabel: 'DESIGN',
    week: 'Week 8',
    medium: 'Digital Design',
    tools: 'Canva',
    desc: "Event poster for Kessoku Band's Special Event — anime characters, bold type, and a clean date layout built for J-pop visual culture.",
    reflection: 'Typography next to anime art has to feel like it belongs in the same world. That took a few tries.',
    photo: 'images/kess.png'
  },
  {
    num: 'MOD-09',
    title: 'PHOTO NARRATIVE SERIES',
    tag: 'photo',
    tagLabel: 'PHOTOGRAPHY',
    week: 'Week 9',
    medium: 'Photography',
    tools: 'Camera / Canva',
    desc: 'Local buildings, streets, and public spaces photographed and captioned — a quiet documentary series about the everyday environment around campus.',
    reflection: 'The overcast sky I thought would ruin the shots ended up giving the whole series a consistent, honest mood.',
    photo: 'images/pek.png'
  },
  {
    num: 'MOD-10',
    title: 'INFOGRAPHIC (IT TOPIC)',
    tag: 'design',
    tagLabel: 'INFO DESIGN',
    week: 'Week 10',
    medium: 'Information Design',
    tools: 'Canva',
    desc: 'A cybersecurity infographic with stats on 2FA, password habits, and software updates — making IT safety data clear and visually engaging.',
    reflection: 'The expert quote ended up carrying the whole piece. Data needs a human voice to actually land.',
    photo: 'images/inf.jpg'
  },
  {
    num: 'MOD-11',
    title: 'MEME SERIES CREATION',
    tag: 'digital',
    tagLabel: 'DIGITAL MEDIA',
    week: 'Week 11',
    medium: 'Digital Media',
    tools: 'Memeflip',
    desc: '"POV: CHINECK NG TATAY MO KUNG NASA OC KA TALAGA" — a candid meme capturing the very specific anxiety of Filipino student life.',
    reflection: 'The best memes are specific enough to feel personal but universal enough that everyone gets it. That balance is harder than it looks.',
    photo: 'images/meme.jpg'
  },
];

/* ════════════════════════════════════════════════════════════
   PROCESS DOCUMENTATION DATA
   ─────────────────────────────────────────────────────────
   To add real process photos, replace null values in the
   `frames` array with image paths:
     frames: ['images/p01-ref.jpg', 'images/p01-sketch.jpg', ...]
════════════════════════════════════════════════════════════ */
const PROCESSES = [
  {
    num: 'PROC-01',
    title: 'COLLAGE DEVELOPMENT',
    tag: 'MODULE 01',
    desc: 'Documentation of Module 1 from initial concept research through digital assembly to final composition — showing how cultural visual references were collected, selected, and layered.',
    phases: [

    ],
    frameLabels: ['REFERENCE', 'SKETCH'],
    frames: ['images/lemp.jpg','images/skits.jpg']  // 📸 Replace nulls with image paths
  },
  {
    num: 'PROC-02',
    title: 'DIGITAL POSTER',
    tag: 'MODULE 08',
    desc: ' digital poster demonstrating typographic hierarchy, grid layout, and visual communication principles.',
    phases: [
      
    ],
    frameLabels: ['REFERENCE', 'MOTIF STUDY', 'DRAFT PATTERN'],
    frames: ['images/kis.png','images/kass.jpg','images/skots.png']  // 📸 Replace nulls with image paths
  },
  {
    num: 'PROC-03',
    title: 'OBSERVATIONAL DRAWING',
    tag: 'MODULE 02',
    desc: 'A focused study of the 7 elements of art through careful observational drawing — line, shape, form, space, value, color, and texture rendered from direct observation of real-world subjects.',
    phases: [
     
    ],
    frameLabels: ['REFERENCE', 'DRAFT v1', 'FINAL'],
    frames: ['images/REP.jpg','images/PERP.jpg','images/draw.jpg']  // 📸 Replace nulls with image paths
  },
];

const TOC_SECTIONS = [
  { num: '01', name: 'COVER PAGE',  sub: 'Name, Course, Contact',    goto: 'cover' },
  { num: '02', name: 'INDEX',       sub: 'Table of Contents',         goto: 'toc' },
  { num: '03', name: 'STATEMENT',   sub: 'Artist Statement (180 words)', goto: 'statement' },
  { num: '04', name: 'MODULES',     sub: '11 Output Works',           goto: 'modules' },
  { num: '05', name: 'PROCESS',     sub: 'Process Documentation × 3', goto: 'process' },
  { num: '06', name: 'CONTACT',     sub: 'Contact Information',       goto: 'contact' },
];

const SECTION_LABELS = {
  cover:     'COVER PAGE',
  toc:       'TABLE OF CONTENTS',
  statement: 'ARTIST STATEMENT',
  modules:   'MODULE OUTPUTS',
  process:   'PROCESS DOCUMENTATION',
  contact:   'CONTACT',
};

const PALETTES = [
  ['#0f1e2e','#1a3048','#1c4a68','#FF4655'],
  ['#120d1e','#251838','#1e2d54','#8a7cff'],
  ['#0d1518','#1a2e38','#0e3a4a','#4ecece'],
  ['#1a0a0c','#2c1014','#3a1520','#FF4655'],
  ['#0d1a2e','#1a3050','#2a4870','#4e9cff'],
  ['#0e1812','#162810','#1e3818','#4ece7f'],
  ['#1a120e','#2e1e10','#4a3218','#FF8C42'],
  ['#120e1a','#1e1828','#2a1e40','#b06cff'],
  ['#0a1424','#142240','#1e3060','#00d4ff'],
  ['#1a1408','#2e2410','#403018','#f5c518'],
  ['#0e180e','#182e18','#204020','#4ecf7f'],
];

// ── STATE ──────────────────────────────────────────────────
let currentSection   = 'cover';
let currentFilter    = 'all';
let skillsAnimated   = false;
let statsAnimated    = false;

// ── BOOT ───────────────────────────────────────────────────
function runBoot() {
  const bootScreen = document.getElementById('boot-screen');
  const bootBar    = document.getElementById('boot-bar');
  const bootCode   = document.getElementById('boot-code');
  const messages   = [
    'LOADING ASSETS…',
    'BUILDING MODULE INDEX…',
    'RENDERING GALLERY…',
    'CALIBRATING INTERFACE…',
    'PORTFOLIO READY…',
  ];
  let pct = 0;
  const interval = setInterval(() => {
    pct += Math.random() * 14 + 4;
    if (pct > 100) pct = 100;
    bootBar.style.width = pct + '%';
    const msg = messages[Math.floor((pct / 100) * messages.length)];
    if (msg !== bootCode.textContent) bootCode.textContent = msg;
    if (pct >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        bootScreen.classList.add('hidden');
        setTimeout(() => bootScreen.remove(), 700);
        initApp();
      }, 400);
    }
  }, 80);
}

// ── BACKGROUND CANVAS ──────────────────────────────────────
function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');
  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);
  const particles = Array.from({ length: 55 }, () => ({
    x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight,
    vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
    r: Math.random() * 1.2 + 0.2, op: Math.random() * 0.2 + 0.04,
  }));
  const gridLines = Array.from({ length: 8 }, (_, i) => ({
    type: i < 4 ? 'h' : 'v', pos: Math.random(),
    op: Math.random() * 0.04 + 0.01, speed: (Math.random() - 0.5) * 0.0002,
  }));
  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frame++;
    const g = ctx.createRadialGradient(canvas.width * 0.72, canvas.height * 0.35, 0, canvas.width * 0.72, canvas.height * 0.35, canvas.width * 0.75);
    g.addColorStop(0, '#0d2030'); g.addColorStop(0.5, '#091820'); g.addColorStop(1, '#060c12');
    ctx.fillStyle = g; ctx.fillRect(0, 0, canvas.width, canvas.height);
    const g2 = ctx.createRadialGradient(canvas.width, canvas.height, 0, canvas.width, canvas.height, canvas.width * 0.5);
    g2.addColorStop(0, 'rgba(255,70,85,0.06)'); g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2; ctx.fillRect(0, 0, canvas.width, canvas.height);
    gridLines.forEach(l => {
      l.pos += l.speed; if (l.pos < 0) l.pos = 1; if (l.pos > 1) l.pos = 0;
      ctx.beginPath(); ctx.strokeStyle = `rgba(255,70,85,${l.op})`; ctx.lineWidth = 0.5;
      if (l.type === 'h') { ctx.moveTo(0, l.pos * canvas.height); ctx.lineTo(canvas.width, l.pos * canvas.height); }
      else { ctx.moveTo(l.pos * canvas.width, 0); ctx.lineTo(l.pos * canvas.width, canvas.height); }
      ctx.stroke();
    });
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(160,210,240,${p.op})`; ctx.fill();
    });
    const scanY = (Math.sin(frame * 0.003) * 0.5 + 0.5) * canvas.height;
    const sg = ctx.createLinearGradient(0, scanY - 60, 0, scanY + 60);
    sg.addColorStop(0, 'transparent'); sg.addColorStop(0.5, 'rgba(255,70,85,0.025)'); sg.addColorStop(1, 'transparent');
    ctx.fillStyle = sg; ctx.fillRect(0, scanY - 60, canvas.width, 120);
    requestAnimationFrame(draw);
  }
  draw();
}

// ── SVG ART GENERATOR ──────────────────────────────────────
function generateSVGArt(title, palette, seed) {
  const rng = (salt) => (((seed * 2654435761 + salt * 1234567) >>> 0) % 1000) / 1000;
  const [bg, mid, hi, acc] = palette;
  const id = `g${seed}`;
  let shapes = `
    <rect width="300" height="400" fill="${bg}"/>
    <defs>
      <radialGradient id="${id}a" cx="${20 + rng(1) * 60}%" cy="${10 + rng(2) * 50}%" r="70%">
        <stop offset="0%" stop-color="${acc}" stop-opacity="${0.25 + rng(3) * 0.2}"/>
        <stop offset="100%" stop-color="${bg}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${id}b" cx="${50 + rng(4) * 40}%" cy="${60 + rng(5) * 30}%" r="50%">
        <stop offset="0%" stop-color="${hi}" stop-opacity="${0.15 + rng(6) * 0.1}"/>
        <stop offset="100%" stop-color="${bg}" stop-opacity="0"/>
      </radialGradient>
      <filter id="${id}f"><feGaussianBlur stdDeviation="2.5"/></filter>
    </defs>
    <rect width="300" height="400" fill="url(#${id}a)"/>
    <rect width="300" height="400" fill="url(#${id}b)"/>
  `;
  for (let k = 0; k < 6; k++) {
    const x = rng(k * 10 + 1) * 260 + 20, y = rng(k * 10 + 2) * 360 + 20;
    const s = 15 + rng(k * 10 + 3) * 70, op = 0.04 + rng(k * 10 + 4) * 0.14;
    const col = k % 2 === 0 ? mid : hi;
    if (k % 3 === 0) shapes += `<circle cx="${x}" cy="${y}" r="${s}" fill="${col}" fill-opacity="${op}" filter="url(#${id}f)"/>`;
    else if (k % 3 === 1) { const rx = rng(k + 90) * 20 - 10; shapes += `<rect x="${x - s/2}" y="${y - s/2}" width="${s}" height="${s * 1.3}" fill="${col}" fill-opacity="${op}" transform="rotate(${rx},${x},${y})"/>`; }
    else shapes += `<polygon points="${x},${y - s} ${x + s * 0.866},${y + s * 0.5} ${x - s * 0.866},${y + s * 0.5}" fill="${col}" fill-opacity="${op}"/>`;
  }
  for (let k = 0; k < 5; k++) {
    const x1 = rng(k + 50) * 300, y1 = rng(k + 60) * 400, x2 = rng(k + 70) * 300, y2 = rng(k + 80) * 400;
    shapes += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${acc}" stroke-opacity="${0.1 + rng(k + 90) * 0.12}" stroke-width="0.5"/>`;
  }
  const cx = 150, cy = 180, sz = 60 + rng(200) * 30, rot = rng(201) * 360;
  shapes += `
    <rect x="${cx - sz}" y="${cy - sz * 1.2}" width="${sz * 2}" height="${sz * 2.4}" fill="none"
      stroke="${acc}" stroke-opacity="0.3" stroke-width="1" transform="rotate(${rot},${cx},${cy})"/>
    <rect x="${cx - sz * 0.6}" y="${cy - sz * 0.7}" width="${sz * 1.2}" height="${sz * 1.4}" fill="none"
      stroke="${acc}" stroke-opacity="0.5" stroke-width="1" transform="rotate(${rot + 22},${cx},${cy})"/>
    <circle cx="${cx}" cy="${cy}" r="${sz * 0.35}" fill="${acc}" fill-opacity="0.12"
      stroke="${acc}" stroke-opacity="0.6" stroke-width="1"/>
    <circle cx="${cx}" cy="${cy}" r="${sz * 0.12}" fill="${acc}" fill-opacity="0.6"/>
    <line x1="${cx}" y1="${cy - sz * 0.12}" x2="${cx}" y2="${cy - sz * 0.9}" stroke="${acc}" stroke-opacity="0.5" stroke-width="1"/>
  `;
  [[10, 10], [280, 10], [10, 380], [280, 380]].forEach(([bx, by], i) => {
    const dx = i % 2 === 0 ? 1 : -1, dy = i < 2 ? 1 : -1, bSize = 12;
    shapes += `<line x1="${bx}" y1="${by}" x2="${bx + dx * bSize}" y2="${by}" stroke="${acc}" stroke-opacity="0.4" stroke-width="1"/>`;
    shapes += `<line x1="${bx}" y1="${by}" x2="${bx}" y2="${by + dy * bSize}" stroke="${acc}" stroke-opacity="0.4" stroke-width="1"/>`;
  });
  const words = title.split(' ');
  shapes += `<text x="12" y="375" font-family="'Bebas Neue',sans-serif" font-size="20" fill="${acc}" fill-opacity="0.95" letter-spacing="4">${words[0]}</text>`;
  if (words[1]) shapes += `<text x="12" y="393" font-family="'Bebas Neue',sans-serif" font-size="14" fill="${acc}" fill-opacity="0.4" letter-spacing="3">${words[1]}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="100%" height="100%" style="display:block">${shapes}</svg>`;
}

function generateSmallSVG(seed, w = 120, h = 90) {
  const palette = PALETTES[seed % PALETTES.length];
  const [bg, , , acc] = palette;
  const rng = (s) => (((seed * 1234567 + s * 9876543) >>> 0) % 1000) / 1000;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" style="display:block;width:100%;height:100%">
    <rect width="${w}" height="${h}" fill="${bg}"/>
    <rect x="${w*0.1}" y="${h*0.1}" width="${w*0.8}" height="${h*0.8}" fill="none"
      stroke="${acc}" stroke-opacity="0.3" stroke-width="0.8"/>
    <circle cx="${w*0.5}" cy="${h*0.5}" r="${Math.min(w,h)*0.2}" fill="${acc}" fill-opacity="${0.08 + rng(1)*0.1}"/>
    <line x1="${w*0.1}" y1="${h*0.1}" x2="${w*0.9}" y2="${h*0.9}" stroke="${acc}" stroke-opacity="0.15" stroke-width="0.5"/>
    <line x1="${w*0.9}" y1="${h*0.1}" x2="${w*0.1}" y2="${h*0.9}" stroke="${acc}" stroke-opacity="0.1" stroke-width="0.5"/>
    <circle cx="${w*0.5}" cy="${h*0.5}" r="${Math.min(w,h)*0.06}" fill="${acc}" fill-opacity="0.5"/>
  </svg>`;
}

// ── BUILD TABLE OF CONTENTS ────────────────────────────────
function buildTOC() {
  const entriesEl = document.getElementById('toc-entries');
  const modulesEl = document.getElementById('toc-modules');
  if (!entriesEl || !modulesEl) return;

  TOC_SECTIONS.forEach(s => {
    const el = document.createElement('div');
    el.className = 'toc-entry';
    el.innerHTML = `
      <span class="toc-num">${s.num}</span>
      <div style="flex:1">
        <div class="toc-name">${s.name}</div>
        <div class="toc-sub">${s.sub}</div>
      </div>
      <span class="toc-arrow">→</span>`;
    el.addEventListener('click', () => goTo(s.goto));
    entriesEl.appendChild(el);
  });

  MODULES.forEach((m, i) => {
    const el = document.createElement('div');
    el.className = 'toc-mod-entry';
    el.innerHTML = `
      <span class="toc-mod-num">${m.num}</span>
      <span class="toc-mod-name">${m.title}</span>
      <span class="toc-mod-tag">${m.tagLabel}</span>`;
    el.addEventListener('click', () => { goTo('modules'); setTimeout(() => openModal(i), 400); });
    modulesEl.appendChild(el);
  });
}

// ── BUILD STATEMENT AVATAR SVG ─────────────────────────────
function buildStatementAvatar() {
  const el = document.getElementById('stmt-avatar');
  if (!el) return;
  el.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" style="width:80px;height:80px">
    <rect width="80" height="80" fill="#0d1923"/>
    <circle cx="40" cy="30" r="16" fill="none" stroke="#FF4655" stroke-opacity="0.5" stroke-width="1"/>
    <circle cx="40" cy="30" r="8" fill="#FF4655" fill-opacity="0.2" stroke="#FF4655" stroke-opacity="0.8" stroke-width="0.8"/>
    <ellipse cx="40" cy="62" rx="22" ry="14" fill="none" stroke="#FF4655" stroke-opacity="0.3" stroke-width="0.8"/>
    <line x1="4" y1="4" x2="14" y2="4" stroke="#FF4655" stroke-opacity="0.5" stroke-width="1"/>
    <line x1="4" y1="4" x2="4" y2="14" stroke="#FF4655" stroke-opacity="0.5" stroke-width="1"/>
    <line x1="76" y1="4" x2="66" y2="4" stroke="#FF4655" stroke-opacity="0.5" stroke-width="1"/>
    <line x1="76" y1="4" x2="76" y2="14" stroke="#FF4655" stroke-opacity="0.5" stroke-width="1"/>
    <line x1="4" y1="76" x2="14" y2="76" stroke="#FF4655" stroke-opacity="0.5" stroke-width="1"/>
    <line x1="4" y1="76" x2="4" y2="66" stroke="#FF4655" stroke-opacity="0.5" stroke-width="1"/>
    <line x1="76" y1="76" x2="66" y2="76" stroke="#FF4655" stroke-opacity="0.5" stroke-width="1"/>
    <line x1="76" y1="76" x2="76" y2="66" stroke="#FF4655" stroke-opacity="0.5" stroke-width="1"/>
  </svg>`;
}

// ── BUILD MODULE GALLERY ───────────────────────────────────
function buildGallery(filter = 'all') {
  const grid    = document.getElementById('gallery-grid');
  const countEl = document.getElementById('mod-count');
  if (!grid) return;
  const items = filter === 'all' ? MODULES : MODULES.filter(m => m.tag === filter);
  if (countEl) countEl.textContent = `${items.length} WORKS`;
  grid.innerHTML = '';
  items.forEach((mod, i) => {
    const realIdx = MODULES.indexOf(mod);
    const palette = PALETTES[realIdx % PALETTES.length];
    const card = document.createElement('div');
    card.className = 'art-card';
    const artContent = mod.photo
      ? `<img src="${mod.photo}" alt="${mod.title}" style="width:100%;height:100%;object-fit:cover;display:block"/>`
      : generateSVGArt(mod.title, palette, realIdx + 1);
    card.innerHTML = `
      <div class="art-card-bg" style="position:absolute;inset:0">${artContent}</div>
      <div class="art-card-corner"></div>
      <div class="art-card-num">${mod.num}</div>
      <div class="art-card-info">
        <div class="aci-tag">// ${mod.tagLabel}</div>
        <div class="aci-title">${mod.title}</div>
        <div class="aci-view">VIEW WORK</div>
      </div>`;
    card.addEventListener('click', () => openModal(realIdx));
    grid.appendChild(card);
  });
}

// ── BUILD PROCESS DOCUMENTATION ───────────────────────────
function buildProcess() {
  const list = document.getElementById('process-list');
  if (!list) return;
  list.innerHTML = '';
  PROCESSES.forEach((proc, pi) => {
    const card = document.createElement('div');
    card.className = 'process-card';
    const framesHTML = proc.frameLabels.map((label, fi) => {
      const frameContent = proc.frames[fi]
        ? `<img src="${proc.frames[fi]}" alt="${label}" style="object-fit:cover"/>`
        : generateSmallSVG(pi * 10 + fi);
      return `<div class="pf-slot">${frameContent}<div class="pf-slot-label">${label}</div></div>`;
    }).join('');
    card.innerHTML = `
      <div class="pc-header">
        <div>
          <div class="pc-num">${proc.num}</div>
          <div class="pc-title">${proc.title}</div>
        </div>
        <div class="pc-tag">${proc.tag}</div>
      </div>
      <div class="pc-body">
        <div class="pc-info">
          <p class="pc-desc">${proc.desc}</p>
          <div class="pc-phases">
            ${proc.phases.map(ph => `
              <div class="pc-phase">
                <div class="pc-phase-dot"></div>
                <div>
                  <div class="pc-phase-label">${ph.label}</div>
                  <div class="pc-phase-note">${ph.note}</div>
                </div>
              </div>`).join('')}
          </div>
        </div>
        <div class="pc-frames">
          <div class="pc-frames-label">// PROCESS FRAMES — replace placeholders with your sketches/photos</div>
          <div class="pf-grid">${framesHTML}</div>
        </div>
      </div>`;
    list.appendChild(card);
  });
}

// ── MODAL ──────────────────────────────────────────────────
function openModal(index) {
  const mod     = MODULES[index];
  const palette = PALETTES[index % PALETTES.length];
  const artContent = mod.photo
    ? `<img src="${mod.photo}" alt="${mod.title}" style="width:100%;height:100%;object-fit:cover;display:block"/>`
    : generateSVGArt(mod.title, palette, index + 1);
  document.getElementById('modal-art').innerHTML = artContent;
  document.getElementById('modal-num').textContent   = `// ${mod.num}`;
  document.getElementById('modal-tag').textContent   = mod.tagLabel;
  document.getElementById('modal-title').textContent = mod.title;
  document.getElementById('modal-desc').textContent  = mod.desc + ' ' + mod.reflection;
  document.getElementById('modal-medium').textContent = mod.medium;
  document.getElementById('modal-tools').textContent  = mod.tools;
  document.getElementById('modal-week').textContent   = mod.week;
  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ── NAVIGATION ─────────────────────────────────────────────
function goTo(sectionId) {
  if (sectionId === currentSection) return;
  document.getElementById(currentSection)?.classList.remove('active');
  document.querySelector('.nav-item.active')?.classList.remove('active');
  currentSection = sectionId;
  document.getElementById(sectionId)?.classList.add('active');
  document.querySelector(`[data-section="${sectionId}"]`)?.classList.add('active');
  const indicator = document.getElementById('nav-indicator');
  if (indicator) indicator.textContent = SECTION_LABELS[sectionId] || sectionId.toUpperCase();
  const bbSection = document.getElementById('bb-section');
  if (bbSection) bbSection.textContent = SECTION_LABELS[sectionId] || '';
  const order = ['cover', 'toc', 'statement', 'modules', 'process', 'contact'];
  const idx = order.indexOf(sectionId);
  document.querySelectorAll('.bp').forEach((p, i) => p.classList.toggle('active', i === idx));
  if (sectionId === 'modules') buildGallery(currentFilter);
  if (sectionId === 'statement' && !skillsAnimated) animateSkillBars();
  if (sectionId === 'cover' && !statsAnimated) animateCounters();
  document.getElementById('content').scrollTop = 0;
}

// ── SKILL BAR ANIMATION ────────────────────────────────────
function animateSkillBars() {
  if (skillsAnimated) return;
  skillsAnimated = true;
  setTimeout(() => {
    document.querySelectorAll('#stmt-skills .skill-item').forEach((item, i) => {
      const fill = item.querySelector('.si-fill');
      if (fill) setTimeout(() => { fill.style.width = item.dataset.w + '%'; }, i * 130);
    });
  }, 100);
}

// ── COUNTER ANIMATION ──────────────────────────────────────
function animateCounters() {
  statsAnimated = true;
  document.querySelectorAll('.stat-num[data-count]').forEach((el, i) => {
    const target = parseInt(el.dataset.count, 10);
    const duration = target > 100 ? 1600 : 1200;
    const start = performance.now();
    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(eased * target);
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    setTimeout(() => requestAnimationFrame(tick), i * 150);
  });
}

// ── SHOWCASE (Cover page art preview) ─────────────────────
function initShowcase() {
  const frame = document.getElementById('showcase-frame');
  if (!frame) return;
  const artInner  = document.getElementById('sc-art-inner');
  const glitch    = document.getElementById('sc-glitch');
  const scIndex   = document.getElementById('sc-index');
  const scTag     = document.getElementById('sc-tag');
  const scTitle   = document.getElementById('sc-title');
  const scMedium  = document.getElementById('sc-medium');
  const dotsEl    = document.getElementById('sc-dots');
  const thumbsEl  = document.getElementById('sc-thumbs');
  const prevBtn   = document.getElementById('sc-prev');
  const nextBtn   = document.getElementById('sc-next');
  const shuffleBtn= document.getElementById('sc-shuffle');

  let order   = MODULES.map((_, i) => i);
  let current = 0;
  let autoTimer = null;

  const progress = document.createElement('div');
  progress.className = 'sc-progress';
  frame.appendChild(progress);

  const svgs = MODULES.map((mod, i) =>
    mod.photo
      ? `<img src="${mod.photo}" alt="${mod.title}" style="width:100%;height:100%;object-fit:cover;display:block"/>`
      : generateSVGArt(mod.title, PALETTES[i % PALETTES.length], i + 1)
  );

  const DOT_MAX = 8;
  for (let i = 0; i < Math.min(MODULES.length, DOT_MAX); i++) {
    const d = document.createElement('div');
    d.className = 'sc-dot'; d.dataset.idx = i;
    d.addEventListener('click', () => goToSlide(i));
    dotsEl.appendChild(d);
  }

  MODULES.forEach((mod, i) => {
    const th = document.createElement('div');
    th.className = 'sc-thumb'; th.dataset.idx = i;
    th.innerHTML = svgs[i];
    th.addEventListener('click', () => goToSlide(i));
    thumbsEl.appendChild(th);
  });

  function goToSlide(idx) {
    current = ((idx % MODULES.length) + MODULES.length) % MODULES.length;
    const mod = MODULES[order[current]];
    const artIdx = order[current];
    artInner.classList.add('transitioning');
    glitch.classList.add('flash');
    setTimeout(() => glitch.classList.remove('flash'), 120);
    setTimeout(() => { artInner.innerHTML = svgs[artIdx]; artInner.classList.remove('transitioning'); }, 350);
    scTag.textContent    = mod.tagLabel;
    scTitle.textContent  = mod.title;
    scMedium.textContent = mod.medium;
    scIndex.textContent  = String(current + 1).padStart(2, '0') + ' / ' + MODULES.length;
    document.querySelectorAll('.sc-dot').forEach((d, i) => d.classList.toggle('active', i === current % DOT_MAX));
    document.querySelectorAll('.sc-thumb').forEach((th, i) => th.classList.toggle('active', i === artIdx));
    const activeThumb = thumbsEl.children[artIdx];
    if (activeThumb) activeThumb.scrollIntoView({ inline: 'nearest', behavior: 'smooth' });
    progress.style.transition = 'none'; progress.style.width = '0%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      progress.style.transition = 'width 4s linear'; progress.style.width = '100%';
    }));
    clearTimeout(autoTimer);
    autoTimer = setTimeout(() => goToSlide(current + 1), 4000);
  }

  prevBtn.addEventListener('click', () => goToSlide(current - 1));
  nextBtn.addEventListener('click', () => goToSlide(current + 1));
  shuffleBtn.addEventListener('click', () => {
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    current = 0; goToSlide(0);
    shuffleBtn.style.background = 'rgba(255,70,85,0.35)';
    setTimeout(() => shuffleBtn.style.background = '', 300);
  });
  goToSlide(0);
}

// ── CURSOR TRAIL ───────────────────────────────────────────
function initCursorTrail() {
  if (window.matchMedia('(max-width:768px)').matches) return;
  const dots = Array.from({ length: 6 }, (_, i) => {
    const d = document.createElement('div');
    d.style.cssText = `position:fixed;pointer-events:none;z-index:9999;width:${4 - i * 0.4}px;height:${4 - i * 0.4}px;border-radius:50%;background:rgba(255,70,85,${0.6 - i * 0.08});transform:translate(-50%,-50%);transition:opacity 0.3s;display:none;`;
    document.body.appendChild(d); return d;
  });
  const positions = Array(6).fill({ x: 0, y: 0 });
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; dots.forEach(d => d.style.display = 'block'); });
  function trailLoop() {
    positions[0] = { x: mouseX, y: mouseY };
    for (let i = 1; i < 6; i++) positions[i] = { x: positions[i].x + (positions[i-1].x - positions[i].x) * 0.45, y: positions[i].y + (positions[i-1].y - positions[i].y) * 0.45 };
    dots.forEach((d, i) => { d.style.left = positions[i].x + 'px'; d.style.top = positions[i].y + 'px'; });
    requestAnimationFrame(trailLoop);
  }
  trailLoop();
}

// ── KILLFEED ──────────────────────────────────────────────
function initKillfeed() {
  const messages = [
    { text: 'Module 01 complete', accent: true },
    { text: '11 works submitted', accent: false },
    { text: 'Portfolio ready for presentation', accent: true },
    { text: 'Process documentation: 3 works', accent: false },
    { text: 'Artist statement: 180 words', accent: true },
  ];
  let msgI = 0;
  setInterval(() => {
    const kf = document.getElementById('killfeed');
    if (!kf) return;
    const item = document.createElement('div');
    item.className = 'kf-item';
    const m = messages[msgI % messages.length];
    item.innerHTML = m.accent ? `${m.text} <span class="kf-red">✦</span>` : m.text;
    kf.appendChild(item);
    msgI++;
    setTimeout(() => item.remove(), 5000);
  }, 5000);
}

// ── GALLERY FILTERS ────────────────────────────────────────
function initGalleryFilters() {
  const el = document.getElementById('gallery-filters');
  if (!el) return;
  el.addEventListener('click', (e) => {
    const btn = e.target.closest('.gf-btn');
    if (!btn) return;
    document.querySelectorAll('.gf-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    buildGallery(currentFilter);
  });
}

// ── CONTACT FORM ───────────────────────────────────────────
function initContactForm() {
  document.querySelectorAll('.cf-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.cf-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });
  const btn = document.getElementById('deploy-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    btn.textContent = '✓ MESSAGE SENT';
    btn.style.background = '#2a6b3c';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = `<span class="btn-corner tl"></span><span class="btn-corner br"></span>SEND MESSAGE<svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>`;
      btn.style.background = ''; btn.disabled = false;
    }, 3000);
  });
}

// ── PROCESS LIGHTBOX ───────────────────────────────────────
function initProcLightbox() {
  const overlay = document.getElementById('proc-lightbox');
  const img     = document.getElementById('proc-lightbox-img');
  const label   = document.getElementById('proc-lightbox-label');
  const closeBtn= document.getElementById('proc-lightbox-close');
  if (!overlay) return;

  function openLightbox(src, alt) {
    img.src = src;
    img.alt = alt;
    label.textContent = alt;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Delegate clicks on process frame slots
  document.getElementById('process-list').addEventListener('click', (e) => {
    const slot = e.target.closest('.pf-slot');
    if (!slot) return;
    const slotImg = slot.querySelector('img');
    if (!slotImg) return;
    const lbl = slot.querySelector('.pf-slot-label');
    openLightbox(slotImg.src, lbl ? lbl.textContent : '');
  });

  closeBtn.addEventListener('click', closeLightbox);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeLightbox();
  });
}

// ── NAV INIT ───────────────────────────────────────────────
function initNav() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => goTo(item.dataset.section));
  });
  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => goTo(btn.dataset.goto));
  });
}

// ── MODAL INIT ─────────────────────────────────────────────
function initModal() {
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
  });
}

// ── KEYBOARD ───────────────────────────────────────────────
function initKeyboard() {
  const order = ['cover', 'toc', 'statement', 'modules', 'process', 'contact'];
  document.addEventListener('keydown', (e) => {
    if (document.getElementById('modal-overlay').classList.contains('open')) {
      if (e.key === 'Escape') closeModal();
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(order[(order.indexOf(currentSection) + 1) % order.length]);
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(order[(order.indexOf(currentSection) - 1 + order.length) % order.length]);
    }
  });
}

// ── INIT APP ───────────────────────────────────────────────
function initApp() {
  initCanvas();
  initNav();
  initModal();
  initProcLightbox();
  initGalleryFilters();
  initContactForm();
  initKeyboard();
  initShowcase();
  initCursorTrail();
  initKillfeed();
  buildTOC();
  buildProcess();
  buildStatementAvatar();
  buildGallery('all');
  const indicator = document.getElementById('nav-indicator');
  if (indicator) indicator.textContent = SECTION_LABELS['cover'];
  setTimeout(animateCounters, 300);
}

document.addEventListener('DOMContentLoaded', runBoot);
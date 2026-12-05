// Self-contained portfolio script: zero runtime network requests or external dependencies.
const rootEl = document.documentElement;
rootEl.classList.remove('no-js');
rootEl.classList.add('js-ready');

const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let currentLanguage = 'en';

// ── Theme toggle ─────────────────────────────────────────────────────────────
const themeToggle = document.getElementById('theme-toggle');
const themeMeta = document.getElementById('theme-color-meta');

let sspcReady = false;

function applyTheme(theme, persist) {
  const next = theme === 'dark' ? 'dark' : 'light';
  rootEl.dataset.theme = next;
  if (themeToggle) themeToggle.setAttribute('aria-pressed', String(next === 'dark'));
  if (themeMeta) themeMeta.setAttribute('content', next === 'dark' ? '#101715' : '#f6f5ef');
  if (persist) {
    try { localStorage.setItem('portfolio-theme', next); } catch { /* Optional */ }
  }
  if (sspcReady) drawSSPC();
}

applyTheme(rootEl.dataset.theme || 'light', false);
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    applyTheme(rootEl.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });
}

// ── Language toggle ──────────────────────────────────────────────────────────
const languageButtons = document.querySelectorAll('[data-language]');
const translatableElements = document.querySelectorAll('[data-i18n]');

function setLanguage(language) {
  if (!Object.hasOwn(content, language)) return;
  currentLanguage = language;
  const translations = content[language];
  translatableElements.forEach((element) => {
    const key = element.dataset.i18n;
    if (key in translations) element.innerHTML = translations[key];
  });
  rootEl.lang = language === 'zh' ? 'zh-CN' : 'en';
  document.title = language === 'zh'
    ? 'Matteo Jiahao Chen · 陈佳豪 — 研究、开源与简历'
    : 'Matteo Jiahao Chen — Research, Systems & Résumé';
  if (themeToggle && translations.themeToggleLabel) {
    themeToggle.setAttribute('aria-label', translations.themeToggleLabel);
  }
  languageButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  updateProofBenchmark(activeProofBench);
  try { localStorage.setItem('portfolio-language', language); } catch { /* Optional */ }
}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});

// ── Interactive Proof Feedback Benchmark Comparator ──────────────────────────
let activeProofBench = 'minif2f';
const proofBenchData = {
  minif2f: {
    main: '73.77%',
    vsEn: 'vs. 69.67%',
    vsZh: '对比 69.67%',
    labelKey: 'proofMinif2fLabel',
    topPct: 73.77,
    basePct: 69.67,
    topVal: '73.77%',
    baseVal: '69.67%',
  },
  putnam: {
    main: '42',
    vsEn: 'vs. 33 solved',
    vsZh: '对比 33 题',
    labelKey: 'proofPutnamLabel',
    topPct: 84,
    basePct: 66,
    topVal: '42',
    baseVal: '33',
  },
};

const proofTabs = document.querySelectorAll('[data-proof-bench]');
const proofMain = document.getElementById('proof-metric-main');
const proofVs = document.getElementById('proof-metric-vs');
const proofLabel = document.getElementById('proof-metric-label');
const proofBarTop = document.getElementById('proof-bar-top');
const proofBarBase = document.getElementById('proof-bar-base');
const proofValTop = document.getElementById('proof-val-top');
const proofValBase = document.getElementById('proof-val-base');

function updateProofBenchmark(benchKey) {
  const entry = proofBenchData[benchKey] || proofBenchData.minif2f;
  activeProofBench = benchKey in proofBenchData ? benchKey : 'minif2f';
  if (proofMain) proofMain.textContent = entry.main;
  if (proofVs) proofVs.textContent = currentLanguage === 'zh' ? entry.vsZh : entry.vsEn;
  if (proofLabel && content[currentLanguage] && content[currentLanguage][entry.labelKey]) {
    proofLabel.textContent = content[currentLanguage][entry.labelKey];
  }
  if (proofBarTop) proofBarTop.style.width = `${entry.topPct}%`;
  if (proofBarBase) proofBarBase.style.width = `${entry.basePct}%`;
  if (proofValTop) proofValTop.textContent = entry.topVal;
  if (proofValBase) proofValBase.textContent = entry.baseVal;
  proofTabs.forEach((tab) => {
    tab.setAttribute('aria-selected', String(tab.dataset.proofBench === activeProofBench));
  });
}

proofTabs.forEach((tab) => {
  tab.addEventListener('click', () => updateProofBenchmark(tab.dataset.proofBench));
});

// ── TimeColor interactive split comparison ───────────────────────────────────
const tcCompare = document.getElementById('timecolor-compare');
const tcSlider = document.getElementById('timecolor-slider');
if (tcCompare && tcSlider) {
  tcSlider.addEventListener('input', () => {
    tcCompare.style.setProperty('--split', `${tcSlider.value}%`);
  });
}

// ── Open Source category filter ──────────────────────────────────────────────
const ossFilters = document.querySelectorAll('[data-oss-filter]');
const ossCards = document.querySelectorAll('.oss-card');

ossFilters.forEach((button) => {
  button.addEventListener('click', () => {
    const selected = button.dataset.ossFilter;
    ossFilters.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    ossCards.forEach((card) => {
      const visible = selected === 'all' || card.dataset.category === selected;
      card.classList.toggle('is-hidden', !visible);
    });
  });
});

// ── Interactive 3D Sparse Semantic Point Cloud (SSPC) Canvas ─────────────────
const sspcCanvas = document.getElementById('sspc-canvas');
const sspcTaskButtons = document.querySelectorAll('[data-sspc-task]');
let sspcTask = 'all';
let yaw = 0.55;
let pitch = 0.34;
let dragging = false;
let lastPointerX = 0;
let lastPointerY = 0;

// Deterministic semantic point cloud representing a manipulation scene
const scenePoints = [];
(function buildScene() {
  // Tabletop lattice
  for (let gx = -3; gx <= 3; gx += 1) {
    for (let gz = -2; gz <= 2; gz += 1) {
      scenePoints.push({ x: gx * 0.42, y: -0.55, z: gz * 0.42, group: 'table', r: 1.5 });
    }
  }
  // Mug cluster (left-front)
  for (let i = 0; i < 18; i += 1) {
    const a = (i / 18) * Math.PI * 2;
    const h = -0.45 + (i % 4) * 0.14;
    scenePoints.push({
      x: -0.88 + Math.cos(a) * 0.22,
      y: h,
      z: 0.22 + Math.sin(a) * 0.22,
      group: 'mug',
      r: 2.4,
      anchor: i === 2 || i === 11,
      label: i === 2 ? 'mug.handle' : '',
      labelSide: 'left',
    });
  }
  // Stackable blocks cluster (right-mid)
  const blockCenters = [{ x: 0.82, y: -0.35, z: -0.18 }, { x: 0.78, y: 0.06, z: -0.15 }];
  blockCenters.forEach((c, bi) => {
    for (let dx = -1; dx <= 1; dx += 2) {
      for (let dz = -1; dz <= 1; dz += 2) {
        scenePoints.push({
          x: c.x + dx * 0.17,
          y: c.y,
          z: c.z + dz * 0.17,
          group: 'stack',
          r: 2.4,
          anchor: bi === 1 && dx === 1 && dz === 1,
          label: bi === 1 && dx === 1 && dz === 1 ? 'block.top' : '',
          labelSide: 'right',
        });
      }
    }
  });
  // Temporal trajectory waypoints
  for (let t = 0; t <= 7; t += 1) {
    const u = t / 7;
    scenePoints.push({
      x: -0.88 * (1 - u) + 0.04 * u,
      y: -0.08 + Math.sin(u * Math.PI) * 0.58,
      z: 0.22 * (1 - u) - 0.08 * u,
      group: 'mug',
      traj: 'mug',
      r: 2.1,
    });
    scenePoints.push({
      x: 0.04 * (1 - u) + 0.8 * u,
      y: -0.04 + Math.sin(u * Math.PI) * 0.56,
      z: 0.18 * (1 - u) - 0.16 * u,
      group: 'stack',
      traj: 'stack',
      r: 2.1,
    });
  }
})();

function project3D(p, w, h) {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  const x1 = p.x * cy - p.z * sy;
  const z1 = p.x * sy + p.z * cy;
  const y2 = p.y * cp - z1 * sp;
  const z2 = p.y * sp + z1 * cp;
  const depth = 3.2 + z2;
  const scale = (Math.min(w, h) * 1.48) / depth;
  return { sx: w * 0.5 + x1 * scale, sy: h * 0.55 - y2 * scale, depth, scale };
}

function drawSSPC() {
  if (!sspcCanvas) return;
  const ctx = sspcCanvas.getContext('2d');
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = sspcCanvas.getBoundingClientRect();
  const w = Math.max(260, Math.round(rect.width || 520));
  const h = Math.max(180, Math.round(rect.height || 215));
  if (sspcCanvas.width !== w * dpr || sspcCanvas.height !== h * dpr) {
    sspcCanvas.width = w * dpr;
    sspcCanvas.height = h * dpr;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const isDark = rootEl.dataset.theme === 'dark';

  ctx.clearRect(0, 0, w, h);

  const projected = scenePoints.map((p) => ({ p, ...project3D(p, w, h) }));

  // Subtle trajectory lines for mug & stack
  ['mug', 'stack'].forEach((trajName) => {
    const pts = projected.filter((item) => item.p.traj === trajName);
    const active = sspcTask === 'all' || sspcTask === trajName;
    ctx.beginPath();
    pts.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt.sx, pt.sy);
      else ctx.lineTo(pt.sx, pt.sy);
    });
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = active ? 1.4 : 0.8;
    ctx.strokeStyle = active
      ? (isDark ? 'rgba(217, 120, 82, 0.72)' : 'rgba(169, 79, 44, 0.65)')
      : (isDark ? 'rgba(147, 166, 158, 0.14)' : 'rgba(85, 100, 94, 0.14)');
    ctx.stroke();
    ctx.setLineDash([]);
  });

  // Sort back to front
  projected.sort((a, b) => b.depth - a.depth);

  projected.forEach(({ p, sx, sy, depth }) => {
    const depthAlpha = Math.max(0.28, Math.min(1, 2.8 / depth));
    const isTaskTarget = sspcTask === 'all' ? (p.group !== 'table') : (p.group === sspcTask);
    let color;
    let radius = p.r;

    if (p.group === 'table') {
      color = isDark ? `rgba(130, 155, 145, ${0.26 * depthAlpha})` : `rgba(85, 100, 94, ${0.25 * depthAlpha})`;
    } else if (isTaskTarget) {
      if (p.anchor || p.traj) {
        color = isDark ? `rgba(217, 120, 82, ${0.95 * depthAlpha})` : `rgba(169, 79, 44, ${0.92 * depthAlpha})`;
        radius = p.anchor ? 3.8 : 2.1;
      } else {
        color = isDark ? `rgba(220, 232, 226, ${0.88 * depthAlpha})` : `rgba(31, 57, 52, ${0.84 * depthAlpha})`;
      }
    } else {
      color = isDark ? `rgba(130, 155, 145, ${0.18 * depthAlpha})` : `rgba(85, 100, 94, ${0.18 * depthAlpha})`;
      radius = 1.6;
    }

    if (p.anchor && isTaskTarget) {
      ctx.beginPath();
      ctx.arc(sx, sy, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? 'rgba(217, 120, 82, 0.2)' : 'rgba(169, 79, 44, 0.16)';
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(sx, sy, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();

    if (p.label && isTaskTarget) {
      ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = isDark ? '#cfdcd6' : '#243631';
      if (p.labelSide === 'left') {
        ctx.textAlign = 'right';
        ctx.fillText(p.label, sx - 11, sy - 6);
        ctx.textAlign = 'left';
      } else {
        ctx.fillText(p.label, sx + 11, sy - 6);
      }
    }
  });
}

if (sspcCanvas) {
  sspcReady = true;
  sspcTaskButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      sspcTask = btn.dataset.sspcTask;
      sspcTaskButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      drawSSPC();
    });
  });

  sspcCanvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    sspcCanvas.setPointerCapture(e.pointerId);
  });
  sspcCanvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastPointerX;
    const dy = e.clientY - lastPointerY;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    yaw += dx * 0.008;
    pitch = Math.max(-0.55, Math.min(1.05, pitch + dy * 0.006));
    drawSSPC();
  });
  const endDrag = () => { dragging = false; };
  sspcCanvas.addEventListener('pointerup', endDrag);
  sspcCanvas.addEventListener('pointercancel', endDrag);

  window.addEventListener('resize', drawSSPC);
  drawSSPC();

  if (!prefersReducedMotion) {
    let rafId = 0;
    const tick = () => {
      if (!dragging) {
        yaw += 0.0022;
        drawSSPC();
      }
      rafId = window.requestAnimationFrame(tick);
    };
    const visObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        if (!rafId) rafId = window.requestAnimationFrame(tick);
      } else if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }, { threshold: 0.05 });
    visObserver.observe(sspcCanvas);
  }
}

// ── Scroll progress & section reveal ─────────────────────────────────────────
const progressBar = document.getElementById('scroll-progress-bar');
const navLinks = document.querySelectorAll('header nav a[href^="#"]');
const trackedSections = Array.from(navLinks)
  .map((link) => ({ link, el: document.querySelector(link.getAttribute('href')) }))
  .filter((item) => item.el);

function updateScrollUI() {
  if (progressBar) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(2)}%`;
  }
  const offset = window.scrollY + 140;
  let activeId = trackedSections[0]?.el.id;
  for (const item of trackedSections) {
    if (item.el.offsetTop <= offset) activeId = item.el.id;
  }
  trackedSections.forEach(({ link, el }) => {
    link.classList.toggle('is-active', el.id === activeId);
  });
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-animating');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -30px 0px', threshold: 0.04 });
  revealEls.forEach((el) => revealObserver.observe(el));
}

// Restore saved language preference
try {
  const savedLanguage = localStorage.getItem('portfolio-language');
  if (savedLanguage && Object.hasOwn(content, savedLanguage)) setLanguage(savedLanguage);
} catch { /* English default */ }

// ── Blob links for byte-exact PDF downloads from disk & preview ──────────────
document.querySelectorAll('[data-resume]').forEach((link) => {
  try {
    const bytes = Uint8Array.from(atob(link.href.split(',')[1]), (character) => character.charCodeAt(0));
    link.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  } catch { /* Embedded data URL fallback stays usable */ }
});

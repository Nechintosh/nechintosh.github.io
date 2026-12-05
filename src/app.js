// Self-contained portfolio script: tabs, EN/中文 switch, light/dark toggle, and PDF downloads.
const rootEl = document.documentElement;
rootEl.classList.remove('no-js');

// ── Tabs (hash-synced so #about, #cv, #projects, #notes are directly linkable) ──
const tabLinks = document.querySelectorAll('[data-tab]');
const tabPanels = document.querySelectorAll('[data-panel]');
const validTabs = new Set(Array.from(tabLinks, (el) => el.dataset.tab));

function setActiveTab(tabName, updateHash) {
  const next = validTabs.has(tabName) ? tabName : 'about';
  tabLinks.forEach((link) => {
    link.setAttribute('aria-selected', String(link.dataset.tab === next));
  });
  tabPanels.forEach((panel) => {
    const active = panel.dataset.panel === next;
    panel.hidden = !active;
    panel.classList.toggle('is-active', active);
  });
  if (updateHash) {
    try {
      const targetHash = next === 'about' ? '#about' : `#${next}`;
      if (window.location.hash !== targetHash) history.replaceState(null, '', targetHash);
    } catch { /* Optional */ }
  }
}

tabLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    setActiveTab(link.dataset.tab, true);
  });
});

window.addEventListener('hashchange', () => {
  const fromHash = window.location.hash.replace(/^#/, '');
  if (validTabs.has(fromHash)) setActiveTab(fromHash, false);
});

const initialHash = window.location.hash.replace(/^#/, '');
setActiveTab(validTabs.has(initialHash) ? initialHash : 'about', false);

// ── Theme toggle ─────────────────────────────────────────────────────────────
const themeToggle = document.getElementById('theme-toggle');
const themeMeta = document.getElementById('theme-color-meta');

function applyTheme(theme, persist) {
  const next = theme === 'dark' ? 'dark' : 'light';
  rootEl.dataset.theme = next;
  if (themeToggle) themeToggle.setAttribute('aria-pressed', String(next === 'dark'));
  if (themeMeta) themeMeta.setAttribute('content', next === 'dark' ? '#111112' : '#f7f7f8');
  if (persist) {
    try { localStorage.setItem('portfolio-theme', next); } catch { /* Optional */ }
  }
}

applyTheme(rootEl.dataset.theme || 'light', false);
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    applyTheme(rootEl.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });
}

// ── Bilingual EN / 中文 switcher ─────────────────────────────────────────────
const languageButtons = document.querySelectorAll('[data-language]');
const translatableElements = document.querySelectorAll('[data-i18n]');

function setLanguage(language) {
  if (!Object.hasOwn(content, language)) return;
  const translations = content[language];
  translatableElements.forEach((element) => {
    const key = element.dataset.i18n;
    if (key in translations) element.innerHTML = translations[key];
  });
  rootEl.lang = language === 'zh' ? 'zh-CN' : 'en';
  document.title = language === 'zh'
    ? 'Matteo Jiahao Chen · 陈佳豪'
    : 'Matteo Jiahao Chen';
  if (themeToggle && translations.themeToggleLabel) {
    themeToggle.setAttribute('aria-label', translations.themeToggleLabel);
  }
  languageButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  try { localStorage.setItem('portfolio-language', language); } catch { /* Optional */ }
}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.language));
});

try {
  const savedLanguage = localStorage.getItem('portfolio-language');
  if (savedLanguage && Object.hasOwn(content, savedLanguage)) setLanguage(savedLanguage);
} catch { /* English default */ }

// ── Click-to-copy WeChat ID ──────────────────────────────────────────────────
document.querySelectorAll('[data-copy]').forEach((button) => {
  let resetTimer = 0;
  const defaultSpan = button.querySelector('.copy-default');
  const doneSpan = button.querySelector('.copy-done');
  button.addEventListener('click', () => {
    const value = button.dataset.copy;
    const showCopied = () => {
      if (defaultSpan) defaultSpan.hidden = true;
      if (doneSpan) doneSpan.hidden = false;
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        if (defaultSpan) defaultSpan.hidden = false;
        if (doneSpan) doneSpan.hidden = true;
      }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(showCopied).catch(showCopied);
    } else {
      showCopied();
    }
  });
});

// ── Byte-exact PDF Blob downloads ────────────────────────────────────────────
document.querySelectorAll('[data-resume]').forEach((link) => {
  try {
    const bytes = Uint8Array.from(atob(link.href.split(',')[1]), (character) => character.charCodeAt(0));
    link.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  } catch { /* Embedded data URL remains usable */ }
});

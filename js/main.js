// ANTARES website — shared behaviour for every page:
// theme switch (auto / light / dark), mobile navigation, footer contacts.
// Adapted from js/main.js of the "Academic Group Website Template" (MIT).

(function () {
  const STORAGE_KEY = 'antares-theme';
  const MODES = ['auto', 'light', 'dark'];
  const ICONS = {
    auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"></path></svg>',
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"></path></svg>'
  };
  const LABELS = { auto: 'Auto', light: 'Light', dark: 'Dark' };

  function storedMode() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function saveMode(mode) {
    try { localStorage.setItem(STORAGE_KEY, mode); } catch (e) { /* storage unavailable: keep for this page only */ }
  }
  function currentMode() {
    const m = storedMode() || (window.SITE_CONFIG && window.SITE_CONFIG.defaultTheme) || 'auto';
    return MODES.includes(m) ? m : 'auto';
  }
  // 'auto' removes the attribute, so the CSS media query (prefers-color-scheme) decides.
  function applyMode(mode) {
    if (mode === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', mode);
  }
  function renderToggle(btn, mode) {
    btn.innerHTML = ICONS[mode] + '<span>' + LABELS[mode] + '</span>';
    btn.setAttribute('aria-label', 'Theme: ' + LABELS[mode] + '. Click to change (auto, light, dark).');
    btn.title = 'Theme: ' + LABELS[mode];
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Theme switch
    const btn = document.querySelector('.theme-toggle');
    let mode = currentMode();
    applyMode(mode);
    if (btn) {
      renderToggle(btn, mode);
      btn.addEventListener('click', function () {
        mode = MODES[(MODES.indexOf(mode) + 1) % MODES.length];
        saveMode(mode);
        applyMode(mode);
        renderToggle(btn, mode);
      });
    }

    // Mobile navigation (template behaviour)
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', function () {
        const open = navMenu.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    const cfg = window.SITE_CONFIG || {};

    // Contacts from config (footer and Join us page)
    document.querySelectorAll('[data-config]').forEach(function (el) {
      const key = el.getAttribute('data-config');
      const value = key === 'email' ? window.ui.email(cfg[key]) : cfg[key];
      if (!value) return;
      if (key === 'email') el.innerHTML = '<a href="mailto:' + window.ui.esc(value) + '">' + window.ui.esc(value) + '</a>';
      else if (key === 'linkedin') el.innerHTML = '<a href="' + window.ui.esc(value) + '">LinkedIn</a>';
      else el.textContent = value;
    });
    document.querySelectorAll('a[data-config-href]').forEach(function (a) {
      const hrefKey = a.getAttribute('data-config-href');
      const value = hrefKey === 'email' ? window.ui.email(cfg[hrefKey]) : cfg[hrefKey];
      if (value) {
        a.href = hrefKey === 'email' ? 'mailto:' + value : value;
        return;
      }
      // No address set in js/config.js (e.g. LinkedIn): remove the link instead of pointing nowhere.
      const parent = a.parentElement;
      a.remove();
      if (parent && parent.classList.contains('news-actions') && !parent.children.length) parent.remove();
    });

    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
  });
})();

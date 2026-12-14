// ANTARES website — loads the JSON files in /data and provides small HTML helpers.
// Adapted from js/data-manager.js of the "Academic Group Website Template" (MIT).
//
// Note: pages read data with fetch(), so open the site through a web server
// (e.g. `python3 -m http.server 8000`), not by double-clicking the HTML files.

class DataManager {
  constructor() {
    this.cache = {};
  }

  basePath() {
    return window.location.pathname.includes('/pages/') ? '../' : '';
  }

  async loadData(type) {
    if (this.cache[type]) return this.cache[type];
    const response = await fetch(`${this.basePath()}data/${type}.json`, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Failed to load ${type}.json (${response.status})`);
    this.cache[type] = await response.json();
    return this.cache[type];
  }

  // Image paths in the JSON files are relative to the site root (e.g. "assets/images/projects/aphrodite.jpg").
  asset(path) {
    if (!path) return '';
    return /^https?:\/\//.test(path) ? path : this.basePath() + path;
  }
}

window.dataManager = new DataManager();

// ---- Small rendering helpers shared by the page scripts ----
window.ui = {
  // Escape text before inserting it into HTML.
  esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  },
  isTodo(value) {
    return typeof value === 'string' && value.trim().startsWith('TODO');
  },
  // A missing value: a yellow marker while SITE_CONFIG.showTodos is true, nothing once it is false.
  todo(value) {
    const text = String(value).replace(/^TODO:?\s*/, '');
    return `<span class="todo">[TODO: ${window.ui.esc(text)}]</span>`;
  },
  // E-mail address stored as 'b64:<base64>' (see README.md): decoded only when the page is shown.
  // Plain addresses and TODO values are returned unchanged.
  email(value) {
    const v = String(value == null ? '' : value).trim();
    if (!v.startsWith('b64:')) return v;
    try { return atob(v.slice(4)); } catch (e) { return ''; }
  },
  // Text value: escaped, or a TODO marker.
  text(value) {
    if (value == null || value === '') return '';
    return window.ui.isTodo(value) ? window.ui.todo(value) : window.ui.esc(value);
  },
  // False for empty values, and for TODO values once showTodos is off (so empty rows and headings disappear).
  visible(value) {
    if (value == null || value === '') return false;
    return !(window.ui.isTodo(value) && !(window.SITE_CONFIG || {}).showTodos);
  },
  // Paragraphs from an array of strings.
  paragraphs(list) {
    return (list || []).filter(window.ui.visible).map((p) => `<p>${window.ui.text(p)}</p>`).join('');
  },
  // Bulleted list from an array of strings.
  list(items) {
    const shown = (items || []).filter(window.ui.visible);
    if (!shown.length) return '';
    return `<ul>${shown.map((i) => `<li>${window.ui.text(i)}</li>`).join('')}</ul>`;
  },
  showError(container, what) {
    if (container) container.innerHTML = `<div class="error-message">Unable to load ${what}. Please try again later.</div>`;
  },
  // For pages built from ?id= (project.html, facility.html): title, description and canonical link
  // of the item shown, so that search engines index each project or lab as its own page.
  setPageMeta({ title, description }) {
    const plain = (v) => (v && !window.ui.isTodo(v) ? String(v).trim() : '');
    const setMeta = (selector, attrName, attrValue, content) => {
      if (!content) return;
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };
    const t = plain(title);
    const d = plain(description);
    if (t) document.title = `${t} · ANTARES Research Group`;
    setMeta('meta[name="description"]', 'name', 'description', d);
    setMeta('meta[property="og:title"]', 'property', 'og:title', t && document.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', d);
    const site = String((window.SITE_CONFIG || {}).siteUrl || '').replace(/\/$/, '');
    const id = new URLSearchParams(window.location.search).get('id');
    if (!site || !id) return;
    const url = `${site}${window.location.pathname.replace(/^.*(\/pages\/[^/]+)$/, '$1')}?id=${encodeURIComponent(id)}`;
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', url);
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
  }
};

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
  }
};

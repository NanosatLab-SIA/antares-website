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
  // E-mail address stored as 'b64:<base64>' (see README.md): decoded only when the page is shown.
  // Plain addresses are returned unchanged.
  email(value) {
    const v = String(value == null ? '' : value).trim();
    if (!v.startsWith('b64:')) return v;
    try { return atob(v.slice(4)); } catch (e) { return ''; }
  },
  // Text value, escaped ('' for empty values).
  text(value) {
    return window.ui.visible(value) ? window.ui.esc(value) : '';
  },
  // False for empty values, so that empty rows and headings are not shown.
  visible(value) {
    return value != null && String(value).trim() !== '';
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
  // Photo or video, from a JSON item with "image" and/or "video" (see README.md, "Videos").
  // If "video" is set it wins: an MP4 with player controls, using "poster" (optional) as the still
  // frame shown before playback. Otherwise an <img> from "image". '' if neither is set.
  // "autoplay": true starts the video by itself, muted and in a loop (browsers only allow muted
  // autoplay); the controls stay, so visitors can pause it or turn the sound on. Visitors who asked
  // their system for reduced motion get the normal, non-autoplaying player.
  media(item, cls) {
    const m = item || {};
    const dm = window.dataManager;
    const esc = window.ui.esc;
    const klass = cls ? ` class="${esc(cls)}"` : '';
    if (window.ui.visible(m.video)) {
      const poster = window.ui.visible(m.poster) ? ` poster="${esc(dm.asset(m.poster))}"` : '';
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const play = m.autoplay === true && !reduceMotion ? ' autoplay muted loop preload="auto"' : ' preload="metadata"';
      return `<video${klass} controls playsinline${play}${poster} aria-label="${esc(m.alt)}">`
        + `<source src="${esc(dm.asset(m.video))}" type="video/mp4">`
        + `Your browser cannot play this video. <a href="${esc(dm.asset(m.video))}">Download it</a>.</video>`;
    }
    if (window.ui.visible(m.image)) return `<img${klass} src="${esc(dm.asset(m.image))}" alt="${esc(m.alt)}" loading="lazy">`;
    return '';
  },
  showError(container, what) {
    if (container) container.innerHTML = `<div class="error-message">Unable to load ${what}. Please try again later.</div>`;
  },
  // For pages built from ?id= (project.html, facility.html): title, description and canonical link
  // of the item shown, so that search engines index each project or lab as its own page.
  setPageMeta({ title, description }) {
    const plain = (v) => (window.ui.visible(v) ? String(v).trim() : '');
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

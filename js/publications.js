// Publications page (publications.json, format described in README.md).
// Each category is a collapsible section (closed at first). Each paper is shown as an IEEE reference;
// long author lists are cut to one line with a toggle. "Cite" copies the reference as IEEE text or BibTeX.
document.addEventListener('DOMContentLoaded', async function () {
  const box = document.getElementById('publications-container');
  const full = document.getElementById('full-lists');
  if (!box) return;
  const { esc, text, visible } = window.ui;

  // ---------- IEEE helpers ----------
  // "A. B, C. D, E. F" -> "A. B, C. D, and E. F"; two authors -> "A. B and C. D".
  function ieeeAuthors(authors) {
    const list = String(authors || '').split(/,\s*/).filter(Boolean);
    if (list.length <= 1) return list.join('');
    if (list.length === 2) return `${list[0]} and ${list[1]}`;
    return `${list.slice(0, -1).join(', ')}, and ${list[list.length - 1]}`;
  }
  // Split the venue into the journal/conference name (italic in IEEE) and the rest (vol., no., pp., year).
  function splitVenue(venue) {
    const v = String(venue || '').trim().replace(/\.$/, '');
    const m = v.match(/^(.*?)(, (?:vol\.|no\.|pp\.|p\.|Article|Early Access).*|, (?:19|20)\d\d)$/);
    return m ? { name: m[1], rest: m[2] } : { name: v, rest: '' };
  }
  function ieeeText(p) {
    const v = splitVenue(p.venue);
    const tail = p.doi ? `, doi: ${p.doi}.` : '.';
    return `${ieeeAuthors(p.authors)}, “${p.title},” ${v.name}${v.rest}${tail}`;
  }

  // ---------- BibTeX ----------
  const bibEsc = (s) => String(s || '').replace(/([&%#_$])/g, '\\$1');
  function bibtex(p) {
    const v = splitVenue(p.venue);
    const pick = (re) => { const m = String(p.venue).match(re); return m ? m[1].trim() : ''; };
    const year = pick(/((?:19|20)\d\d)\.?\s*$/);
    const volume = pick(/vol\. ([^,]+)/);
    const number = pick(/no\. ([^,]+)/);
    const pages = pick(/pp\. ([^,]+)/).replace(/[–—-]/g, '--');
    const isConf = /proceedings|conference|congress|workshop|symposium|lecture notes|conference record|transducers|microtas|advances in the astronautical/i.test(v.name);
    const first = String(p.authors || '').split(',')[0].trim().split(/\s+/).pop() || 'anon';
    const word = (String(p.title).match(/[A-Za-z]{4,}/) || ['paper'])[0];
    const key = `${first}${year}${word}`.normalize('NFD').replace(/[^A-Za-z0-9]/g, '').toLowerCase();
    const fields = [
      ['author', String(p.authors || '').split(/,\s*/).filter(Boolean).join(' and ')],
      ['title', `{${p.title}}`],
      [isConf ? 'booktitle' : 'journal', v.name],
      ['volume', volume],
      ['number', number],
      ['pages', pages],
      ['year', year],
      ['doi', p.doi],
    ].filter(([, val]) => val);
    const body = fields.map(([k, val]) => `  ${k} = {${k === 'title' ? val.replace(/([&%#_$])/g, '\\$1') : bibEsc(val)}}`).join(',\n');
    return `@${isConf ? 'inproceedings' : 'article'}{${key},\n${body}\n}`;
  }

  // ---------- Copy to clipboard ----------
  async function copy(textToCopy) {
    try {
      await navigator.clipboard.writeText(textToCopy);
      return true;
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = textToCopy;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    }
  }

  const chevron = '<svg class="chevron" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  try {
    const data = await window.dataManager.loadData('publications');
    if (full) {
      full.innerHTML = data.fullLists.filter((l) => visible(l.label) && visible(l.url)).map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join('');
    }

    const all = [];
    let n = 0;
    box.innerHTML = data.areas.map((a) => `
      <details class="pub-area">
        <summary class="pub-area-summary">
          <span class="pub-area-title">${esc(a.title)}</span>
          <span class="pub-area-count">${a.items.length}</span>
          ${chevron}
        </summary>
        <div class="publications-list">${a.items.map((p) => {
          const i = all.push(p) - 1;
          const v = splitVenue(p.venue);
          n += 1;
          return `
          <div class="card publication-item" data-pub="${i}">
            <div class="publication-number">[${n}]</div>
            <div class="publication-authors-row">
              <div class="publication-authors is-clamped" id="pub-authors-${i}">${esc(ieeeAuthors(p.authors))},</div>
              <button type="button" class="authors-toggle" aria-expanded="false" aria-controls="pub-authors-${i}" aria-label="Show all authors" hidden>${chevron}</button>
            </div>
            <div class="publication-title">“${text(p.title)},”</div>
            <div class="publication-venue"><em>${esc(v.name)}</em>${esc(v.rest)}.</div>
            <div class="publication-links">
              ${p.doi ? `<a class="pub-link" href="https://doi.org/${esc(p.doi)}" target="_blank" rel="noopener">DOI</a>`
                : p.url ? `<a class="pub-link" href="${esc(p.url)}" target="_blank" rel="noopener">Scopus</a>` : ''}
              <div class="cite">
                <button type="button" class="pub-link cite-button" aria-haspopup="true" aria-expanded="false">Cite</button>
                <div class="cite-menu" role="menu" hidden>
                  <button type="button" role="menuitem" data-format="ieee">Copy as text (IEEE)</button>
                  <button type="button" role="menuitem" data-format="bibtex">Copy as BibTeX</button>
                </div>
              </div>
            </div>
          </div>`;
        }).join('')}</div>
      </details>`).join('');

    // Show the author toggle only where the list is longer than one line.
    // Measured when a category opens (closed <details> content has no size) and on resize.
    function measure(scope) {
      scope.querySelectorAll('.publication-authors-row').forEach((row) => {
        const authors = row.querySelector('.publication-authors');
        const btn = row.querySelector('.authors-toggle');
        if (btn.getAttribute('aria-expanded') === 'true') return;
        btn.hidden = authors.scrollWidth <= authors.clientWidth + 1;
      });
    }
    box.querySelectorAll('details.pub-area').forEach((d) => {
      d.addEventListener('toggle', () => { if (d.open) measure(d); });
    });
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => box.querySelectorAll('details.pub-area[open]').forEach(measure), 150);
    });

    function closeMenus(except) {
      box.querySelectorAll('.cite-menu').forEach((m) => {
        if (m === except) return;
        m.hidden = true;
        m.previousElementSibling.setAttribute('aria-expanded', 'false');
      });
    }

    box.addEventListener('click', async (e) => {
      const toggle = e.target.closest('.authors-toggle');
      if (toggle) {
        const open = toggle.getAttribute('aria-expanded') !== 'true';
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Show fewer authors' : 'Show all authors');
        toggle.previousElementSibling.classList.toggle('is-clamped', !open);
        return;
      }
      const citeBtn = e.target.closest('.cite-button');
      if (citeBtn) {
        const menu = citeBtn.nextElementSibling;
        const willOpen = menu.hidden;
        closeMenus(menu);
        menu.hidden = !willOpen;
        citeBtn.setAttribute('aria-expanded', String(willOpen));
        if (willOpen) menu.querySelector('button').focus();
        return;
      }
      const option = e.target.closest('.cite-menu [data-format]');
      if (option) {
        const p = all[Number(option.closest('[data-pub]').dataset.pub)];
        const ok = await copy(option.dataset.format === 'bibtex' ? bibtex(p) : ieeeText(p));
        const menu = option.closest('.cite-menu');
        const btn = menu.previousElementSibling;
        menu.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = ok ? 'Copied ✓' : 'Copy failed';
        btn.focus();
        setTimeout(() => { btn.textContent = 'Cite'; }, 1800);
      }
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.cite')) closeMenus(); });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const open = box.querySelector('.cite-menu:not([hidden])');
      if (open) { closeMenus(); open.previousElementSibling.focus(); }
    });
  } catch (e) {
    window.ui.showError(box, 'publications');
  }
});

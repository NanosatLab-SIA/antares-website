// Publications page (publications.json). Item layout from the template's publications page.
document.addEventListener('DOMContentLoaded', async function () {
  const box = document.getElementById('publications-container');
  const full = document.getElementById('full-lists');
  if (!box) return;
  const { esc, text, isTodo } = window.ui;
  try {
    const data = await window.dataManager.loadData('publications');
    if (full) {
      full.innerHTML = data.fullLists.map((l) => isTodo(l.label) ? `<li>${text(l.label)}</li>` : `<li><a href="${esc(l.url)}">${esc(l.label)}</a></li>`).join('');
    }
    box.innerHTML = data.areas.map((a) => `
      <div class="section-header" style="margin-top:36px"><h2 class="section-title">${esc(a.title)}</h2></div>
      <div class="publications-list">${a.items.map((p) => `
        <div class="card publication-item">
          <div class="publication-title">${text(p.title)}</div>
          <div class="publication-authors">${text(p.authors)}</div>
          <div class="publication-venue">${text(p.venue)}</div>
          ${p.doi ? `<div class="publication-links"><a class="pub-link" href="https://doi.org/${esc(p.doi)}">DOI</a></div>`
            : p.url ? `<div class="publication-links"><a class="pub-link" href="${esc(p.url)}">Scopus</a></div>` : ''}
        </div>`).join('')}</div>`).join('');
  } catch (e) {
    window.ui.showError(box, 'publications');
  }
});

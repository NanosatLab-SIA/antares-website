// Single lab page: pages/facility.html?id=<id> (facilities.json, projects.json for related projects).
document.addEventListener('DOMContentLoaded', async function () {
  const root = document.getElementById('facility-root');
  if (!root) return;
  const { esc, text, paragraphs, list, visible } = window.ui;
  const dm = window.dataManager;
  const id = new URLSearchParams(window.location.search).get('id');
  try {
    const data = await dm.loadData('facilities');
    const f = data.facilities.find((x) => x.id === id);
    if (!f) {
      root.innerHTML = '<div class="container"><p class="error-message">Laboratory not found. <a href="facilities.html">Back to facilities</a></p></div>';
      return;
    }
    window.ui.setPageMeta({ title: f.name, description: f.summary });
    let projects = [];
    try { projects = (await dm.loadData('projects')).projects; } catch (e) { /* related projects are optional */ }
    const related = (f.relatedProjects || []).map((pid) => projects.find((p) => p.id === pid)).filter(Boolean)
      .map((p) => `<a class="card related-card" href="project.html?id=${esc(p.id)}"><div class="card-title">${esc(p.title)}</div><div class="card-text">${text(p.tagline)}</div></a>`).join('');
    const relatedTodo = visible(f._todo_related) ? `<p class="card-text">${text(f._todo_related)}</p>` : '';
    const section = (title, html) => html ? `<section class="detail-section prose"><h2>${title}</h2>${html}</section>` : '';
    const gallery = (f.gallery || []).length ? `<div class="gallery-grid gallery-grid-2">${f.gallery.map((g) => `
      <figure class="gallery-item"><a href="${esc(dm.asset(g.image))}"><img src="${esc(dm.asset(g.image))}" alt="${esc(g.alt)}" loading="lazy"></a>
      ${visible(g.caption) ? `<figcaption>${text(g.caption)}</figcaption>` : ''}</figure>`).join('')}</div>` : '';
    const email = window.ui.email((window.SITE_CONFIG || {}).email);

    root.innerHTML = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="facilities.html">Facilities</a> / ${esc(f.name)}</nav>
        <header class="page-header" style="padding-top:18px">
          <h1 class="page-title">${esc(f.name)}</h1>
          ${f.fullName ? `<div class="page-subtitle" style="font-size:15px">${text(f.fullName)}</div>` : ''}
          <p class="lead" style="margin-top:12px">${text(f.summary)}</p>
        </header>
        <div class="detail-layout">
          <div>
            ${f.image ? `<img class="detail-cover" src="${esc(dm.asset(f.image))}" alt="${esc(f.name)}">
            <div class="detail-caption">${text(f.imageCaption)}</div>` : ''}
            ${section('About the lab', paragraphs(f.overview))}
            ${section('Activities', list(f.activities))}
            ${section('Equipment', list(f.equipment))}
            ${section('Gallery', gallery)}
            ${section('Related projects', (related ? `<div class="related-grid">${related}</div>` : '') + relatedTodo)}
          </div>
          <aside class="card facts">
            ${f.logo ? `<img class="facts-logo" src="${esc(dm.asset(f.logo))}" alt="${esc(f.name)} logo">` : ''}
            <div class="fact"><div class="fact-label">Location</div><div class="fact-value">${text(f.location)}</div></div>
            ${email && !String(email).startsWith('TODO') ? `<div class="fact"><div class="fact-label">Contact</div><div class="fact-value"><a href="mailto:${esc(email)}">${esc(email)}</a></div></div>` : ''}
            <div class="fact" style="border:0"><a href="facilities.html">All facilities →</a></div>
          </aside>
        </div>
      </div>`;
  } catch (e) {
    window.ui.showError(root, 'this laboratory');
  }
});

// Single project page: pages/project.html?id=<id> (projects.json).
document.addEventListener('DOMContentLoaded', async function () {
  const root = document.getElementById('project-root');
  if (!root) return;
  const { esc, text, paragraphs, list, visible } = window.ui;
  const dm = window.dataManager;
  const id = new URLSearchParams(window.location.search).get('id');
  try {
    const data = await dm.loadData('projects');
    const p = data.projects.find((x) => x.id === id);
    if (!p) {
      root.innerHTML = '<div class="container"><p class="error-message">Project not found. <a href="projects.html">Back to projects</a></p></div>';
      return;
    }
    window.ui.setPageMeta({ title: p.title, description: p.summary || p.tagline });
    const fact = (label, raw, html) => visible(raw) ? `<div class="fact"><div class="fact-label">${label}</div><div class="fact-value">${html || text(raw)}</div></div>` : '';
    const partners = (p.partners || []).filter(visible).map(text).join(' · ');
    const links = Object.entries(p.links || {}).filter(([, v]) => visible(v))
      .map(([k, v]) => `<a href="${esc(v)}">${esc(k.charAt(0).toUpperCase() + k.slice(1))}</a>`).join('');
    const section = (title, html) => html ? `<section class="detail-section prose"><h2>${title}</h2>${html}</section>` : '';
    const tl = (p.timeline || []).filter((t) => visible(t.text));
    const timeline = tl.length ? `<div style="border-top:1px solid var(--line)">${tl.map((t) => `<div class="timeline-row"><div class="timeline-year">${text(t.year)}</div><div>${text(t.text)}</div></div>`).join('')}</div>` : '';
    // Gallery items: { "image": ... } for a photo, or { "video": ..., "poster": ... } for an MP4.
    const gallery = (p.gallery || []).length ? `<div class="gallery-grid">${p.gallery.map((g) => window.ui.media(g)).join('')}</div>` : '';
    const related = (p.related || []).map((rid) => data.projects.find((x) => x.id === rid)).filter(Boolean)
      .map((r) => `<a class="card related-card" href="project.html?id=${esc(r.id)}"><div class="card-title">${esc(r.title)}</div><div class="card-text">${text(r.tagline)}</div></a>`).join('');

    root.innerHTML = `
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="projects.html">Projects</a> / ${esc(p.title)}</nav>
        <header class="page-header" style="padding-top:18px">
          <h1 class="page-title">${esc(p.title)}</h1>
          ${visible(p.fullName) ? `<div class="page-subtitle" style="font-size:15px">${text(p.fullName)}</div>` : ''}
          ${visible(p.tagline) ? `<p class="lead" style="margin-top:12px">${text(p.tagline)}</p>` : ''}
        </header>
        <div class="detail-layout">
          <div>
            ${window.ui.media({ image: p.image, video: p.video, poster: p.videoPoster, autoplay: p.videoAutoplay, alt: p.title }, 'detail-cover')}
            ${visible(p.imageCaption) ? `<div class="detail-caption">${text(p.imageCaption)}</div>` : ''}
            ${section('Overview', paragraphs(p.overview))}
            ${section('Our contribution', list(p.contribution))}
            ${section('Results', paragraphs(p.results))}
            ${section('Timeline', timeline)}
            ${section('Gallery', gallery)}
            ${section('Publications', list(p.publications))}
            ${p.fundingLogo ? `<img class="funding-logo" src="${esc(dm.asset(p.fundingLogo))}" alt="Funded by the European Union">` : ''}
            ${visible(p.acknowledgement) ? `<p class="card-text">${text(p.acknowledgement)}</p>` : ''}
          </div>
          <aside class="card facts">
            ${p.logo ? `<img class="facts-logo" src="${esc(dm.asset(p.logo))}" alt="${esc(p.title)} logo">` : ''}
            ${fact('Status', p.statusLabel, `<span class="status-pill">${text(p.statusLabel)}</span>`)}
            ${fact('Funding', p.funding)}
            ${fact('Lead', p.lead)}
            ${fact('ANTARES role', p.role)}
            ${fact('Partners', partners, partners)}
            ${fact('Crew', p.crew)}
            ${fact('Period', p.period)}
            ${fact('Agreement', p.agreement)}
            ${links ? `<div class="fact" style="border:0;display:flex;flex-direction:column;gap:6px">${links}</div>` : ''}
          </aside>
        </div>
      </div>
      ${related ? `<section class="section"><div class="container"><h2 style="font-size:22px;margin-bottom:20px">Related projects</h2><div class="related-grid">${related}</div></div></section>` : ''}`;
  } catch (e) {
    window.ui.showError(root, 'this project');
  }
});

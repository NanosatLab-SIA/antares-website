// Projects list (projects.json). Card layout from the template's projects page.
document.addEventListener('DOMContentLoaded', async function () {
  const container = document.getElementById('projects-list');
  const earlier = document.getElementById('earlier-list');
  if (!container) return;
  const { esc, text, isTodo } = window.ui;
  const dm = window.dataManager;
  try {
    const data = await dm.loadData('projects');
    container.innerHTML = data.projects.map((p) => `
      <article class="card project-card">
        <a class="project-image${p.logo ? ' is-logo' : ''}" href="project.html?id=${esc(p.id)}"><img src="${esc(dm.asset(p.logo || p.image))}" alt="${esc(p.title)} ${p.logo ? 'logo' : ''}" loading="lazy"></a>
        <div class="project-body">
          <h2 class="project-title"><a href="project.html?id=${esc(p.id)}">${esc(p.title)}</a></h2>
          ${p.fullName ? `<div class="project-fullname">${text(p.fullName)}</div>` : ''}
          <div class="project-meta">${text(p.funding)} · ${text(p.role)}</div>
          <div class="project-status">${text(p.statusLabel)}</div>
          <p class="project-description">${text(p.summary)}</p>
          <div class="project-links"><a class="project-link" href="project.html?id=${esc(p.id)}">Project page</a></div>
        </div>
      </article>`).join('');
    if (earlier) {
      earlier.innerHTML = data.earlier.map((e) => `
        <li><strong>${esc(e.title)}</strong> — ${text(e.description)} <span class="project-meta">(${text(e.details)})</span></li>`).join('');
    }
  } catch (e) {
    window.ui.showError(container, 'projects');
  }
});

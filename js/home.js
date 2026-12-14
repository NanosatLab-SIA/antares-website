// Home page: milestones (highlights.json). News are on LinkedIn.
document.addEventListener('DOMContentLoaded', async function () {
  const list = document.getElementById('highlights-list');
  if (!list) return;
  const { esc, text } = window.ui;
  try {
    const data = await window.dataManager.loadData('highlights');
    list.innerHTML = data.highlights.map((h) => `
      <div class="news-item">
        <div class="news-date">${text(h.year)}</div>
        <div>
          <div class="news-title">${h.projectId ? `<a href="pages/project.html?id=${esc(h.projectId)}">${esc(h.title)}</a>` : esc(h.title)}</div>
          <div class="news-content">${text(h.text)}</div>
        </div>
      </div>`).join('');
  } catch (e) {
    window.ui.showError(list, 'highlights');
  }

  // Project logos (projects with their own logo; PLEIADES shares the PLEIADES Lab logo and is left out here).
  const logos = document.getElementById('project-logos');
  if (logos) {
    try {
      const data = await window.dataManager.loadData('projects');
      logos.innerHTML = data.projects.filter((p) => p.logo && !p.logo.includes('pleiades-lab'))
        .map((p) => `<a class="logo-tile" href="pages/project.html?id=${esc(p.id)}" title="${esc(p.title)}"><img src="${esc(p.logo)}" alt="${esc(p.title)} logo" loading="lazy"></a>`).join('');
    } catch (e) {
      window.ui.showError(logos, 'projects');
    }
  }
});

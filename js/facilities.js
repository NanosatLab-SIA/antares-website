// Facilities list (facilities.json): one card per lab, linking to pages/facility.html?id=<id>.
document.addEventListener('DOMContentLoaded', async function () {
  const box = document.getElementById('facilities-list');
  if (!box) return;
  const { esc, text } = window.ui;
  const dm = window.dataManager;
  try {
    const data = await dm.loadData('facilities');
    box.innerHTML = data.facilities.map((f) => `
      <article class="card project-card">
        <a class="project-image${f.logo ? ' is-logo' : ''}" href="facility.html?id=${esc(f.id)}"><img src="${esc(dm.asset(f.logo || f.image))}" alt="${esc(f.name)}${f.logo ? ' logo' : ''}" loading="lazy"></a>
        <div class="project-body">
          <h2 class="project-title"><a href="facility.html?id=${esc(f.id)}">${esc(f.name)}</a></h2>
          ${f.fullName ? `<div class="project-fullname">${text(f.fullName)}</div>` : ''}
          <p class="project-description">${text(f.summary)}</p>
          <div class="project-links"><a class="project-link" href="facility.html?id=${esc(f.id)}">Lab page and gallery</a></div>
        </div>
      </article>`).join('');
  } catch (e) {
    window.ui.showError(box, 'facilities');
  }
});

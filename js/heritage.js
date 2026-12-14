// Flight heritage page (heritage.json).
document.addEventListener('DOMContentLoaded', async function () {
  const box = document.getElementById('missions');
  const next = document.getElementById('next-missions');
  if (!box) return;
  const { esc, text } = window.ui;
  try {
    const data = await window.dataManager.loadData('heritage');
    box.innerHTML = data.missions.map((m) => `
      <div class="mission">
        <div class="mission-year">${esc(m.year)}</div>
        ${m.logo ? `<img class="mission-logo" src="${window.dataManager.asset(m.logo)}" alt="${esc(m.name)} logo" loading="lazy">` : '<div class="mission-logo" aria-hidden="true"></div>'}
        <div style="flex:1 1 auto;min-width:0">
          <h2 class="mission-name">${m.projectId ? `<a href="project.html?id=${esc(m.projectId)}">${esc(m.name)}</a>` : esc(m.name)}</h2>
          <div class="mission-type">${text(m.type)}</div>
          <p class="card-text" style="margin-top:6px">${text(m.contribution)}</p>
          ${m.note ? `<p class="card-text">${text(m.note)}</p>` : ''}
        </div>
      </div>`).join('');
    if (next) {
      next.innerHTML = data.next.map((n) => `
        <a class="card related-card" href="project.html?id=${esc(n.projectId)}"><div class="card-title">${esc(n.name)}</div><div class="card-text">${text(n.text)}</div></a>`).join('');
    }
  } catch (e) {
    window.ui.showError(box, 'missions');
  }
});

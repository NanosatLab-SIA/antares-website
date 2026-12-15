// People page (people.json). Card layout from the template's people page.
document.addEventListener('DOMContentLoaded', async function () {
  const leaderBox = document.getElementById('leader-container');
  const groupsBox = document.getElementById('groups-container');
  if (!leaderBox) return;
  const { esc, text, visible } = window.ui;
  const dm = window.dataManager;
  const linkButtons = (links, cls) => Object.entries(links || {}).filter(([, v]) => visible(v))
    .map(([k, v]) => `<a class="${cls}" href="${esc(v)}" target="_blank" rel="noopener">${esc(k)}</a>`).join('');
  try {
    const data = await dm.loadData('people');
    const L = data.leader;
    const leaderEmail = visible(L.email) ? `<a class="person-link" href="mailto:${esc(window.ui.email(L.email))}">E-mail</a>` : '';
    leaderBox.innerHTML = `
      <div class="card leader-card">
        <img src="${esc(dm.asset(L.image))}" alt="${esc(L.name)}">
        <div style="flex:1 1 420px;min-width:0">
          <div class="leader-name">${esc(L.name)}</div>
          <div class="person-title">${text(L.title)}</div>
          <div class="card-text">${text(L.affiliation)}</div>
          <p class="card-text" style="margin:10px 0 12px">${text(L.bio)}</p>
          <div class="person-links">${linkButtons(L.links, 'person-link')} ${leaderEmail}</div>
        </div>
      </div>`;
    groupsBox.innerHTML = data.groups.filter((g) => g.members.length).map((g) => `
      <div class="section-header"><h2 class="section-title">${esc(g.title)}</h2></div>
      <div class="people-grid">${g.members.map((m) => `
        <div class="card person-card">
          <div class="person-photo"><img src="${esc(dm.asset(m.image))}" alt="${esc(m.name)}"></div>
          <div class="person-name">${text(m.name)}</div>
          <div class="person-title">${String(m.role || '').split('·').map((r) => r.trim()).filter(visible).map((r) => `<span class="person-role">${esc(r)}</span>`).join('')}</div>
          ${visible(m.interests) ? `<div class="person-interests">${text(m.interests)}</div>` : ''}
          <div class="person-links">${linkButtons(m.links, 'person-link')}${visible(m.email) ? `<a class="person-link" href="mailto:${esc(window.ui.email(m.email))}">E-mail</a>` : ''}</div>
        </div>`).join('')}</div>`).join('');
  } catch (e) {
    window.ui.showError(leaderBox, 'people');
  }
});

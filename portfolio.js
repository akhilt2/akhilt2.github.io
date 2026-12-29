(() => {
  const controls = document.querySelector('[data-filter-bar]');
  const list = document.getElementById('project-list');
  const status = document.getElementById('filter-status');
  if (!controls || !list || !status) return;
  const buttons = [...controls.querySelectorAll('[data-filter]')];
  const cards = [...list.querySelectorAll('[data-kind]')];
  const setFilter = kind => {
    let shown = 0;
    cards.forEach(card => {
      const matches = kind === 'all' || card.dataset.kind === kind;
      card.hidden = !matches;
      if (matches) shown++;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === kind)));
    status.textContent = shown + (shown === 1 ? ' project shown.' : ' projects shown.');
  };
  controls.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (button && controls.contains(button)) setFilter(button.dataset.filter);
  });
  controls.hidden = false;
})();

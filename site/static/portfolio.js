(() => {
  'use strict';
  const root = document.documentElement;
  const theme = document.getElementById('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = null;
  try {
    const stored = localStorage.getItem('portfolio-theme');
    if (stored === 'light' || stored === 'dark') preference = stored;
  } catch (_) {}
  const applyTheme = () => {
    const dark = preference ? preference === 'dark' : prefersDark.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
    theme.setAttribute('aria-label', label);
    theme.title = label;
    theme.innerHTML = dark
      ? '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14A8.7 8.7 0 0 1 10 3.5 8.8 8.8 0 1 0 20.5 14Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    document.querySelectorAll('meta[name="theme-color"]').forEach(meta => { meta.content = dark ? '#000000' : '#ffffff'; });
  };
  if (theme) {
    applyTheme();
    theme.hidden = false;
    theme.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('portfolio-theme', preference); } catch (_) {}
      applyTheme();
    });
    if (prefersDark.addEventListener) prefersDark.addEventListener('change', () => { if (!preference) applyTheme(); });
  }
  const menu = document.querySelector('.mobile-menu');
  if (menu) {
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
    document.addEventListener('click', e => {
      if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    menu.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => { menu.open = false; }));
  }
  const controls = document.getElementById('project-controls');
  const query = document.getElementById('project-search');
  const count = document.getElementById('project-count');
  const empty = document.getElementById('no-results');
  const clear = document.getElementById('clear-filters');
  const projects = [...document.querySelectorAll('#project-list [data-kind]')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  let category = 'all';
  if (controls && query && count && empty && clear) {
    const searchable = new Map(projects.map(project => [project, project.textContent.toLowerCase()]));
    const updateProjects = () => {
      const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let visible = 0;
      for (const project of projects) {
        const match = (category === 'all' || project.dataset.kind.split(' ').includes(category))
          && terms.every(term => searchable.get(project).includes(term));
        project.hidden = !match;
        if (match) visible += 1;
      }
      for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.filter === category));
      count.textContent = 'Showing ' + visible + ' of ' + projects.length + ' entries';
      empty.hidden = visible !== 0;
    };
    controls.hidden = false;
    count.hidden = false;
    for (const button of filters) button.addEventListener('click', () => { category = button.dataset.filter; updateProjects(); });
    query.addEventListener('input', updateProjects);
    clear.addEventListener('click', () => { category = 'all'; query.value = ''; updateProjects(); query.focus(); });
    const linkedProject = () => {
      const linked = projects.find(p => '#' + p.id === location.hash);
      if (linked && linked.hidden) {
        category = 'all'; query.value = ''; updateProjects();
        linked.scrollIntoView({ block: 'start' });
      }
    };
    window.addEventListener('hashchange', linkedProject);
    updateProjects();
  }
  const article = document.querySelector('[data-reading]');
  const bar = document.getElementById('reading-progress');
  if (article && bar) {
    bar.hidden = false;
    let queued = false;
    const updateProgress = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      bar.firstElementChild.style.width = (Math.min(1, Math.max(0, scrollY / max)) * 100) + '%';
      queued = false;
    };
    const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(updateProgress); } };
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    updateProgress();
  }
  document.querySelectorAll('[data-copy-link]').forEach(button => {
    if (!navigator.clipboard || !navigator.clipboard.writeText) return;
    button.hidden = false;
    button.addEventListener('click', async () => {
      const status = document.querySelector('[data-copy-status]');
      try {
        await navigator.clipboard.writeText(location.href);
        button.textContent = 'Link copied';
        if (status) status.textContent = 'Page link copied.';
      } catch (_) {
        button.textContent = 'Copy from address bar';
        if (status) status.textContent = 'Copy the page address from your browser address bar.';
      }
    });
  });
})();

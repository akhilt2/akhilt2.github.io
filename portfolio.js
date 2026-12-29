(() => {
  'use strict';
  const root = document.documentElement;
  const theme = document.getElementById('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = null;
  try {
    const stored = localStorage.getItem('portfolio-theme');
    if (stored === 'light' || stored === 'dark') preference = stored;
  } catch (_) { /* private browsing may disable storage */ }
  const applyTheme = () => {
    const dark = preference ? preference === 'dark' : prefersDark.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
    theme.setAttribute('aria-label', label);
    theme.title = label;
    theme.innerHTML = dark
      ? '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14A8.7 8.7 0 0 1 10 3.5 8.8 8.8 0 1 0 20.5 14Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#171c1a' : '#fbfaf8';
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

  const controls = document.getElementById('project-controls');
  const query = document.getElementById('project-search');
  const count = document.getElementById('project-count');
  const empty = document.getElementById('no-results');
  const clear = document.getElementById('clear-filters');
  const projects = [...document.querySelectorAll('.project[data-kind]')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  let category = 'all';
  const searchable = new Map(projects.map(project => [project, project.textContent.toLowerCase()]));
  const updateProjects = () => {
    const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const project of projects) {
      const discipline = category === 'all' || project.dataset.kind.split(' ').includes(category);
      const match = discipline && terms.every(term => searchable.get(project).includes(term));
      project.hidden = !match;
      if (match) visible += 1;
    }
    for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    count.textContent = visible + ' of ' + projects.length + ' projects';
    empty.hidden = visible !== 0;
  };
  if (controls && query && count && empty && clear) {
    controls.hidden = false;
    count.hidden = false;
    for (const button of filters) button.addEventListener('click', () => { category = button.dataset.filter; updateProjects(); });
    query.addEventListener('input', updateProjects);
    clear.addEventListener('click', () => { category = 'all'; query.value = ''; updateProjects(); query.focus(); });
    updateProjects();
    // Stable project URLs work even if a previously selected filter hid the project.
    const openLinkedProject = () => {
      const linked = projects.find(project => '#' + project.id === location.hash);
      if (linked) {
        if (linked.hidden) { category = 'all'; query.value = ''; updateProjects(); }
        linked.querySelector('details').open = true;
        if (document.readyState === 'complete') linked.scrollIntoView({ block: 'start' });
      }
    };
    window.addEventListener('hashchange', openLinkedProject);
    // A second click on an unchanged permalink must still reopen a closed case.
    for (const project of projects) {
      const title = project.querySelector('.project-title');
      if (title) title.addEventListener('click', () => {
        if (location.hash === title.hash) openLinkedProject();
      });
    }
    openLinkedProject();
  }

  // Keep navigation contextual without replacing normal, copyable anchor links.
  const links = [...document.querySelectorAll('nav a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
  const syncNav = () => {
    const headerHeight = document.querySelector('.site-header').getBoundingClientRect().height;
    const scrollPadding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const threshold = Math.max(headerHeight, scrollPadding) + 12;
    let active = '';
    for (const section of sections) if (section.getBoundingClientRect().top <= threshold) active = section.id;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3 && window.scrollY > 0) active = 'contact';
    for (const link of links) {
      if (link.hash === '#' + active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  let queued = false;
  const scheduleNav = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; syncNav(); });
  };
  window.addEventListener('scroll', scheduleNav, { passive: true });
  window.addEventListener('resize', scheduleNav);
  syncNav();
})();

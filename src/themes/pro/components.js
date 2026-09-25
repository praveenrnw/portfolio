/* ═══════════════════════════════════════════════════════
   Pro — story-led professional theme
   Hero → Impact → Story → Case studies → Experience →
   Skills → Playground → Contact
   ═══════════════════════════════════════════════════════ */

const create = (tag, cls, attrs = {}) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
};

const text = (tag, cls, value, attrs) => {
  const el = create(tag, cls, attrs);
  el.textContent = value || '';
  return el;
};

// section wrapper with an eyebrow label and heading
const section = (id, eyebrow, heading) => {
  const el = create('section', `pro-section pro-sec-${id}`, { id, 'aria-labelledby': `${id}-heading` });
  const head = create('div', 'pro-section-head');
  head.appendChild(text('p', 'pro-eyebrow', eyebrow));
  head.appendChild(text('h2', 'pro-h2', heading, { id: `${id}-heading` }));
  el.appendChild(head);
  return el;
};

const externalLink = (href, label, cls) => {
  const a = text('a', cls, label, { href, target: '_blank', rel: 'noopener' });
  return a;
};

// Renderer calls these in order, passing the full data object to each.
export const sectionOrder = [
  'renderNav',
  'renderHero',
  'renderImpact',
  'renderStory',
  'renderCaseStudies',
  'renderExperience',
  'renderSkills',
  'renderPlayground',
  'renderContact'
];

/* ── Nav ── */
export function renderNav(data) {
  const nav = create('nav', 'pro-nav', { 'aria-label': 'Primary' });
  const brand = text('a', 'pro-brand', data.hero.name, { href: '#top' });

  const menu = create('ul', 'pro-nav-links', { id: 'pro-nav-links' });
  [['Work', '#work'], ['Story', '#story'], ['Experience', '#experience'], ['Playground', '#play'], ['Contact', '#contact']]
    .forEach(([label, href]) => {
      const li = create('li');
      li.appendChild(text('a', '', label, { href }));
      menu.appendChild(li);
    });

  const toggle = create('button', 'pro-nav-toggle', {
    type: 'button',
    'aria-label': 'Open menu',
    'aria-expanded': 'false',
    'aria-controls': 'pro-nav-links'
  });
  toggle.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });

  nav.appendChild(brand);
  nav.appendChild(menu);
  if (data.links && data.links.resume) {
    nav.appendChild(text('a', 'pro-btn pro-btn-solid pro-nav-cta', 'Resume', { href: data.links.resume, download: '' }));
  }
  nav.appendChild(toggle);
  return nav;
}

/* ── Hero ── */
export function renderHero(data) {
  const hero = data.hero || {};
  const el = create('section', 'pro-hero', { id: 'top', 'aria-label': 'Introduction' });

  const copy = create('div', 'pro-hero-copy');
  copy.appendChild(text('p', 'pro-eyebrow', hero.title));
  copy.appendChild(text('h1', 'pro-h1', hero.headline));
  copy.appendChild(text('p', 'pro-lede', hero.tagline));

  const ctas = create('div', 'pro-cta-row');
  ctas.appendChild(text('a', 'pro-btn pro-btn-solid', 'View case studies', { href: '#work' }));
  ctas.appendChild(text('a', 'pro-btn pro-btn-outline', 'Get in touch', { href: '#contact' }));
  copy.appendChild(ctas);

  el.appendChild(copy);
  return el;
}

/* ── Impact strip ── */
export function renderImpact(data) {
  const el = create('section', 'pro-impact', { 'aria-label': 'At a glance' });
  const list = create('ul', 'pro-impact-list');
  (data.impact || []).forEach((m) => {
    const li = create('li', 'pro-card pro-stat');
    li.appendChild(text('span', 'pro-stat-value', m.value));
    li.appendChild(text('span', 'pro-stat-label', m.label));
    list.appendChild(li);
  });
  el.appendChild(list);
  return el;
}

/* ── Story ── */
export function renderStory(data) {
  const story = data.story || { beats: [] };
  const el = section('story', 'The story', story.title);
  const list = create('ol', 'pro-story');
  story.beats.forEach((b) => {
    const li = create('li', 'pro-beat');
    li.appendChild(text('span', 'pro-chip', b.period));
    li.appendChild(text('h3', 'pro-h3', b.heading));
    li.appendChild(text('p', 'pro-body', b.text));
    list.appendChild(li);
  });
  el.appendChild(list);
  return el;
}

/* ── Case studies ── */
export function renderCaseStudies(data) {
  const el = section('work', 'Selected work', 'Case studies');
  el.appendChild(text('p', 'pro-note', 'Client projects under NDA — shown by what they do, not by name.'));

  const list = create('div', 'pro-cases');
  (data.caseStudies || []).forEach((c, i) => {
    const card = create('article', 'pro-card pro-case');

    const visual = create('div', 'pro-case-visual', { 'aria-hidden': 'true' });
    visual.appendChild(text('span', 'pro-case-index', String(i + 1).padStart(2, '0')));
    visual.appendChild(text('span', 'pro-case-domain', c.domain));

    const body = create('div', 'pro-case-body');
    body.appendChild(text('p', 'pro-eyebrow', c.domain));
    body.appendChild(text('h3', 'pro-h3', c.title));
    body.appendChild(text('p', 'pro-body', c.problem));

    const tech = create('ul', 'pro-chips', { 'aria-label': 'Tech stack' });
    (c.tech || []).forEach((t) => {
      const li = create('li');
      li.appendChild(text('span', 'pro-chip', t));
      tech.appendChild(li);
    });
    body.appendChild(tech);

    const details = create('details', 'pro-case-details');
    details.appendChild(text('summary', '', 'Read the case study'));
    const dl = create('dl', 'pro-case-dl');
    [['What it does', c.product], ['My role', c.role], ['Outcome', c.outcome]].forEach(([k, v]) => {
      if (!v) return;
      dl.appendChild(text('dt', '', k));
      dl.appendChild(text('dd', '', v));
    });
    details.appendChild(dl);
    body.appendChild(details);

    card.appendChild(visual);
    card.appendChild(body);
    list.appendChild(card);
  });
  el.appendChild(list);
  return el;
}

/* ── Experience ── */
export function renderExperience(data) {
  const el = section('experience', 'Experience', "Where I've worked");
  if (data.links && data.links.resume) {
    el.querySelector('.pro-section-head')
      .appendChild(text('a', 'pro-btn pro-btn-outline', 'Download resume', { href: data.links.resume, download: '' }));
  }
  const list = create('ol', 'pro-timeline');
  (data.experience || []).forEach((job) => {
    const li = create('li', 'pro-job');
    const head = create('div', 'pro-job-head');
    head.appendChild(text('h3', 'pro-h3', `${job.role} · ${job.company}`));
    head.appendChild(text('p', 'pro-meta', job.duration));
    li.appendChild(head);
    const ul = create('ul', 'pro-bullets');
    (job.points || []).forEach((p) => ul.appendChild(text('li', '', p)));
    li.appendChild(ul);
    list.appendChild(li);
  });
  el.appendChild(list);
  return el;
}

/* ── Skills ── */
export function renderSkills(data) {
  const el = section('skills', 'Skills', 'What I work with');
  const grid = create('div', 'pro-skill-grid');
  (data.skillGroups || []).forEach((g) => {
    const group = create('div', 'pro-skill-group');
    group.appendChild(text('h3', 'pro-h4', g.name));
    const ul = create('ul', 'pro-chips');
    g.items.forEach((s) => {
      const li = create('li');
      li.appendChild(text('span', 'pro-chip', s));
      ul.appendChild(li);
    });
    group.appendChild(ul);
    grid.appendChild(group);
  });
  el.appendChild(grid);
  return el;
}

/* ── Playground ── */
export function renderPlayground(data) {
  const el = section('play', 'Playground', 'Play something');
  el.appendChild(text('p', 'pro-note', 'Where it started. Arcade classics rebuilt in vanilla JavaScript, plus Unity games on itch.io.'));
  const grid = create('ul', 'pro-play-grid');
  (data.playground || []).forEach((g) => {
    const li = create('li');
    let tile;
    if (g.game) {
      // main.js opens [data-game] tiles in the arcade overlay
      tile = create('button', 'pro-card pro-play', { type: 'button', 'data-game': g.game });
    } else {
      tile = create('a', 'pro-card pro-play', { href: g.url, target: '_blank', rel: 'noopener' });
    }
    tile.appendChild(text('span', 'pro-play-name', g.name));
    tile.appendChild(text('span', 'pro-meta', g.url ? `${g.note} ↗` : g.note));
    li.appendChild(tile);
    grid.appendChild(li);
  });
  el.appendChild(grid);
  return el;
}

/* ── Contact ── */
export function renderContact(data) {
  const contact = data.contact || {};
  const links = data.links || {};
  const el = create('section', 'pro-contact', { id: 'contact', 'aria-labelledby': 'contact-heading' });

  const copy = create('div', 'pro-contact-copy');
  copy.appendChild(text('p', 'pro-eyebrow', 'Contact'));
  copy.appendChild(text('h2', 'pro-h2', "Building something interactive? Let's talk.", { id: 'contact-heading' }));
  if (contact.location) copy.appendChild(text('p', 'pro-meta', `${contact.location} · open to remote`));

  const actions = create('div', 'pro-cta-row');
  actions.appendChild(text('a', 'pro-btn pro-btn-solid', contact.email, { href: `mailto:${contact.email}` }));
  if (links.linkedin) actions.appendChild(externalLink(links.linkedin, 'LinkedIn', 'pro-btn pro-btn-outline'));
  if (links.github) actions.appendChild(externalLink(links.github, 'GitHub', 'pro-btn pro-btn-outline'));
  if (links.itch) actions.appendChild(externalLink(links.itch, 'itch.io', 'pro-btn pro-btn-outline'));

  el.appendChild(copy);
  el.appendChild(actions);

  const foot = text('p', 'pro-foot', `© ${new Date().getFullYear()} ${data.hero.name}`);
  el.appendChild(foot);
  return el;
}

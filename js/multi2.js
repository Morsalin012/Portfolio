window.portfolioContentReady = window.loadPortfolioContent().catch((error) => {
  console.error('Unable to load live portfolio content.', error);
  window.portfolioContentError = error;
  return getPortfolioData();
});
(async function () {
  const data = await window.portfolioContentReady;
  const page = document.body.dataset.page;
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
  const menuGroups = [
    { title:'Portfolio', items:[
      ['Overview','portfolio.html','home','Research profile and current focus'],
      ['Profile','about.html','profile','Education, interests and background']
    ]},
    { title:'Research & work', items:[
      ['Research','research.html','research','Thesis, methods and findings'],
      ['Projects','projects.html','projects','Applied systems and repositories'],
      ['Experience','work.html','experience','Professional appointments and skills'],
      ['Credentials','certificates.html','credentials','Additional training and credentials'],
      ['Contact','contact.html','contact','Research and professional enquiries']
    ]}
  ];
  const menuIcons = {
    home: '<path d="m3.5 10 8.5-7 8.5 7"/><path d="M5.5 9v11h13V9M9.5 20v-6h5v6"/>',
    profile: '<circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c.7-3.5 3.1-5.3 7.5-5.3s6.8 1.8 7.5 5.3"/>',
    research: '<path d="M6 3.5h8l4 4V20H6z"/><path d="M14 3.5V8h4M9 12h6M9 15.5h6"/>',
    projects: '<path d="M3.5 7.5h6l2 2h9v9h-17z"/><path d="M3.5 7.5V5h7l2 2"/>',
    experience: '<rect x="3.5" y="7.5" width="17" height="12" rx="2"/><path d="M9 7.5V5h6v2.5M3.5 12h17M10 12v2h4v-2"/>',
    credentials: '<circle cx="12" cy="9" r="5.5"/><path d="m8.5 13.5-1 7 4.5-2.5 4.5 2.5-1-7M10 9l1.3 1.3L14 7.5"/>',
    contact: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7 7.5 5.5L19.5 7"/>'
  };
  const iconSvg = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${menuIcons[name]}</svg>`;
  const trigger = document.querySelector('.site-trigger');
  const menu = document.querySelector('.site-menu');
  const backdrop = document.querySelector('.menu-backdrop');
  const profileImage = data.profileImage || '../assets/IMG_0183.JPG';
  trigger.onclick = null;
  backdrop.onclick = null;
  const themeToggle = document.createElement('button');
  themeToggle.className = 'site-theme-toggle';
  themeToggle.type = 'button';
  themeToggle.dataset.themeToggle = '';
  themeToggle.innerHTML = '<span data-theme-icon aria-hidden="true">☾</span>';
  document.body.appendChild(themeToggle);
  window.initializePortfolioThemeToggle(themeToggle);
  trigger.innerHTML = `<img class="avatar" src="${esc(profileImage)}" alt=""><span class="sr-only">Toggle portfolio menu</span>`;
  trigger.setAttribute('aria-label', 'Toggle portfolio menu');
  trigger.setAttribute('aria-expanded', 'false');
  menu.innerHTML = `<div class="menu-head"><div class="menu-heading"><strong>Hey, I’m Morsalin</strong></div></div>${menuGroups.map(group => `<section class="menu-group"><h3>${group.title}</h3><nav class="menu-links">${group.items.map(([label,href,icon,description]) => `<a class="${page === href ? 'active' : ''}" href="${href}"${page === href ? ' aria-current="page"' : ''} aria-label="${label}: ${description}"><span class="menu-item-icon">${iconSvg(icon)}</span><span class="menu-item-copy"><strong>${label}</strong></span></a>`).join('')}</nav></section>`).join('')}`;
  const closeMenu = () => {
    menu.classList.remove('open');
    backdrop.classList.remove('open');
    trigger.classList.remove('is-clicked');
    trigger.setAttribute('aria-expanded', 'false');
  };
  const openMenu = () => {
    trigger.classList.add('is-clicked');
    trigger.setAttribute('aria-expanded', 'true');
    menu.classList.add('open');
    backdrop.classList.add('open');
  };
  trigger.addEventListener('click', () => {
    if (menu.classList.contains('open')) closeMenu();
    else openMenu();
  });
  backdrop.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      closeMenu();
      trigger.focus();
    }
  });
  let lastScrollY = window.scrollY;
  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    if (currentScrollY < 48 || currentScrollY < lastScrollY - 4) {
      document.body.classList.remove('ui-controls-hidden');
    } else if (currentScrollY > lastScrollY + 4) {
      document.body.classList.add('ui-controls-hidden');
      if (menu.classList.contains('open')) closeMenu();
    }
    lastScrollY = currentScrollY;
  }, { passive: true });
  const view = document.querySelector('[data-view]');
  const home = () => {
    const c = data.contact || {};
    const h = data.hero || {};
    const isValidUrl = (url) => /^https?:\/\//i.test(String(url || '').trim());
    const name = h.title || (data.meta && data.meta.name) || 'Muhammad Morsalin';
    const role = h.accent || 'AI/ML Researcher';
    const researchAreas = h.eyebrow || 'Natural Language Processing · Machine Learning · Explainable AI';
    const intro = h.intro || 'I explore machine learning approaches for understanding complex language, developing explainable AI systems, and solving real-world problems through data-driven research.';
    const primaryText = h.primaryText || 'Research Interests';
    const resolveSectionLink = (link, fallback) => {
      const value = String(link || '').trim();
      if (value === '#research') return 'research.html#research-work';
      if (value === '#contact') return 'contact.html#contact';
      return value || fallback;
    };
    const primaryLink = resolveSectionLink(h.primaryLink, 'research.html#research-interests');
    const secondaryText = h.secondaryText || 'Publications';
    const secondaryLink = resolveSectionLink(h.secondaryLink, 'research.html#publications');
    const cvBtn = data.resume && String(data.resume).trim()
      ? `<a class="btn" href="${esc(data.resume)}" download="Muhammad-Morsalin-CV.pdf" target="_blank" rel="noopener">Download CV ↓</a>`
      : '';
    const profileLinks = [];
    if (isValidUrl(c.github)) profileLinks.push(`<a href="${esc(c.github)}" target="_blank" rel="noopener">GitHub ↗</a>`);
    if (isValidUrl(c.linkedin)) profileLinks.push(`<a href="${esc(c.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`);
    if (String(c.email || '').trim()) profileLinks.push(`<a href="mailto:${esc(c.email)}">Email ↗</a>`);
    view.innerHTML = `<section class="home-hero academic-hero">
      <div class="hero-copy">
        <div class="eyebrow"><i></i>${esc(researchAreas)}</div>
        <h1>${esc(name)}</h1>
        <p class="hero-role">${esc(role)}</p>
        <p class="lead">${esc(intro)}</p>
        <div class="actions">
          <a class="btn primary" href="${esc(primaryLink)}">${esc(primaryText)} ↘</a>
          <a class="btn" href="${esc(secondaryLink)}">${esc(secondaryText)} ↗</a>
          ${cvBtn}
        </div>
        ${profileLinks.length ? `<div class="hero-profile-links" aria-label="Academic and contact links">${profileLinks.join('<span aria-hidden="true">·</span>')}</div>` : ''}
      </div>
      <div class="hero-art hero-portrait-frame">
        <img class="art-avatar hero-portrait" src="${esc(profileImage)}" alt="${esc(name)}" decoding="async" fetchpriority="high">
      </div>
    </section>`;
  };
  const about = () => { view.innerHTML = `<section class="section"><span class="mono">01 / About</span><h1>${esc((data.about && data.about.heading) || 'Academic profile & research direction.')}</h1><p class="section-intro">${esc(data.about.intro)}</p><div class="split" style="margin-top:48px"><div class="copy">${data.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div><div class="info-box">${data.about.info.map((i) => `<div class="info-row"><strong>${esc(i.label)}</strong><span>${esc(i.value)}</span></div>`).join('')}<div class="chips">${data.about.chips.map((c) => `<span class="chip">${esc(c)}</span>`).join('')}</div></div></div></section>`; };
  const research = () => { const outputs = data.research.outputs || []; view.innerHTML = `<section class="section"><h1 id="research-work">Research work</h1><div class="grid" style="margin-top:50px">${outputs.map((p) => `<article class="item-card"><span class="mono">${esc(p.label)}</span><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p>${p.highlights && p.highlights.length ? `<ul class="research-highlights">${p.highlights.map((highlight) => `<li>${esc(highlight)}</li>`).join('')}</ul>` : ''}${p.link ? `<a class="research-link" href="${esc(p.link)}" target="_blank" rel="noopener">View paper / project ↗</a>` : ''}</article>`).join('')}</div></section>`; };
  const work = () => {
    const isResearchProject = (p) => p.kind === 'research' || /under review|ongoing|thesis|manuscript|transformer|forecasting|research/i.test(`${p.status || ''} ${p.tags || ''}`);
    const isValidUrl = (url) => /^https?:\/\//i.test(String(url || '').trim());
    const renderTags = (tags) => String(tags || '').split(/\s*[·,]\s*/).map((t) => t.trim()).filter(Boolean).map((t) => `<span class="chip">${esc(t)}</span>`).join('');
    const projects = Array.isArray(data.projects) ? data.projects : [];
    const renderCard = (p) => {
      const research = isResearchProject(p);
      const links = [];
      if (isValidUrl(p.link)) links.push(`<a class="project-link-btn" href="${esc(p.link)}" target="_blank" rel="noopener">GitHub ↗</a>`);
      if (isValidUrl(p.demoLink)) links.push(`<a class="project-link-btn" href="${esc(p.demoLink)}" target="_blank" rel="noopener">Live demo ↗</a>`);
      if (isValidUrl(p.paperLink)) links.push(`<a class="project-link-btn is-paper" href="${esc(p.paperLink)}" target="_blank" rel="noopener">Research paper ↗</a>`);
      const highlights = Array.isArray(p.highlights) ? p.highlights.filter(Boolean) : [];
      return `<article class="item-card project-card ${research ? 'is-research' : 'is-software'}" data-project-kind="${research ? 'research' : 'software'}">
        <div class="project-card-head">
          <span class="mono">${esc(p.status)}${p.period ? ` · ${esc(p.period)}` : ''}</span>
          <span class="project-kind-badge ${research ? 'is-research' : 'is-software'}">${research ? 'Research' : 'Software'}</span>
        </div>
        <h2>${esc(p.title)}</h2>
        <p>${esc(p.description)}</p>
        ${p.objectives ? `<div class="project-detail"><strong>Objective</strong><p>${esc(p.objectives)}</p></div>` : ''}
        ${highlights.length ? `<div class="project-detail"><strong>Key contributions</strong><ul class="project-highlights">${highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></div>` : ''}
        <div class="chips project-tech-chips">${renderTags(p.tags)}</div>
        ${links.length ? `<div class="project-links-row">${links.join('')}</div>` : ''}
      </article>`;
    };
    view.innerHTML = `<section class="section"><span class="mono">03 / Selected projects</span><h1>Research & applied computing projects.</h1><p class="section-intro">Research studies and software projects demonstrating machine learning, natural language processing, backend engineering, and systems programming.</p><div class="grid project-cards-grid" style="margin-top:50px">${projects.map(renderCard).join('')}</div></section>`;
  };
  const experience = () => { view.innerHTML = `<section class="section"><span class="mono">04 / Professional experience</span><h1>Professional appointments.</h1><div class="timeline" style="margin-top:50px">${data.experience.map((e) => `<div class="timeline-item"><span class="mono">${esc(e.period)}</span><h2>${esc(e.role)} · ${esc(e.company)}</h2><p>${esc(e.description)}</p></div>`).join('')}</div><div class="section skills-section"><span class="mono">Technical competencies</span><div class="grid" style="margin-top:24px">${data.skills.map((s) => `<article class="item-card"><h2>${esc(s.title)}</h2><p>${esc(s.description)}</p></article>`).join('')}</div></div></section>`; };
  const certificates = () => { view.innerHTML = `<section class="section"><span class="mono">05 / Certificates</span><h1>Additional training and credentials.</h1><p class="section-intro">Selected coursework and professional training relevant to programming, data analysis, and machine learning.</p><div class="cert-grid" style="margin-top:50px">${data.certificates.map((c) => `<article class="cert-card"><img src="${esc(c.image)}" alt="${esc(c.title)}" loading="lazy" decoding="async"><div class="cert-copy"><h2>${esc(c.title)}</h2><p>${esc(c.description || c.issuer)}</p><a href="${esc(c.link)}" target="_blank" rel="noopener">View credential ↗</a></div></article>`).join('')}</div></section>`; };
  const contact = () => { const c = data.contact; view.innerHTML = `<section class="section" id="contact"><span class="mono">06 / Contact</span><div class="contact-card"><h2>Professional enquiries.</h2><p>${esc(c.intro)}</p><a class="btn" href="mailto:${esc(c.email)}">Send an email ↗</a></div><div class="contact-links"><a href="tel:${esc(c.phone)}"><span>Telephone</span>${esc(c.phone)}</a><a href="${esc(c.linkedin)}" target="_blank" rel="noopener"><span>LinkedIn</span>Professional profile ↗</a><a href="${esc(c.github)}" target="_blank" rel="noopener"><span>GitHub</span>Project repositories ↗</a><a><span>Location</span>${esc(c.location)}</a></div></section>`; };
  ({'portfolio.html':home,'about.html':about,'research.html':research,'projects.html':work,'work.html':experience,'experience.html':experience,'certificates.html':certificates,'contact.html':contact}[page] || home)();
  if (window.portfolioContentError) {
    view.insertAdjacentHTML('afterbegin', `<p role="alert">Live content could not be loaded: ${esc(window.portfolioContentError.message)}. Showing saved local content.</p>`);
  }
  const footerEl = document.querySelector('.site-footer');
  if (footerEl) {
    const year = new Date().getFullYear();
    const c = data.contact || {};
    footerEl.innerHTML = `<span class="footer-copy">© ${year} ${esc((data.meta && data.meta.name) || 'Muhammad Morsalin')}</span><nav class="footer-links" aria-label="Footer navigation"><a href="about.html">About</a><a href="research.html">Research</a><a href="projects.html">Projects</a><a href="contact.html">Contact</a>${c.github ? `<a href="${esc(c.github)}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}${c.linkedin ? `<a href="${esc(c.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>` : ''}</nav>`;
  }
}());

window.portfolioContentReady = window.loadPortfolioContent().catch((error) => {
  console.error('Unable to load live portfolio content.', error);
  window.portfolioContentError = error;
  return getPortfolioData();
});
(async function () {
  const data = await window.portfolioContentReady;
  const page = document.body.dataset.page;
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
  const links = [['Overview','portfolio.html','01'],['Profile','about.html','02'],['Research','research.html','03'],['Projects','projects.html','04'],['Experience','work.html','05'],['Credentials','certificates.html','06'],['Contact','contact.html','07']];
  const menuGroups = [
    { title:'Portfolio', items:[
      ['Overview','portfolio.html','','Research profile and current focus'],
      ['Profile','about.html','','Education, interests and background']
    ]},
    { title:'Research & work', items:[
      ['Research','research.html','⌕','Thesis, methods and findings'],
      ['Projects','projects.html','▦','Applied systems and repositories'],
      ['Experience','work.html','▥','Professional appointments and skills'],
      ['Credentials','certificates.html','✓','Additional training and credentials'],
      ['Contact','contact.html','✉','Research and professional enquiries']
    ]}
  ];
  const trigger = document.querySelector('.site-trigger');
  const menu = document.querySelector('.site-menu');
  const backdrop = document.querySelector('.menu-backdrop');
  trigger.innerHTML = '<span class="speech">Hey, I\'m Morsalin.</span><img class="avatar" src="assets/IMG_0183.JPG" alt="Muhammad Morsalin"><span class="sr-only">Menu</span>';
  menu.innerHTML = `<div class="menu-head"><span class="menu-kicker">Portfolio navigation</span><button class="close-menu" aria-label="Close menu">×</button></div>${menuGroups.map(group => `<section class="menu-group"><h3>${group.title}</h3><nav class="menu-links">${group.items.map(([label,href,icon,description]) => `<a class="${page === href ? 'active' : ''} ${icon ? '' : 'no-icon'}" href="${href}">${icon ? `<span class="menu-item-icon" aria-hidden="true">${icon}</span>` : ''}<span class="menu-item-copy"><strong>${label}</strong><small>${description}</small></span></a>`).join('')}</nav></section>`).join('')}`;
  const closeMenu = () => { menu.classList.remove('open'); backdrop.classList.remove('open'); trigger.classList.remove('is-clicked'); };
  trigger.addEventListener('click', () => { trigger.classList.add('is-clicked'); menu.classList.add('open'); backdrop.classList.add('open'); });
  backdrop.addEventListener('click', closeMenu);
  menu.querySelector('.close-menu').addEventListener('click', closeMenu);
  const view = document.querySelector('[data-view]');
  const papers = [
    { tag:'Study 01 · Manuscript under review', title:'Transformer Ensemble for Bengali Depression Detection', description:'This study evaluates an explainable, weighted ensemble of mBERT, XLM-RoBERTa, and BanglaBERT for depression-related text classification in Bengali.', meta:'Transformer models · Ensemble learning · Explainable AI' },
    { tag:'Study 02 · In progress', title:'Air Quality Forecasting in Bangladesh', description:'This project investigates a heterogeneous stacked ensemble for forecasting Bangladesh AQI trends from long-term hourly environmental observations.', meta:'Time-series forecasting · Environmental data · Machine learning' }
  ];
  const home = () => { view.innerHTML = `<section class="home-hero"><div><div class="eyebrow"><i></i>${esc(data.hero.eyebrow)}</div><h1>${esc(data.hero.title)}<br><em>${esc(data.hero.accent)}</em></h1><p class="lead">${esc(data.hero.intro)}</p><div class="actions"><a class="btn primary" href="research.html">View research ↘</a><a class="btn" href="contact.html">Contact ↗</a></div></div><div class="hero-art"><img class="art-avatar" src="assets/IMG_0183.JPG" alt="Muhammad Morsalin"><span class="art-label">AI · NLP · Research</span></div></section><div class="ticker"><span>Natural language processing</span><span>Banglish & Bengali NLP</span><span>Dhaka, Bangladesh</span><span>Research collaboration</span></div>`; };
  const about = () => { view.innerHTML = `<section class="section"><span class="mono">01 / About</span><h1>Researching language and intelligent systems.</h1><p class="section-intro">${esc(data.about.intro)}</p><div class="split" style="margin-top:48px"><div class="copy">${data.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div><div class="info-box">${data.about.info.map((i) => `<div class="info-row"><strong>${esc(i.label)}</strong><span>${esc(i.value)}</span></div>`).join('')}<div class="chips">${data.about.chips.map((c) => `<span class="chip">${esc(c)}</span>`).join('')}</div></div></div></section>`; };
  const research = () => { const outputs = data.research.outputs || []; view.innerHTML = `<section class="section"><span class="mono">02 / Research</span><h1>Research questions in language and prediction.</h1><p class="section-intro">My research interests concern language representation, classification, and predictive modelling, particularly for low-resource and socially relevant applications.</p><article class="research-box" style="margin-top:50px"><span class="mono">${esc(data.research.tag)}</span><h2>${esc(data.research.title)}</h2><p class="copy">${esc(data.research.description)}</p><div class="metrics">${data.research.metrics.map((m) => `<div class="metric"><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`).join('')}</div><div class="split"><div><span class="mono">Methodology</span><p class="copy">${esc(data.research.methods)}</p></div><div><span class="mono">Research areas</span><p class="copy">${esc(data.research.focus)}</p></div></div><p class="research-note">${esc(data.research.note)}</p></article><div class="research-list"><span class="mono">Research outputs</span><div class="grid">${outputs.map((p) => `<article class="item-card"><span class="mono">${esc(p.label)}</span><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p></article>`).join('')}</div></div><div class="research-list"><span class="mono">Additional studies</span><div class="grid">${papers.map((p) => `<article class="item-card"><span class="mono">${esc(p.tag)}</span><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p><span class="meta">${esc(p.meta)}</span></article>`).join('')}</div></div></section>`; };
<<<<<<< HEAD
  const work = () => { view.innerHTML = `<section class="section"><span class="mono">03 / Selected projects</span><h1>Applied computing projects.</h1><p class="section-intro">Selected software and computational projects demonstrating the application of programming, data management, and analytical methods.</p><div class="grid" style="margin-top:50px">${data.projects.filter((p) => p.link || /Sushi|Lexical/i.test(p.title)).map((p) => `<article class="item-card"><span class="mono">${esc(p.status)}${p.period ? ` · ${esc(p.period)}` : ''}</span><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p><span class="meta"><span class="project-tags">${esc(p.tags)}</span>${p.link ? `<a class="project-github" href="${esc(p.link)}" target="_blank" rel="noopener">View repository ↗</a>` : ''}</span></article>`).join('')}</div></section>`; };
=======
  const work = () => { view.innerHTML = `<section class="section"><span class="mono">03 / Selected projects</span><h1>Applied computing projects.</h1><p class="section-intro">Selected software and computational projects demonstrating the application of programming, data management, and analytical methods.</p><div class="grid" style="margin-top:50px">${data.projects.filter((p) => /Sushi|Lexical/i.test(p.title)).map((p) => `<article class="item-card"><span class="mono">${esc(p.status)}</span><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p><span class="meta"><span class="project-tags">${esc(p.tags)}</span>${p.link ? `<a class="project-github" href="${esc(p.link)}" target="_blank" rel="noopener">View repository ↗</a>` : ''}</span></article>`).join('')}</div></section>`; };
>>>>>>> 5e7017f837c6e9044217a1142aaa463c7992918e
  const experience = () => { view.innerHTML = `<section class="section"><span class="mono">04 / Professional experience</span><h1>Professional appointments.</h1><div class="timeline" style="margin-top:50px">${data.experience.map((e) => `<div class="timeline-item"><span class="mono">${esc(e.period)}</span><h2>${esc(e.role)} · ${esc(e.company)}</h2><p>${esc(e.description)}</p></div>`).join('')}</div><div class="section skills-section"><span class="mono">Technical competencies</span><div class="grid" style="margin-top:24px">${data.skills.map((s) => `<article class="item-card"><h2>${esc(s.title)}</h2><p>${esc(s.description)}</p></article>`).join('')}</div></div></section>`; };
  const certificates = () => { view.innerHTML = `<section class="section"><span class="mono">05 / Certificates</span><h1>Additional training and credentials.</h1><p class="section-intro">Selected coursework and professional training relevant to programming, data analysis, and machine learning.</p><div class="cert-grid" style="margin-top:50px">${data.certificates.map((c) => `<article class="cert-card"><img src="${esc(c.image)}" alt="${esc(c.title)}"><div class="cert-copy"><h2>${esc(c.title)}</h2><p>${esc(c.description || c.issuer)}</p><a href="${esc(c.link)}" target="_blank" rel="noopener">View credential ↗</a></div></article>`).join('')}</div></section>`; };
  const contact = () => { const c = data.contact; view.innerHTML = `<section class="section"><span class="mono">06 / Contact</span><div class="contact-card"><h2>Professional enquiries.</h2><p>${esc(c.intro)}</p><a class="btn" href="mailto:${esc(c.email)}">Send an email ↗</a></div><div class="contact-links"><a href="tel:${esc(c.phone)}"><span>Telephone</span>${esc(c.phone)}</a><a href="${esc(c.linkedin)}" target="_blank" rel="noopener"><span>LinkedIn</span>Professional profile ↗</a><a href="${esc(c.github)}" target="_blank" rel="noopener"><span>GitHub</span>Project repositories ↗</a><a><span>Location</span>${esc(c.location)}</a></div></section>`; };
  ({'portfolio.html':home,'about.html':about,'research.html':research,'projects.html':work,'work.html':experience,'experience.html':experience,'certificates.html':certificates,'contact.html':contact}[page] || home)();
  if (window.portfolioContentError) {
    view.insertAdjacentHTML('afterbegin', `<p role="alert">Live content could not be loaded: ${esc(window.portfolioContentError.message)}. Showing saved local content.</p>`);
  }
  document.querySelector('.site-footer').innerHTML = '';
}());

(async function () {
  const data = await window.portfolioContentReady;
  const contactData = data.contact || {};
  const linkedinUrl = contactData.linkedin || 'https://www.linkedin.com/in/muhammad-morsalin-177538233';
  const githubUrl = contactData.github || 'https://github.com/Morsalin012';
  const emailAddress = contactData.email || 'muhammadmorsalin12@gmail.com';
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
  const page = document.body.dataset.page;
  document.querySelectorAll('img[src^="assets/"],a[href^="assets/"]').forEach((element) => {
    const attribute = element.tagName === 'IMG' ? 'src' : 'href';
    element.setAttribute(attribute, `../${element.getAttribute(attribute)}`);
  });
  const labels = {
    'portfolio.html': 'Portfolio',
    'about.html': 'About',
    'research.html': 'Research work',
    'projects.html': 'Selected projects',
    'work.html': 'Professional work',
    'experience.html': 'Professional work',
    'certificates.html': 'Certificates',
    'contact.html': 'Contact'
  };
  const section = document.querySelector('.section');
  if (page === 'contact.html' && section) {
    const contact = data.contact;
    section.classList.add('contact-section');
    section.innerHTML = `<div class="contact-intro"><span class="mono">Contact</span><h1>Research and professional enquiries.</h1><p class="section-intro">${esc(contact.intro)}</p></div><div class="contact-grid"><a class="contact-tile" href="mailto:${esc(emailAddress)}"><span class="contact-kind">Email</span><strong>${esc(emailAddress)}</strong><b>↗</b></a><a class="contact-tile" href="tel:${esc(contact.phone)}"><span class="contact-kind">Telephone</span><strong>${esc(contact.phone)}</strong><b>↗</b></a><a class="contact-tile" href="${esc(linkedinUrl)}" target="_blank" rel="noopener"><span class="contact-kind">LinkedIn</span><strong>Professional profile</strong><b>↗</b></a><a class="contact-tile" href="${esc(githubUrl)}" target="_blank" rel="noopener"><span class="contact-kind">GitHub</span><strong>Project repositories</strong><b>↗</b></a><div class="contact-tile contact-location"><span class="contact-kind">Location</span><strong>${esc(contact.location)}</strong><b>•</b></div></div>`;
  }
  if (page === 'portfolio.html') {
    const ticker = document.querySelector('.ticker');
    if (ticker && !document.querySelector('.quick-links')) {
      const resumeLink = data.resume
        ? `<a href="${esc(data.resume)}" download="Muhammad-Morsalin-Resume.pdf"><span>Résumé</span><b>↓</b></a>`
        : '';
      ticker.insertAdjacentHTML('afterend', `<section class="quick-links" aria-label="Professional links"><a href="about.html"><span>Academic profile</span><b>↗</b></a><a href="mailto:${esc(emailAddress)}"><span>Email</span><b>↗</b></a>${resumeLink}<a href="${esc(linkedinUrl)}" target="_blank" rel="noopener"><span>LinkedIn</span><b>↗</b></a></section>`);
    }
  }
  if (section && labels[page]) {
    const label = section.querySelector(':scope > .mono');
    if (label) label.textContent = labels[page];
  }
  if (section && page === 'certificates.html') {
    const heading = section.querySelector('h1');
    if (heading && !section.querySelector('.section-intro')) {
      heading.insertAdjacentHTML('afterend', '<p class="section-intro">Selected coursework and professional training relevant to programming, data analysis, and machine learning.</p>');
    }
  }
  if (section && (page === 'work.html' || page === 'experience.html')) {
    const heading = section.querySelector('h1');
    if (heading && !section.querySelector('.section-intro')) {
      heading.insertAdjacentHTML('afterend', '<p class="section-intro">Professional roles and technical competencies developed across data services, applied analytics, research, and communication.</p>');
    }
    section.querySelector('.skills-section')?.remove();
  }
  if (section && page === 'projects.html') {
    const projectGrid = section.querySelector('.grid');
    const skills = data.skills || [];
    if (projectGrid && skills.length && !section.querySelector('.project-tools')) {
      projectGrid.insertAdjacentHTML('afterend', `<div class="project-tools"><span class="mono">Methods & tools</span><div class="grid">${skills.map((skill) => `<article class="item-card"><h2>${esc(skill.title)}</h2><p>${esc(skill.description)}</p></article>`).join('')}</div></div>`);
    }
  }

  document.addEventListener('click', (event) => {
    const target = event.target;
    const blocked = target.closest('a,button,input,textarea,select,article,.site-menu,.site-trigger,.quick-links');
    if (blocked || (!target.closest('main') && target !== document.body)) return;
    const ripple = document.createElement('span');
    ripple.className = 'click-ripple';
    ripple.style.left = `${event.clientX}px`;
    ripple.style.top = `${event.clientY}px`;
    document.body.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  });
}());

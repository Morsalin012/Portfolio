(function () {
  const linkedinUrl = 'https://www.linkedin.com/in/muhammad-morsalin-177538233';
  document.querySelectorAll('a[href*="linkedin.com"]').forEach((link) => { link.href = linkedinUrl; });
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
    const contact = getPortfolioData().contact;
    section.classList.add('contact-section');
    section.innerHTML = `<div class="contact-intro"><span class="mono">Contact</span><h1>Let's work on something meaningful.</h1><p class="section-intro">${esc(contact.intro)} Whether you have a research idea, a project, or a thoughtful question, I would be glad to hear from you.</p></div><div class="contact-grid"><a class="contact-tile" href="mailto:${esc(contact.email)}"><span class="contact-kind">Email</span><strong>${esc(contact.email)}</strong><b>↗</b></a><a class="contact-tile" href="tel:${esc(contact.phone)}"><span class="contact-kind">Phone</span><strong>${esc(contact.phone)}</strong><b>↗</b></a><a class="contact-tile" href="${linkedinUrl}" target="_blank" rel="noopener"><span class="contact-kind">LinkedIn</span><strong>View my profile</strong><b>↗</b></a><a class="contact-tile" href="https://github.com/Morsalin012" target="_blank" rel="noopener"><span class="contact-kind">GitHub</span><strong>Explore my work</strong><b>↗</b></a><div class="contact-tile contact-location"><span class="contact-kind">Location</span><strong>${esc(contact.location)}</strong><b>•</b></div></div>`;
  }
  if (page === 'portfolio.html') {
    const ticker = document.querySelector('.ticker');
    if (ticker && !document.querySelector('.quick-links')) {
      ticker.insertAdjacentHTML('afterend', '<section class="quick-links" aria-label="Quick links"><a href="about.html"><span>About me</span><b>→</b></a><a href="mailto:muhammadmorsalin12@gmail.com"><span>Email me</span><b>↗</b></a><a href="contact.html" title="Request a résumé"><span>Résumé</span><b>↗</b></a><a href="https://www.linkedin.com/in/muhammad-morsalin/" target="_blank" rel="noopener"><span>LinkedIn</span><b>↗</b></a></section>');
    }
  }
  if (section && labels[page]) {
    const label = section.querySelector(':scope > .mono');
    if (label) label.textContent = labels[page];
  }
  if (section && page === 'certificates.html') {
    const heading = section.querySelector('h1');
    if (heading && !section.querySelector('.section-intro')) {
      heading.insertAdjacentHTML('afterend', '<p class="section-intro">Selected courses and certifications that support my work in programming, data, and machine learning.</p>');
    }
  }
  if (section && (page === 'work.html' || page === 'experience.html')) {
    const heading = section.querySelector('h1');
    if (heading && !section.querySelector('.section-intro')) {
      heading.insertAdjacentHTML('afterend', '<p class="section-intro">Roles and capabilities shaped by data, research, communication, and product-minded problem solving.</p>');
    }
    section.querySelector('.skills-section')?.remove();
  }
  if (section && page === 'projects.html') {
    const projectGrid = section.querySelector('.grid');
    const skills = getPortfolioData().skills || [];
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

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

  // Reusable toast notification
  let toastTimer;
  const showToast = (message) => {
    let toast = document.querySelector('.portfolio-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'portfolio-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
  };

  const copyText = async (text, successLabel) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        helper.remove();
      }
      showToast(successLabel || 'Copied to clipboard');
    } catch (error) {
      showToast('Could not copy automatically');
    }
  };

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

  // Keyboard accessibility: skip-to-content link
  const mainEl = document.querySelector('main[data-view]');
  if (mainEl && !mainEl.id) {
    mainEl.id = 'main-content';
    mainEl.setAttribute('tabindex', '-1');
  }
  if (mainEl && !document.querySelector('.skip-link')) {
    document.body.insertAdjacentHTML('afterbegin', '<a class="skip-link" href="#main-content">Skip to main content</a>');
  }

  // Top scroll progress bar
  if (!document.querySelector('.scroll-progress')) {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
  }

  // Homepage quick links + dynamic availability badge
  if (page === 'portfolio.html') {
    const availability = data.hero && String(data.hero.availability || '').trim();
    const actionsEl = document.querySelector('.home-hero .actions');
    if (availability && actionsEl && !document.querySelector('.availability-pill')) {
      actionsEl.insertAdjacentHTML('afterend', `<p class="availability-pill"><span class="availability-dot" aria-hidden="true"></span>${esc(availability)}</p>`);
    }
    const ticker = document.querySelector('.ticker');
    if (ticker && !document.querySelector('.quick-links')) {
      const resumeLink = data.resume
        ? `<a href="${esc(data.resume)}" download="Muhammad-Morsalin-Resume.pdf"><span>Résumé</span><b>↓</b></a>`
        : '';
      ticker.insertAdjacentHTML('afterend', `<section class="quick-links" aria-label="Professional links"><a href="about.html"><span>Academic profile</span><b>↗</b></a><a href="mailto:${esc(emailAddress)}"><span>Email</span><b>↗</b></a>${resumeLink}<a href="${esc(linkedinUrl)}" target="_blank" rel="noopener"><span>LinkedIn</span><b>↗</b></a></section>`);
    }
  }

  // Contact page: dynamic tiles (no broken/placeholder links) + CV + message form
  if (page === 'contact.html' && section) {
    const contact = contactData;
    const isValidUrl = (value) => /^https?:\/\//i.test(String(value || '').trim());
    const tiles = [];

    if (String(emailAddress || '').trim()) {
      tiles.push(`<a class="contact-tile" href="mailto:${esc(emailAddress)}"><span class="contact-kind">Email</span><strong>${esc(emailAddress)}</strong><b>↗</b></a>`);
    }
    if (String(contact.phone || '').trim()) {
      const telHref = String(contact.phone).replace(/[^+\d]/g, '');
      tiles.push(`<a class="contact-tile" href="tel:${esc(telHref)}"><span class="contact-kind">Telephone</span><strong>${esc(contact.phone)}</strong><b>↗</b></a>`);
    }
    if (isValidUrl(linkedinUrl)) {
      tiles.push(`<a class="contact-tile" href="${esc(linkedinUrl)}" target="_blank" rel="noopener"><span class="contact-kind">LinkedIn</span><strong>Professional profile</strong><b>↗</b></a>`);
    }
    if (isValidUrl(githubUrl)) {
      tiles.push(`<a class="contact-tile" href="${esc(githubUrl)}" target="_blank" rel="noopener"><span class="contact-kind">GitHub</span><strong>Project repositories</strong><b>↗</b></a>`);
    }
    if (data.resume && String(data.resume).trim()) {
      tiles.push(`<a class="contact-tile" href="${esc(data.resume)}" download="Muhammad-Morsalin-CV.pdf" target="_blank" rel="noopener"><span class="contact-kind">Curriculum Vitae</span><strong>Download CV (PDF)</strong><b>↓</b></a>`);
    }
    if (isValidUrl(contact.scholar)) {
      tiles.push(`<a class="contact-tile" href="${esc(contact.scholar.trim())}" target="_blank" rel="noopener"><span class="contact-kind">Google Scholar</span><strong>Publications & citations</strong><b>↗</b></a>`);
    }
    if (isValidUrl(contact.orcid)) {
      tiles.push(`<a class="contact-tile" href="${esc(contact.orcid.trim())}" target="_blank" rel="noopener"><span class="contact-kind">ORCID</span><strong>Researcher ID</strong><b>↗</b></a>`);
    }
    if (String(contact.location || '').trim()) {
      tiles.push(`<div class="contact-tile contact-location"><span class="contact-kind">Location</span><strong>${esc(contact.location)}</strong><b>•</b></div>`);
    }

    section.classList.add('contact-section');
    section.innerHTML = `<div class="contact-intro"><span class="mono">Contact</span><h1>${esc(contact.heading || 'Research and professional enquiries.')}</h1><p class="section-intro">${esc(contact.intro || '')}</p></div>
      <div class="contact-grid">${tiles.join('')}</div>
      <div class="contact-form-wrap">
        <span class="mono">Send a message</span>
        <h2>Start a conversation.</h2>
        <p class="section-intro">Send a message directly from here, or copy it to send by email.</p>
        <form class="contact-form" data-contact-form novalidate>
          <div class="form-row">
            <label><span>Your name</span><input type="text" name="name" placeholder="Dr. / Name" required></label>
            <label><span>Your email</span><input type="email" name="email" placeholder="you@example.com" required></label>
          </div>
          <label><span>Subject</span><input type="text" name="subject" placeholder="Research collaboration / Opportunity" required></label>
          <label><span>Message</span><textarea name="message" rows="5" placeholder="Write a brief note about your enquiry..." required></textarea></label>
          <div class="form-actions">
            <button type="submit" class="btn primary" data-submit-btn>Send message →</button>
            <button type="button" class="btn" data-copy-message>Copy message</button>
          </div>
          <p class="form-feedback" data-form-feedback role="status" aria-live="polite"></p>
        </form>
      </div>`;

    const form = section.querySelector('[data-contact-form]');
    const buildMessage = () => {
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const sender = String(fd.get('email') || '').trim();
      const subject = String(fd.get('subject') || '').trim() || 'Portfolio Enquiry';
      const body = String(fd.get('message') || '').trim();
      return { name, sender, subject, body };
    };

    const submitBtn = form?.querySelector('[data-submit-btn]');
    const feedback = form?.querySelector('[data-form-feedback]');
    const setFeedback = (text, kind = '') => {
      if (!feedback) return;
      feedback.textContent = text;
      feedback.className = `form-feedback${kind ? ` is-${kind}` : ''}`;
    };

    form?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const { name, sender, subject, body } = buildMessage();
      if (!name || !sender || !body) {
        setFeedback('Please fill in your name, email, and message.', 'error');
        showToast('Please complete required fields');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender)) {
        setFeedback('Please enter a valid email address.', 'error');
        return;
      }
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';
      }
      setFeedback('Sending your message…');
      try {
        const client = await window.getPortfolioSupabaseClient();
        if (!client) throw new Error('Supabase client is not configured.');
        const { error } = await client.from('contact_messages').insert({
          name,
          email: sender,
          subject,
          message: body
        });
        if (error) throw error;
        form.reset();
        setFeedback('Message sent successfully. Thank you for reaching out!', 'success');
        showToast('Message sent ✓');
      } catch (error) {
        console.warn('Direct inbox unavailable, falling back to email client.', error);
        const composed = `From: ${name} (${sender})\n\n${body}`;
        setFeedback('Direct inbox is not enabled yet — opening your email client instead.', 'error');
        window.location.href = `mailto:${encodeURIComponent(emailAddress)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composed)}`;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send message →';
        }
      }
    });

    section.querySelector('[data-copy-message]')?.addEventListener('click', () => {
      const { name, sender, subject, body } = buildMessage();
      if (!body && !subject) {
        showToast('Write a message first');
        return;
      }
      const formatted = `To: ${emailAddress}\nSubject: ${subject}\nFrom: ${name || 'Visitor'}${sender ? ` (${sender})` : ''}\n\n${body}`;
      copyText(formatted, 'Message copied to clipboard');
    });
  }

  // Section labels
  if (section && labels[page]) {
    const label = section.querySelector(':scope > .mono');
    if (label) label.textContent = labels[page];
  }

  // Research page: Featured thesis spotlight + metrics
  if (section && page === 'research.html' && data.research) {
    const r = data.research;
    const heading = section.querySelector('h1');
    const metrics = Array.isArray(r.metrics) ? r.metrics : [];

    if (heading && !section.querySelector('.research-spotlight')) {
      const defaultInterests = [
        { title: 'Natural Language Processing (NLP)', description: 'Text classification, implicit hate-speech detection, and contextual language understanding.' },
        { title: 'Machine Learning', description: 'Classical models, feature engineering, XGBoost, and heterogeneous ensemble methods.' },
        { title: 'Deep Learning', description: 'Neural architectures including CNN, BiLSTM, and comparative sequence modeling.' },
        { title: 'Explainable Artificial Intelligence (XAI)', description: 'Interpreting model predictions and error patterns using LIME and explainable ensembles.' },
        { title: 'Multilingual and Low-Resource Language Processing', description: 'BanglaBERT, mBERT, XLM-R, and FastText for Bengali and Romanized Bangla (Banglish).' },
        { title: 'AI for Social and Mental Health Applications', description: 'Responsible NLP for online safety, hate-speech mitigation, and Bengali depression detection.' }
      ];
      const interests = Array.isArray(r.interests) && r.interests.length ? r.interests : defaultInterests;
      const interestIcons = [
        '<path d="M4 6h16M4 12h10M4 18h14"/>',
        '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="12" r="2"/><path d="M7.5 16.5l3-3M13.5 10.5l3-3"/>',
        '<circle cx="5" cy="7" r="2"/><circle cx="5" cy="17" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="7" r="2"/><circle cx="19" cy="17" r="2"/><path d="M7 8l3.5 3M7 16l3.5-3M13.5 11L17 8M13.5 13L17 16"/>',
        '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.2-4.2M9 11l1.5 1.5L13.5 9.5"/>',
        '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4a12 12 0 0 1 0 16M12 4a12 12 0 0 0 0 16"/>',
        '<path d="M12 20s-6.5-4.3-8.5-8.5A4.8 4.8 0 0 1 12 6.8a4.8 4.8 0 0 1 8.5 4.7C18.5 15.7 12 20 12 20z"/>'
      ];
      const interestsHtml = `<div class="research-interests-block" id="research-interests">
        <span class="mono">Research interests</span>
        <div class="research-interests-grid">
          ${interests.map((item, idx) => `<article class="interest-card reveal-on-scroll">
            <span class="interest-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${interestIcons[idx % interestIcons.length]}</svg></span>
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.description || '')}</p>
          </article>`).join('')}
        </div>
      </div>`;

      const spotlightHtml = `<p class="section-intro">${esc(r.intro || '')}</p>
        <article class="research-box research-spotlight" style="margin-top:36px">
          <div class="spotlight-head">
            <span class="mono">${esc(r.tag || 'Featured thesis')}</span>
          </div>
          <h2>${esc(r.title || r.heading || '')}</h2>
          <p class="copy">${esc(r.description || '')}</p>
          ${metrics.length ? `<div class="metrics">${metrics.map((m) => `<div class="metric"><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`).join('')}</div>` : ''}
          <div class="split spotlight-split">
            ${r.methods ? `<div><span class="mono">Methods</span><p class="copy">${esc(r.methods)}</p></div>` : ''}
            ${r.focus ? `<div><span class="mono">Research focus</span><p class="copy">${esc(r.focus)}</p></div>` : ''}
          </div>
          ${r.note ? `<p class="research-note">${esc(r.note)}</p>` : ''}
        </article>
        ${interestsHtml}
        <div class="outputs-heading" id="publications"><span class="mono">Thesis, manuscripts & ongoing work</span></div>`;
      heading.insertAdjacentHTML('afterend', spotlightHtml);
    }
  }

  // Certificates page: intro + click-to-zoom lightbox
  if (section && page === 'certificates.html') {
    const heading = section.querySelector('h1');
    if (heading && !section.querySelector('.section-intro')) {
      heading.insertAdjacentHTML('afterend', '<p class="section-intro">Selected coursework and professional training relevant to programming, data analysis, and machine learning. Click any certificate to enlarge.</p>');
    }

    const cards = section.querySelectorAll('.cert-card');
    if (cards.length && !document.querySelector('.cert-lightbox')) {
      const lightbox = document.createElement('div');
      lightbox.className = 'cert-lightbox';
      lightbox.setAttribute('role', 'dialog');
      lightbox.setAttribute('aria-modal', 'true');
      lightbox.setAttribute('aria-label', 'Certificate preview');
      lightbox.innerHTML = `<div class="lightbox-panel">
        <button type="button" class="lightbox-close" aria-label="Close preview">×</button>
        <img class="lightbox-img" src="" alt="">
        <div class="lightbox-caption">
          <div><strong class="lightbox-title"></strong><p class="lightbox-issuer"></p></div>
          <a class="btn primary lightbox-link" href="#" target="_blank" rel="noopener">Verify ↗</a>
        </div>
      </div>`;
      document.body.appendChild(lightbox);

      const closeLightbox = () => {
        lightbox.classList.remove('is-open');
        document.body.style.overflow = '';
      };

      lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox || event.target.closest('.lightbox-close')) closeLightbox();
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
      });

      cards.forEach((card) => {
        const img = card.querySelector('img');
        const title = card.querySelector('h2')?.textContent || '';
        const issuer = card.querySelector('p')?.textContent || '';
        const link = card.querySelector('a')?.getAttribute('href') || '';
        if (!img) return;
        img.classList.add('is-zoomable');
        img.setAttribute('tabindex', '0');
        img.setAttribute('role', 'button');
        img.setAttribute('aria-label', `Enlarge ${title}`);
        const openLightbox = () => {
          lightbox.querySelector('.lightbox-img').src = img.src;
          lightbox.querySelector('.lightbox-img').alt = title;
          lightbox.querySelector('.lightbox-title').textContent = title;
          lightbox.querySelector('.lightbox-issuer').textContent = issuer;
          const linkEl = lightbox.querySelector('.lightbox-link');
          if (link) {
            linkEl.href = link;
            linkEl.style.display = '';
          } else {
            linkEl.style.display = 'none';
          }
          lightbox.classList.add('is-open');
          document.body.style.overflow = 'hidden';
        };
        img.addEventListener('click', openLightbox);
        img.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openLightbox();
          }
        });
      });
    }
  }

  // Work / Experience page
  if (section && (page === 'work.html' || page === 'experience.html')) {
    const heading = section.querySelector('h1');
    if (heading && !section.querySelector('.section-intro')) {
      heading.insertAdjacentHTML('afterend', '<p class="section-intro">Professional roles and technical competencies developed across data services, applied analytics, research, and communication.</p>');
    }
    section.querySelector('.skills-section')?.remove();
  }

  // Projects page: interactive category filters + structured skill categories
  if (section && page === 'projects.html') {
    const projectGrid = section.querySelector('.grid');
    if (projectGrid && !section.querySelector('.project-filters')) {
      const cards = Array.from(projectGrid.querySelectorAll('.item-card'));
      const counts = {
        all: cards.length,
        research: cards.filter((c) => c.dataset.projectKind === 'research').length,
        software: cards.filter((c) => c.dataset.projectKind !== 'research').length
      };

      const filters = [
        ['all', 'All', counts.all],
        ['research', 'Research projects', counts.research],
        ['software', 'Software projects', counts.software]
      ].filter(([key, , count]) => key === 'all' || count > 0);

      projectGrid.insertAdjacentHTML('beforebegin', `<div class="project-filters" role="tablist" aria-label="Filter projects by type">${filters.map(([key, label, count], idx) => `<button type="button" class="filter-chip${idx === 0 ? ' is-active' : ''}" data-filter="${key}" role="tab" aria-selected="${idx === 0}">${label}<span>${count}</span></button>`).join('')}</div>`);

      section.querySelectorAll('.filter-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          const active = chip.dataset.filter;
          section.querySelectorAll('.filter-chip').forEach((btn) => {
            const selected = btn === chip;
            btn.classList.toggle('is-active', selected);
            btn.setAttribute('aria-selected', String(selected));
          });
          cards.forEach((card) => {
            const kind = card.dataset.projectKind || 'software';
            const match = active === 'all' || kind === active;
            card.style.display = match ? '' : 'none';
          });
        });
      });
    }

    const skills = data.skills || [];
    if (projectGrid && skills.length && !section.querySelector('.project-tools')) {
      const renderSkillChips = (text) => String(text || '')
        .replace(/\.$/, '')
        .split(/,\s*(?:and\s+)?|\s+and\s+/i)
        .map((item) => item.trim())
        .filter(Boolean)
        .map((item) => `<span class="chip">${esc(item)}</span>`)
        .join('');
      projectGrid.insertAdjacentHTML('afterend', `<div class="project-tools"><span class="mono">Technical skills</span><div class="grid skills-category-grid">${skills.map((skill) => `<article class="item-card skill-category-card"><h2>${esc(skill.title)}</h2><div class="chips skill-chips">${renderSkillChips(skill.description)}</div></article>`).join('')}</div></div>`);
    }
  }

  // Floating back-to-top button
  if (!document.querySelector('.back-to-top')) {
    const topBtn = document.createElement('button');
    topBtn.type = 'button';
    topBtn.className = 'back-to-top';
    topBtn.setAttribute('aria-label', 'Back to top');
    topBtn.innerHTML = '↑';
    document.body.appendChild(topBtn);
    const toggleTopBtn = () => {
      topBtn.classList.toggle('is-visible', window.scrollY > 360);
    };
    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    window.addEventListener('scroll', toggleTopBtn, { passive: true });
    toggleTopBtn();
  }

  // Smooth scroll-reveal for cards and timeline entries
  const revealTargets = document.querySelectorAll('.item-card, .cert-card, .timeline-item, .contact-tile, .research-spotlight, .contact-form-wrap, .interest-card');
  if (revealTargets.length) {
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach((el) => el.classList.add('is-revealed'));
    } else {
      revealTargets.forEach((el, idx) => {
        el.classList.add('reveal-on-scroll');
        el.style.transitionDelay = `${Math.min((idx % 4) * 55, 165)}ms`;
      });
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
      revealTargets.forEach((el) => observer.observe(el));
    }
  }

  // Subtle ambient click ripple
  document.addEventListener('click', (event) => {
    const target = event.target;
    const blocked = target.closest('a,button,input,textarea,select,article,.site-menu,.site-trigger,.quick-links,.cert-lightbox,.contact-form,.project-filters');
    if (blocked || (!target.closest('main') && target !== document.body)) return;
    const ripple = document.createElement('span');
    ripple.className = 'click-ripple';
    ripple.style.left = `${event.clientX}px`;
    ripple.style.top = `${event.clientY}px`;
    document.body.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  });
}());

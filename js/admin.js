(async function () {
  const session = await window.portfolioAdminReady;
  if (!session) return;

  const clone = (value) => JSON.parse(JSON.stringify(value));
  const nav = document.querySelector('#section-nav');
  const dashboard = document.querySelector('#dashboard');
  const title = document.querySelector('#page-title');
  const status = document.querySelector('#save-status');
  let data;

  try {
    data = await window.loadPortfolioContent({ initialize: true, userId: session.user.id });
  } catch (error) {
    console.error('Unable to load portfolio content.', error);
    status.textContent = `Could not load content: ${error.message}`;
    status.classList.add('status-error');
    return;
  }

  const sections = [
    { key: 'overview', label: 'Overview', icon: '⌂' },
    { key: 'meta', label: 'Site identity', icon: '◉' },
    { key: 'hero', label: 'Homepage', icon: '✦' },
    { key: 'about', label: 'About', icon: '◎' },
    { key: 'research', label: 'Research', icon: '⌕' },
    { key: 'projects', label: 'Projects', icon: '▦' },
    { key: 'experience', label: 'Experience', icon: '▤' },
    { key: 'skills', label: 'Skills', icon: '◈' },
    { key: 'certificates', label: 'Certificates', icon: '✓' },
    { key: 'contact', label: 'Contact', icon: '✉' }
  ];
  const sectionByKey = Object.fromEntries(sections.map((section) => [section.key, section]));
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
  }[char]));
  const getPath = (object, path) => path.split('.').reduce((value, key) => value == null ? '' : value[key], object);
  const setPath = (object, path, value) => {
    const keys = path.split('.');
    const finalKey = keys.pop();
    const target = keys.reduce((current, key) => current[key], object);
    target[finalKey] = value;
  };
  const field = (label, path, value, options = {}) => {
    const multiline = options.multiline || options.format === 'list';
    const displayValue = options.format === 'list'
      ? (Array.isArray(value) ? value.join('\n') : '')
      : value;
    const help = options.help ? `<small>${escapeHtml(options.help)}</small>` : '';
    return `<label class="field${options.full ? ' full' : ''}">
      <span>${escapeHtml(label)}</span>
      ${multiline
        ? `<textarea data-path="${escapeHtml(path)}"${options.format ? ` data-format="${options.format}"` : ''} placeholder="${escapeHtml(options.placeholder || '')}">${escapeHtml(displayValue)}</textarea>`
        : `<input data-path="${escapeHtml(path)}" type="${options.type || 'text'}" value="${escapeHtml(displayValue)}" placeholder="${escapeHtml(options.placeholder || '')}">`}
      ${help}
    </label>`;
  };
  const scalar = (label, path, value, options = {}) => field(label, path, value, { ...options, full: options.full !== false });

  const collectionSchemas = {
    projects: {
      label: 'Project',
      addLabel: 'Add project',
      fields: [
        ['Category / status', 'status'],
        ['Project name', 'title'],
        ['Period', 'period'],
        ['Project URL', 'link'],
        ['Short description', 'description', { multiline: true }],
        ['Skills / tags', 'tags'],
        ['Key highlights (one per line)', 'highlights', { format: 'list', full: true }]
      ],
      create: () => ({ status: 'New project', title: '', period: '', description: '', tags: '', link: '' })
    },
    experience: {
      label: 'Experience',
      addLabel: 'Add experience',
      fields: [
        ['Role / position', 'role'],
        ['Organization', 'company'],
        ['Period', 'period'],
        ['Description', 'description', { multiline: true, full: true }]
      ],
      create: () => ({ role: '', company: '', period: '', description: '' })
    },
    skills: {
      label: 'Skill group',
      addLabel: 'Add skill group',
      fields: [
        ['Group name', 'title'],
        ['Skills and tools', 'description', { multiline: true, full: true }]
      ],
      create: () => ({ title: '', description: '' })
    },
    certificates: {
      label: 'Certificate',
      addLabel: 'Add certificate',
      fields: [
        ['Certificate name', 'title'],
        ['Issuer / date', 'issuer'],
        ['Description', 'description'],
        ['Verification URL', 'link'],
        ['Image URL', 'image', { full: true, help: 'Use an online image URL if available.' }]
      ],
      create: () => ({ title: '', issuer: '', description: '', image: '', link: '' })
    },
    'about.info': {
      label: 'Profile detail',
      addLabel: 'Add detail',
      fields: [['Label', 'label'], ['Value', 'value']],
      create: () => ({ label: '', value: '' })
    },
    'research.outputs': {
      label: 'Research item',
      addLabel: 'Add research',
      fields: [
        ['Research type / status', 'label'],
        ['Title', 'title'],
        ['Paper or project URL', 'link'],
        ['Description', 'description', { multiline: true, full: true }],
        ['Key findings (one per line)', 'highlights', { format: 'list', full: true }]
      ],
      create: () => ({ label: 'New study', title: '', link: '', description: '', highlights: [] })
    },
    'hero.stats': {
      label: 'Homepage statistic',
      addLabel: 'Add statistic',
      fields: [['Value', 'value'], ['Label', 'label']],
      create: () => ({ value: '', label: '' })
    }
  };

  const simpleSchemas = {
    meta: {
      label: 'Site identity',
      description: 'Update the site name and browser title.',
      fields: [
        ['Your name', 'name'],
        ['Site title', 'title']
      ]
    },
    hero: {
      label: 'Homepage',
      description: 'Edit the first content visitors see on your homepage.',
      fields: [
        ['Short introduction', 'eyebrow'],
        ['Main headline', 'title'],
        ['Headline continuation', 'accent'],
        ['Introductory text', 'intro', { multiline: true }],
        ['Primary button text', 'primaryText'],
        ['Primary button link', 'primaryLink'],
        ['Secondary button text', 'secondaryText'],
        ['Secondary button link', 'secondaryLink'],
        ['Availability', 'availability'],
        ['Research card title', 'cardTitle']
      ]
    },
    about: {
      label: 'About',
      description: 'Edit your biography, education, interests, and profile details.',
      fields: [
        ['Section heading', 'heading'],
        ['Short introduction', 'intro', { multiline: true }],
        ['Biography paragraphs (one paragraph per line)', 'paragraphs', { format: 'list' }],
        ['Areas of interest (one per line)', 'chips', { format: 'list' }]
      ],
      collections: ['about.info']
    },
    research: {
      label: 'Research',
      description: 'Manage every research item shown in the public Research work section.',
      fields: [],
      collections: ['research.outputs']
    },
    contact: {
      label: 'Contact',
      description: 'Keep your contact details and social links up to date.',
      fields: [
        ['Heading', 'heading'],
        ['Introduction', 'intro', { multiline: true }],
        ['Email', 'email', { type: 'email' }],
        ['Phone', 'phone', { type: 'tel' }],
        ['LinkedIn URL', 'linkedin', { type: 'url' }],
        ['GitHub URL', 'github', { type: 'url' }],
        ['Location', 'location']
      ]
    }
  };

  const listSections = {
    projects: { label: 'Projects', description: 'Add, edit, or remove portfolio projects.', path: 'projects' },
    experience: { label: 'Experience', description: 'Add or update roles and professional experience.', path: 'experience' },
    skills: { label: 'Skills', description: 'Organize your skills and tools into groups.', path: 'skills' },
    certificates: { label: 'Certificates', description: 'Add or update certificates and verification links.', path: 'certificates' }
  };

  function renderCollection(path, source) {
    const schema = collectionSchemas[path];
    const items = getPath(source, path) || [];
    const sortable = path === 'research.outputs';
    const addButton = path === 'research.outputs'
      ? ''
      : `<button class="add-btn" type="button" data-add="${escapeHtml(path)}">+ ${escapeHtml(schema.addLabel)}</button>`;
    const description = path === 'research.outputs'
      ? 'Drag the ↕ handle to reorder research. Save changes to publish the order.'
      : 'Edit the fields below, then select Save changes.';
    const heading = path === 'research.outputs' ? 'Research work' : schema.label;
    return `<section class="nested-collection">
      <div class="nested-heading"><div><h3>${escapeHtml(heading)}</h3><p>${description}</p></div>${addButton}</div>
      <div class="form-list">${items.map((item, index) => `<article class="item-card${sortable ? ' sortable-item' : ''}"${sortable ? ` data-sort-index="${index}"` : ''}>
        <div class="item-card-head"><div class="item-card-title">${sortable ? `<span class="drag-handle" aria-label="Drag research item ${index + 1} to reorder" title="Drag to reorder">↕</span>` : ''}<strong>${escapeHtml(schema.label)} ${index + 1}</strong></div><button class="remove-btn" type="button" data-remove-path="${escapeHtml(path)}" data-index="${index}">Remove</button></div>
        <div class="fields">${schema.fields.map(([label, key, options = {}]) => field(label, `${path}.${index}.${key}`, item[key], options)).join('')}</div>
      </article>`).join('')}</div>
    </section>`;
  }

  function renderSimpleSection(key, source) {
    const schema = simpleSchemas[key];
    const fields = schema.fields.map(([label, path, options = {}]) => field(label, `${key}.${path}`, getPath(source, `${key}.${path}`), options)).join('');
    const collections = (schema.collections || []).map((path) => renderCollection(path, source)).join('');
    const addResearchButton = key === 'research'
      ? '<button class="add-btn add-research-btn" type="button" data-add="research.outputs">+ Add research</button>'
      : '';
    return `<div class="editor-card">
      <div class="editor-head"><div><span class="section-kicker">CONTENT EDITOR</span><h2>${escapeHtml(schema.label)}</h2></div>${addResearchButton}</div>
      <p class="hint">${escapeHtml(schema.description)} Changes appear on the live site only after you select <strong>Save changes</strong>.</p>
      <div class="fields">${fields}</div>${collections}
      <div class="form-error" id="form-error" role="alert"></div>
      <div class="form-actions"><button class="save-btn" id="save-section" type="button">Save changes</button><button class="ghost" id="discard-section" type="button">Discard edits</button></div>
    </div>`;
  }

  function renderListSection(key, source) {
    const schema = listSections[key];
    const itemSchema = collectionSchemas[key];
    const items = source[schema.path] || [];
    return `<div class="editor-card">
      <div class="editor-head"><div><span class="section-kicker">CONTENT EDITOR</span><h2>${escapeHtml(schema.label)}</h2></div><button class="add-btn" type="button" data-add="${schema.path}">+ ${escapeHtml(itemSchema.addLabel)}</button></div>
      <p class="hint">${escapeHtml(schema.description)} Edit each card separately, then select <strong>Save changes</strong>.</p>
      <div class="form-list">${items.map((item, index) => `<article class="item-card">
        <div class="item-card-head"><strong>${escapeHtml(item.title || item.role || item.issuer || `${itemSchema.label} ${index + 1}`)}</strong><button class="remove-btn" type="button" data-remove-path="${schema.path}" data-index="${index}">Remove</button></div>
        <div class="fields">${itemSchema.fields.map(([label, path, options = {}]) => field(label, `${schema.path}.${index}.${path}`, item[path], options)).join('')}
          ${key === 'certificates' ? `<label class="field full"><span>Upload image</span><span class="upload-box">Choose an image from your computer<input type="file" accept="image/*" data-image-file="${index}"><small data-file-name>${item.image ? 'An image is already attached' : 'No image attached yet'}</small></span></label>` : ''}
        </div>
      </article>`).join('')}</div>
      <div class="form-error" id="form-error" role="alert"></div>
      <div class="form-actions"><button class="save-btn" id="save-section" type="button">Save changes</button><button class="ghost" id="discard-section" type="button">Discard edits</button></div>
    </div>`;
  }

  function renderOverview() {
    const cards = [
      ['Projects', data.projects?.length || 0, 'projects'],
      ['Experience', data.experience?.length || 0, 'experience'],
      ['Skill groups', data.skills?.length || 0, 'skills'],
      ['Certificates', data.certificates?.length || 0, 'certificates']
    ];
    return `<section class="welcome-card"><div><span class="section-kicker">YOUR PORTFOLIO</span><h2>What would you like to update?</h2><p>Choose a section from the left. Edit its content and select <strong>Save changes</strong> to publish it to your live site.</p></div><a class="primary" href="../pages/portfolio.html" target="_blank" rel="noopener">View public site ↗</a></section>
      <div class="stats">${cards.map(([label, count, key]) => `<button class="stat-card" type="button" data-open="${key}"><span>${escapeHtml(label)}</span><strong>${count}</strong><small>Click to edit →</small></button>`).join('')}</div>
      <section class="help-card"><div class="help-icon">i</div><div><h3>How to update your portfolio</h3><ol><li>Choose a section from the left navigation.</li><li>Edit the text, links, or dates in the fields.</li><li>Select an <strong>Add</strong> button to create a new item.</li><li>Select <strong>Save changes</strong>. The status above confirms when it is live.</li></ol><p>Use <strong>Discard edits</strong> to undo unsaved changes. Download a backup before making major updates.</p></div></section>`;
  }

  function renderNavigation() {
    sections.forEach((section) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'nav-item';
      button.dataset.section = section.key;
      button.innerHTML = `<span class="nav-icon" aria-hidden="true">${section.icon}</span><span>${escapeHtml(section.label)}</span>`;
      button.addEventListener('click', () => openSection(section.key));
      nav.appendChild(button);
    });
  }

  function readForm(root, target) {
    root.querySelectorAll('[data-path]').forEach((control) => {
      const value = control.dataset.format === 'list'
        ? control.value.split(/\r?\n/).map((item) => item.trim()).filter(Boolean)
        : control.value;
      setPath(target, control.dataset.path, value);
    });
  }

  async function save(next) {
    await window.savePortfolioContent(next, session.user.id);
    data = next;
    try {
      localStorage.setItem('portfolio-content', JSON.stringify(data));
    } catch (error) {
      console.warn('Live content saved; local cache could not be updated.', error);
    }
    status.textContent = '✓ Saved to live site';
    status.classList.remove('status-error');
    status.classList.add('status-success');
  }

  function setStatusSaving() {
    status.textContent = 'Saving changes…';
    status.classList.remove('status-success', 'status-error');
  }

  function openSection(key, sectionDraft) {
    const section = sectionByKey[key];
    if (!section) return;
    document.querySelectorAll('#section-nav .nav-item').forEach((button) => {
      const active = button.dataset.section === key;
      button.classList.toggle('active', active);
      button.setAttribute('aria-current', active ? 'page' : 'false');
    });
    title.textContent = section.label;
    const draft = sectionDraft || clone(data);
    if (key === 'overview') {
      dashboard.innerHTML = renderOverview();
      dashboard.querySelectorAll('[data-open]').forEach((button) => button.addEventListener('click', () => openSection(button.dataset.open)));
      return;
    }
    const body = simpleSchemas[key] ? renderSimpleSection(key, draft) : renderListSection(key, draft);
    dashboard.innerHTML = body;
    const saveButton = dashboard.querySelector('#save-section');
    saveButton.addEventListener('click', async () => {
      readForm(dashboard, draft);
      saveButton.disabled = true;
      setStatusSaving();
      try {
        await save(clone(draft));
        openSection(key);
      } catch (error) {
        console.error('Unable to save portfolio content.', error);
        const formError = dashboard.querySelector('#form-error');
        formError.textContent = `Could not save changes: ${error.message}`;
        status.textContent = 'Save failed';
        status.classList.add('status-error');
        saveButton.disabled = false;
      }
    });
    dashboard.querySelector('#discard-section').addEventListener('click', () => openSection(key));
    dashboard.querySelectorAll('[data-add]').forEach((button) => button.addEventListener('click', () => {
      readForm(dashboard, draft);
      const path = button.dataset.add;
      const items = getPath(draft, path);
      items.push(collectionSchemas[path].create());
      openSection(key, draft);
      const lastCard = dashboard.querySelector('.item-card:last-child');
      lastCard?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }));
    dashboard.querySelectorAll('[data-remove-path]').forEach((button) => button.addEventListener('click', () => {
      readForm(dashboard, draft);
      const items = getPath(draft, button.dataset.removePath);
      items.splice(Number(button.dataset.index), 1);
      openSection(key, draft);
    }));
    dashboard.querySelectorAll('[data-sort-index]').forEach((item) => {
      const handle = item.querySelector('.drag-handle');
      handle.addEventListener('pointerdown', (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        const pointerId = event.pointerId;
        const startX = event.clientX;
        const startY = event.clientY;
        const fromIndex = Number(item.dataset.sortIndex);
        let toIndex = fromIndex;
        let dragging = false;
        const clearDragState = () => {
          document.removeEventListener('pointermove', onPointerMove);
          document.removeEventListener('pointerup', onPointerUp);
          document.removeEventListener('pointercancel', clearDragState);
          dashboard.querySelectorAll('.sortable-item').forEach((entry) => entry.classList.remove('is-dragging', 'drag-over'));
        };
        const onPointerMove = (moveEvent) => {
          if (moveEvent.pointerId !== pointerId) return;
          if (!dragging && Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) < 5) return;
          dragging = true;
          item.classList.add('is-dragging');
          const target = document.elementFromPoint(moveEvent.clientX, moveEvent.clientY)?.closest('[data-sort-index]');
          dashboard.querySelectorAll('.sortable-item').forEach((entry) => entry.classList.toggle('drag-over', entry === target));
          if (target) toIndex = Number(target.dataset.sortIndex);
        };
        const onPointerUp = (upEvent) => {
          if (upEvent.pointerId !== pointerId) return;
          clearDragState();
          if (!dragging || toIndex === fromIndex) return;
          readForm(dashboard, draft);
          const items = getPath(draft, 'research.outputs');
          const [movedItem] = items.splice(fromIndex, 1);
          items.splice(toIndex, 0, movedItem);
          openSection(key, draft);
        };
        document.addEventListener('pointermove', onPointerMove);
        document.addEventListener('pointerup', onPointerUp);
        document.addEventListener('pointercancel', clearDragState);
      });
    });
    dashboard.querySelectorAll('[data-image-file]').forEach((input) => input.addEventListener('change', () => {
      const file = input.files[0];
      if (!file) return;
      const card = input.closest('.item-card');
      if (file.size > 700 * 1024) {
        card.querySelector('[data-file-name]').textContent = 'This image is larger than 700 KB. Use an online image URL instead.';
        input.value = '';
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        card.querySelector('[data-path$=".image"]').value = reader.result;
        card.querySelector('[data-file-name]').textContent = `${file.name} added`;
      };
      reader.onerror = () => {
        card.querySelector('[data-file-name]').textContent = 'Could not read the image. Please try again.';
      };
      reader.readAsDataURL(file);
    }));
  }

  document.querySelector('#export-btn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'portfolio-backup.json';
    link.click();
    URL.revokeObjectURL(link.href);
  });
  document.querySelector('#import-file').addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!imported.meta || !imported.hero || !Array.isArray(imported.projects)) {
          throw new Error('This backup is missing required portfolio data.');
        }
        setStatusSaving();
        await save(imported);
        openSection('overview');
      } catch (error) {
        console.error('Unable to import portfolio backup.', error);
        status.textContent = `Import failed: ${error.message}`;
        status.classList.add('status-error');
      } finally {
        event.target.value = '';
      }
    };
    reader.onerror = () => {
      status.textContent = 'Could not read the file. Please try again.';
      status.classList.add('status-error');
    };
    reader.readAsText(file);
  });
  document.querySelector('#reset-btn').addEventListener('click', async () => {
    if (!confirm('Reset all content to the defaults and publish the changes to the live site?')) return;
    setStatusSaving();
    try {
      await save(clone(window.DEFAULT_PORTFOLIO_DATA));
      openSection('overview');
    } catch (error) {
      console.error('Unable to reset portfolio content.', error);
      status.textContent = `Reset failed: ${error.message}`;
      status.classList.add('status-error');
    }
  });

  renderNavigation();
  status.textContent = 'Connected to Supabase';
  status.classList.add('status-success');
  openSection('overview');
}());

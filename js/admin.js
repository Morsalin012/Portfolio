(async function () {
  const session = await window.portfolioAdminReady;
  if (!session) return;

  const clone = (value) => JSON.parse(JSON.stringify(value));
  const resumeBucketName = 'portfolio-files';
  const nav = document.querySelector('#section-nav');
  const dashboard = document.querySelector('#dashboard');
  const title = document.querySelector('#page-title');
  const status = document.querySelector('#save-status');
  let data;
  let hasUnsavedChanges = false;
  const markDirty = () => {
    hasUnsavedChanges = true;
    status.textContent = '● Unsaved changes';
    status.classList.remove('status-success', 'status-error');
  };
  const clearDirty = () => { hasUnsavedChanges = false; };
  window.addEventListener('beforeunload', (event) => {
    if (!hasUnsavedChanges) return;
    event.preventDefault();
    event.returnValue = '';
  });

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
    { key: 'contact', label: 'Contact', icon: '✉' },
    { key: 'inbox', label: 'Inbox', icon: '▤' }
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
  const dragHandle = (label, index) => `<button class="drag-handle" type="button" aria-label="Drag ${escapeHtml(label)} ${index + 1} to reorder" title="Drag to reorder"><span class="drag-grip" aria-hidden="true">⠿</span><span>Drag to reorder</span></button>`;
  const renderTextListField = (label, path, values, options = {}) => {
    const items = Array.isArray(values) ? values : [];
    return `<div class="field full text-list-field" data-text-list-path="${escapeHtml(path)}">
      <span>${escapeHtml(label)}</span>
      <div class="form-list">${items.map((value, index) => `<article class="item-card sortable-item text-list-item" data-sort-path="${escapeHtml(path)}" data-sort-index="${index}">
        <div class="item-card-head"><div class="item-card-title">${dragHandle('list item', index)}<strong>Item ${index + 1}</strong></div><button class="remove-btn" type="button" data-remove-path="${escapeHtml(path)}" data-index="${index}">Remove</button></div>
        ${options.itemMultiline
          ? `<textarea data-path="${escapeHtml(`${path}.${index}`)}">${escapeHtml(value)}</textarea>`
          : `<input data-path="${escapeHtml(`${path}.${index}`)}" type="text" value="${escapeHtml(value)}">`}
      </article>`).join('')}</div>
      <button class="add-btn" type="button" data-add-list-path="${escapeHtml(path)}">${escapeHtml(options.addLabel || 'Add item')}</button>
    </div>`;
  };

  const collectionSchemas = {
    projects: {
      label: 'Project',
      addLabel: 'Add project',
      fields: [
        ['Category / status', 'status'],
        ['Project name', 'title'],
        ['Type (research or software)', 'kind', { placeholder: 'research or software' }],
        ['Period', 'period'],
        ['GitHub URL', 'link'],
        ['Live demo URL', 'demoLink', { placeholder: 'Leave blank if unavailable' }],
        ['Research paper URL', 'paperLink', { placeholder: 'Leave blank if unavailable' }],
        ['Short description', 'description', { multiline: true, full: true }],
        ['Objective', 'objectives', { multiline: true, full: true }],
        ['Technologies used', 'tags', { full: true }],
        ['Key contributions (one per line)', 'highlights', { format: 'list', full: true }]
      ],
      create: () => ({ kind: 'software', status: 'New project', title: '', period: '', description: '', objectives: '', tags: '', link: '', demoLink: '', paperLink: '', highlights: [] })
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
    'research.interests': {
      label: 'Research interest',
      addLabel: 'Add interest',
      fields: [
        ['Interest title', 'title'],
        ['Short description', 'description', { multiline: true, full: true }]
      ],
      create: () => ({ title: '', description: '' })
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
        ['Biography paragraphs', 'paragraphs', { format: 'list', itemMultiline: true, addLabel: 'Add paragraph' }],
        ['Areas of interest', 'chips', { format: 'list', addLabel: 'Add interest' }]
      ],
      collections: ['about.info']
    },

    research: {
      label: 'Research',
      description: 'Manage your research intro, research interest cards, and publications/research outputs.',
      fields: [
        ['Research introduction', 'intro', { multiline: true, full: true }]
      ],
      collections: ['research.interests', 'research.outputs']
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
        ['Google Scholar URL', 'scholar', { type: 'url', placeholder: 'Leave blank if not available' }],
        ['ORCID URL', 'orcid', { type: 'url', placeholder: 'https://orcid.org/0000-...' }],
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
    const addButton = `<button class="add-btn" type="button" data-add="${escapeHtml(path)}">+ ${escapeHtml(schema.addLabel)}</button>`;
    const description = 'Drag an item by its handle, or focus the handle and use the arrow keys. Select Save changes to publish the order.';
    const heading = path === 'research.outputs' ? 'Research work / publications' : (path === 'research.interests' ? 'Research interests' : schema.label);
    return `<section class="nested-collection">
      <div class="nested-heading"><div><h3>${escapeHtml(heading)}</h3><p>${description}</p></div>${addButton}</div>
      <div class="form-list">${items.map((item, index) => `<article class="item-card sortable-item" data-sort-path="${escapeHtml(path)}" data-sort-index="${index}">
        <div class="item-card-head"><div class="item-card-title">${dragHandle(schema.label.toLowerCase(), index)}<strong>${escapeHtml(item.title || item.role || item.label || `${schema.label} ${index + 1}`)}</strong></div><button class="remove-btn" type="button" data-remove-path="${escapeHtml(path)}" data-index="${index}">Remove</button></div>
        <div class="fields">${schema.fields.map(([label, key, options = {}]) => options.format === 'list'
          ? renderTextListField(label, `${path}.${index}.${key}`, item[key], options)
          : field(label, `${path}.${index}.${key}`, item[key], options)).join('')}</div>
      </article>`).join('')}</div>
    </section>`;
  }

  function renderSimpleSection(key, source) {
    const schema = simpleSchemas[key];
    const fields = schema.fields.map(([label, path, options = {}]) => options.format === 'list'
      ? renderTextListField(label, `${key}.${path}`, getPath(source, `${key}.${path}`), options)
      : field(label, `${key}.${path}`, getPath(source, `${key}.${path}`), options)).join('');
    const profileImageEditor = key === 'hero'
      ? `<div class="field full profile-image-field">
          <span>Profile photo</span>
          <div class="profile-photo-control">
            <img data-profile-image-preview src="${escapeHtml(source.profileImage || '../assets/IMG_0183.JPG')}" alt="Current profile photo preview">
            <div class="profile-photo-actions">
              <label class="profile-photo-upload">Choose a new photo<input type="file" accept="image/*" data-profile-image-file></label>
              <small>Used in both the homepage and the portfolio menu.</small>
              <small data-profile-image-status>Choose an image, then select Save changes to publish it.</small>
            </div>
          </div>
        </div>`
      : '';
    const resumeEditor = key === 'hero'
      ? `<label class="field full resume-upload-field">
          <span>Resume PDF</span>
          <span class="upload-box">Choose a PDF to upload<input type="file" accept="application/pdf,.pdf" data-resume-file><small data-resume-status>${source.resume ? 'A resume is currently available on the public site.' : 'No resume uploaded yet.'}</small></span>
          ${source.resume ? `<a href="${escapeHtml(source.resume)}" target="_blank" rel="noopener">Open current resume ↗</a>` : ''}
          <small>PDF only, up to 10 MB. Uploading requires the portfolio-files Storage bucket.</small>
          <small>After choosing a file, select Save changes to publish it.</small>
        </label>`
      : '';
    const collections = (schema.collections || []).map((path) => renderCollection(path, source)).join('');
    const addResearchButton = key === 'research'
      ? '<button class="add-btn add-research-btn" type="button" data-add="research.outputs">+ Add research</button>'
      : '';
    return `<div class="editor-card">
      <div class="editor-head"><div><span class="section-kicker">CONTENT EDITOR</span><h2>${escapeHtml(schema.label)}</h2></div>${addResearchButton}</div>
      <p class="hint">${escapeHtml(schema.description)} Changes appear on the live site only after you select <strong>Save changes</strong>.</p>
      <div class="fields">${profileImageEditor}${resumeEditor}${fields}</div>${collections}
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
      <p class="hint">${escapeHtml(schema.description)} Drag any card by its handle, or use the arrow keys while focused on the handle. Select <strong>Save changes</strong> to publish the order.</p>
      <div class="form-list">${items.map((item, index) => `<article class="item-card sortable-item" data-sort-path="${escapeHtml(schema.path)}" data-sort-index="${index}">
        <div class="item-card-head"><div class="item-card-title">${dragHandle(itemSchema.label.toLowerCase(), index)}<strong>${escapeHtml(item.title || item.role || item.issuer || `${itemSchema.label} ${index + 1}`)}</strong></div><button class="remove-btn" type="button" data-remove-path="${schema.path}" data-index="${index}">Remove</button></div>
        <div class="fields">${itemSchema.fields.map(([label, path, options = {}]) => options.format === 'list'
          ? renderTextListField(label, `${schema.path}.${index}.${path}`, item[path], options)
          : field(label, `${schema.path}.${index}.${path}`, item[path], options)).join('')}
          ${key === 'certificates' ? `<label class="field full"><span>Upload image</span><span class="upload-box">Choose an image from your computer<input type="file" accept="image/*" data-image-file="${index}"><small data-file-name>${item.image ? 'An image is already attached' : 'No image attached yet'}</small></span></label>` : ''}
        </div>
      </article>`).join('')}</div>
      <div class="form-error" id="form-error" role="alert"></div>
      <div class="form-actions"><button class="save-btn" id="save-section" type="button">Save changes</button><button class="ghost" id="discard-section" type="button">Discard edits</button></div>
    </div>`;
  }

  async function uploadImageToStorage(file, folder) {
    if (!file || !file.type.startsWith('image/')) {
      throw new Error('Choose a valid image file (JPG, PNG, or WebP).');
    }
    if (file.size > 5 * 1024 * 1024) {
      throw new Error('Image must be 5 MB or smaller.');
    }
    const client = await window.getPortfolioSupabaseClient();
    if (!client) throw new Error('Supabase client is not configured.');
    const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-|-$/g, '') || 'image';
    const storagePath = `${folder}/${Date.now()}-${safeName}`;
    const storage = client.storage.from(resumeBucketName);
    const { error: uploadError } = await storage.upload(storagePath, file, {
      contentType: file.type,
      upsert: true
    });
    if (uploadError) throw uploadError;
    const { data: urlData } = storage.getPublicUrl(storagePath);
    if (!urlData || !urlData.publicUrl) throw new Error('Could not resolve uploaded image URL.');
    return urlData.publicUrl;
  }

  async function renderInboxSection() {
    dashboard.innerHTML = `<section class="panel"><div class="panel-head"><div><span class="section-kicker">CONTACT INBOX</span><h2>Messages</h2><p>Messages submitted from your public contact form.</p></div><button class="secondary" type="button" id="refresh-inbox">Refresh</button></div><div id="inbox-list"><p class="muted">Loading messages…</p></div></section>`;
    const listEl = dashboard.querySelector('#inbox-list');
    dashboard.querySelector('#refresh-inbox')?.addEventListener('click', renderInboxSection);
    try {
      const client = await window.getPortfolioSupabaseClient();
      if (!client) throw new Error('Supabase client is not configured.');
      const { data: rows, error } = await client
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      if (!rows || !rows.length) {
        listEl.innerHTML = '<p class="muted">No messages yet. When visitors submit your contact form, they will appear here.</p>';
        return;
      }
      listEl.innerHTML = `<div class="inbox-list">${rows.map((row) => `<article class="item-card inbox-card${row.is_read ? '' : ' is-unread'}" data-msg-id="${escapeHtml(row.id)}">
        <div class="item-card-head">
          <div>
            <strong>${escapeHtml(row.subject || 'Portfolio Enquiry')}</strong>
            <div class="inbox-meta">${escapeHtml(row.name)} · <a href="mailto:${escapeHtml(row.email)}">${escapeHtml(row.email)}</a> · ${escapeHtml(new Date(row.created_at).toLocaleString())}</div>
          </div>
          <div class="inbox-actions">
            <button type="button" class="secondary" data-toggle-read="${escapeHtml(row.id)}" data-current-read="${row.is_read ? 'true' : 'false'}">${row.is_read ? 'Mark unread' : 'Mark read'}</button>
            <button type="button" class="remove-btn" data-delete-msg="${escapeHtml(row.id)}">Delete</button>
          </div>
        </div>
        <p class="inbox-body">${escapeHtml(row.message).replace(/\n/g, '<br>')}</p>
      </article>`).join('')}</div>`;
      listEl.querySelectorAll('[data-toggle-read]').forEach((btn) => btn.addEventListener('click', async () => {
        const id = btn.dataset.toggleRead;
        const nextRead = btn.dataset.currentRead !== 'true';
        const { error: updErr } = await client.from('contact_messages').update({ is_read: nextRead }).eq('id', id);
        if (updErr) {
          status.textContent = `Could not update message: ${updErr.message}`;
          status.classList.add('status-error');
          return;
        }
        renderInboxSection();
      }));
      listEl.querySelectorAll('[data-delete-msg]').forEach((btn) => btn.addEventListener('click', async () => {
        if (!confirm('Delete this message permanently?')) return;
        const id = btn.dataset.deleteMsg;
        const { error: delErr } = await client.from('contact_messages').delete().eq('id', id);
        if (delErr) {
          status.textContent = `Could not delete message: ${delErr.message}`;
          status.classList.add('status-error');
          return;
        }
        renderInboxSection();
      }));
    } catch (error) {
      console.error('Unable to load contact inbox.', error);
      listEl.innerHTML = `<p class="muted">Could not load inbox: ${escapeHtml(error.message)}. Run the updated <code>supabase/schema.sql</code> in Supabase SQL Editor to enable the contact inbox.</p>`;
    }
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

  function readForm(root, target, normalizeLists = false) {
    root.querySelectorAll('[data-path]').forEach((control) => {
      const value = control.dataset.format === 'list'
        ? control.value.split(/\r?\n/).map((item) => item.trim()).filter(Boolean)
        : control.value;
      setPath(target, control.dataset.path, value);
    });
    if (normalizeLists) {
      root.querySelectorAll('[data-text-list-path]').forEach((list) => {
        const path = list.dataset.textListPath;
        const items = getPath(target, path);
        if (Array.isArray(items)) setPath(target, path, items.map((item) => String(item).trim()).filter(Boolean));
      });
    }
  }

  function prepareProfileImage(file) {
    return new Promise((resolve, reject) => {
      if (!file.type.startsWith('image/')) {
        reject(new Error('Choose a valid image file.'));
        return;
      }
      if (file.size > 15 * 1024 * 1024) {
        reject(new Error('Choose an image smaller than 15 MB.'));
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        URL.revokeObjectURL(objectUrl);
        try {
          if (!image.naturalWidth || !image.naturalHeight) throw new Error('The selected image could not be decoded.');
          const scale = Math.min(1, 1000 / image.naturalWidth, 1000 / image.naturalHeight);
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
          canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
          canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);

          let quality = 0.84;
          let result = canvas.toDataURL('image/jpeg', quality);
          while (result.length * 0.75 > 650 * 1024 && quality > 0.6) {
            quality -= 0.06;
            result = canvas.toDataURL('image/jpeg', quality);
          }
          if (result.length * 0.75 > 650 * 1024) throw new Error('This image could not be compressed enough. Try a smaller image.');
          resolve(result);
        } catch (error) {
          reject(error);
        }
      };
      image.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Could not read the selected image. Please try another file.'));
      };
      image.src = objectUrl;
    });
  }

  function moveListItem(target, path, fromIndex, toIndex) {
    const items = getPath(target, path);
    if (!Array.isArray(items) || fromIndex < 0 || fromIndex >= items.length || toIndex < 0 || toIndex >= items.length || fromIndex === toIndex) return false;
    const [item] = items.splice(fromIndex, 1);
    items.splice(toIndex, 0, item);
    return true;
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
    clearDirty();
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
    if (key === 'research') {
      draft.research = draft.research || {};
      if (!Array.isArray(draft.research.interests) || !draft.research.interests.length) {
        const defaultInterests = (window.DEFAULT_PORTFOLIO_DATA && window.DEFAULT_PORTFOLIO_DATA.research && window.DEFAULT_PORTFOLIO_DATA.research.interests) || [];
        draft.research.interests = clone(defaultInterests);
      }
      if (!Array.isArray(draft.research.outputs)) draft.research.outputs = [];
    }
    if (key === 'overview') {
      clearDirty();
      dashboard.innerHTML = renderOverview();
      dashboard.querySelectorAll('[data-open]').forEach((button) => button.addEventListener('click', () => openSection(button.dataset.open)));
      return;
    }
    if (key === 'inbox') {
      clearDirty();
      renderInboxSection();
      return;
    }
    const body = simpleSchemas[key] ? renderSimpleSection(key, draft) : renderListSection(key, draft);
    dashboard.innerHTML = body;
    if (!sectionDraft) clearDirty();
    dashboard.addEventListener('input', markDirty, { once: true });
    dashboard.addEventListener('change', markDirty, { once: true });
    const saveButton = dashboard.querySelector('#save-section');
    let profileImageProcessing = false;
    let pendingResumeFile = null;
    saveButton.addEventListener('click', async () => {
      if (profileImageProcessing) return;
      readForm(dashboard, draft, true);
      saveButton.disabled = true;
      setStatusSaving();
      try {
        const next = clone(draft);
        if (pendingResumeFile) {
          dashboard.querySelector('[data-resume-status]').textContent = 'Uploading PDF and saving…';
          const client = await window.getPortfolioSupabaseClient();
          if (!client?.storage) throw new Error('Supabase Storage is unavailable. Check the Storage setup and reload the admin panel.');
          const storage = client.storage.from(resumeBucketName);
          const storagePath = `resume/${Date.now()}.pdf`;
          const { error: uploadError } = await storage.upload(storagePath, pendingResumeFile, {
            cacheControl: '3600',
            contentType: 'application/pdf'
          });
          if (uploadError) throw new Error(`Could not upload the resume PDF: ${uploadError.message}`);
          next.resume = storage.getPublicUrl(storagePath, { download: 'Muhammad-Morsalin-Resume.pdf' }).data.publicUrl;
        }
        await save(next);
        openSection(key);
      } catch (error) {
        console.error('Unable to save portfolio content.', error);
        const formError = dashboard.querySelector('#form-error');
        formError.textContent = `Could not save changes: ${error.message}`;
        const resumeStatus = dashboard.querySelector('[data-resume-status]');
        if (resumeStatus && pendingResumeFile) resumeStatus.textContent = error.message;
        status.textContent = 'Save failed';
        status.classList.add('status-error');
        saveButton.disabled = false;
      }
    });
    dashboard.querySelector('#discard-section').addEventListener('click', () => openSection(key));
    const resumeInput = dashboard.querySelector('[data-resume-file]');
    resumeInput?.addEventListener('change', () => {
      const file = resumeInput.files[0];
      pendingResumeFile = null;
      const resumeStatus = dashboard.querySelector('[data-resume-status]');
      if (!file) return;
      if (file.type !== 'application/pdf' && !/\.pdf$/i.test(file.name)) {
        resumeStatus.textContent = 'Please choose a PDF file.';
        resumeInput.value = '';
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        resumeStatus.textContent = 'The PDF is larger than the 10 MB upload limit.';
        resumeInput.value = '';
        return;
      }
      pendingResumeFile = file;
      resumeStatus.textContent = `${file.name} is ready. Select Save changes to upload and publish it.`;
    });
    dashboard.querySelectorAll('[data-add]').forEach((button) => button.addEventListener('click', () => {
      readForm(dashboard, draft);
      const path = button.dataset.add;
      if (!Array.isArray(getPath(draft, path))) setPath(draft, path, []);
      const items = getPath(draft, path);
      items.push(collectionSchemas[path].create());
      openSection(key, draft);
      const lastCard = dashboard.querySelector('.item-card:last-child');
      lastCard?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }));
    dashboard.querySelectorAll('[data-add-list-path]').forEach((button) => button.addEventListener('click', () => {
      readForm(dashboard, draft);
      const path = button.dataset.addListPath;
      if (!Array.isArray(getPath(draft, path))) setPath(draft, path, []);
      getPath(draft, path).push('');
      openSection(key, draft);
    }));
    dashboard.querySelectorAll('[data-remove-path]').forEach((button) => button.addEventListener('click', () => {
      readForm(dashboard, draft);
      const items = getPath(draft, button.dataset.removePath);
      items.splice(Number(button.dataset.index), 1);
      openSection(key, draft);
    }));
    dashboard.querySelectorAll('[data-sort-path][data-sort-index]').forEach((item) => {
      const handle = item.querySelector('.drag-handle');
      if (!handle) return;
      handle.addEventListener('pointerdown', (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        const pointerId = event.pointerId;
        const startX = event.clientX;
        const startY = event.clientY;
        const fromIndex = Number(item.dataset.sortIndex);
        const path = item.dataset.sortPath;
        let toIndex = fromIndex;
        let dragging = false;
        const matchingItems = () => Array.from(dashboard.querySelectorAll('[data-sort-path][data-sort-index]')).filter((entry) => entry.dataset.sortPath === path);
        const clearDragState = () => {
          document.removeEventListener('pointermove', onPointerMove);
          document.removeEventListener('pointerup', onPointerUp);
          document.removeEventListener('pointercancel', clearDragState);
          matchingItems().forEach((entry) => entry.classList.remove('is-dragging', 'drag-over'));
        };
        const onPointerMove = (moveEvent) => {
          if (moveEvent.pointerId !== pointerId) return;
          if (!dragging && Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) < 5) return;
          dragging = true;
          item.classList.add('is-dragging');
          let target = document.elementFromPoint(moveEvent.clientX, moveEvent.clientY)?.closest('[data-sort-path][data-sort-index]');
          while (target && target.dataset.sortPath !== path) target = target.parentElement?.closest('[data-sort-path][data-sort-index]');
          matchingItems().forEach((entry) => entry.classList.toggle('drag-over', entry === target));
          if (target) toIndex = Number(target.dataset.sortIndex);
        };
        const onPointerUp = (upEvent) => {
          if (upEvent.pointerId !== pointerId) return;
          clearDragState();
          if (!dragging || toIndex === fromIndex) return;
          readForm(dashboard, draft);
          if (moveListItem(draft, path, fromIndex, toIndex)) openSection(key, draft);
        };
        document.addEventListener('pointermove', onPointerMove);
        document.addEventListener('pointerup', onPointerUp);
        document.addEventListener('pointercancel', clearDragState);
      });
      handle.addEventListener('keydown', (event) => {
        const offset = event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0;
        if (!offset) return;
        event.preventDefault();
        readForm(dashboard, draft);
        const fromIndex = Number(item.dataset.sortIndex);
        const toIndex = Math.max(0, Math.min(Number(getPath(draft, item.dataset.sortPath).length) - 1, fromIndex + offset));
        if (!moveListItem(draft, item.dataset.sortPath, fromIndex, toIndex)) return;
        openSection(key, draft);
        const newHandle = Array.from(dashboard.querySelectorAll('[data-sort-path][data-sort-index]'))
          .find((entry) => entry.dataset.sortPath === item.dataset.sortPath && Number(entry.dataset.sortIndex) === toIndex)
          ?.querySelector('.drag-handle');
        newHandle?.focus();
      });
    });
    const profileImageInput = dashboard.querySelector('[data-profile-image-file]');
    profileImageInput?.addEventListener('change', async () => {
      const file = profileImageInput.files[0];
      if (!file) return;
      const imageStatus = dashboard.querySelector('[data-profile-image-status]');
      const imagePreview = dashboard.querySelector('[data-profile-image-preview]');
      profileImageProcessing = true;
      saveButton.disabled = true;
      imageStatus.textContent = 'Uploading photo…';
      try {
        let imageUrl;
        try {
          imageUrl = await uploadImageToStorage(file, 'profile');
          imageStatus.textContent = `${file.name} uploaded to Storage. Select Save changes to publish it.`;
        } catch (storageError) {
          console.warn('Storage upload unavailable, using inline image.', storageError);
          imageUrl = await prepareProfileImage(file);
          imageStatus.textContent = `${file.name} is ready (local fallback). Select Save changes to publish it.`;
        }
        draft.profileImage = imageUrl;
        imagePreview.src = imageUrl;
        markDirty();
      } catch (error) {
        console.error('Unable to prepare profile photo.', error);
        imageStatus.textContent = error.message;
        profileImageInput.value = '';
      } finally {
        profileImageProcessing = false;
        saveButton.disabled = false;
      }
    });
    dashboard.querySelectorAll('[data-image-file]').forEach((input) => input.addEventListener('change', async () => {
      const file = input.files[0];
      if (!file) return;
      const card = input.closest('.item-card');
      const fileNameEl = card.querySelector('[data-file-name]');
      const urlInput = card.querySelector('[data-path$=".image"]');
      fileNameEl.textContent = 'Uploading image…';
      try {
        const publicUrl = await uploadImageToStorage(file, 'certificates');
        urlInput.value = publicUrl;
        fileNameEl.textContent = `${file.name} uploaded to Storage`;
        markDirty();
      } catch (storageError) {
        console.warn('Certificate Storage upload unavailable, falling back to inline.', storageError);
        if (file.size > 700 * 1024) {
          fileNameEl.textContent = 'Storage upload failed and image exceeds 700 KB. Run updated schema.sql or use an online URL.';
          input.value = '';
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          urlInput.value = reader.result;
          fileNameEl.textContent = `${file.name} added (inline fallback)`;
          markDirty();
        };
        reader.onerror = () => {
          fileNameEl.textContent = 'Could not read the image. Please try again.';
        };
        reader.readAsDataURL(file);
      }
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

window.DEFAULT_PORTFOLIO_DATA = {
  meta: { name: 'Muhammad Morsalin', title: 'Research in AI, Machine Learning & NLP' },
  profileImage: '../assets/IMG_0183.JPG',
  resume: '',
  hero: { eyebrow: 'Natural Language Processing · Machine Learning · Explainable AI', title: 'Muhammad Morsalin', accent: 'AI/ML Researcher', intro: 'I explore machine learning approaches for understanding complex language, developing explainable AI systems, and solving real-world problems through data-driven research.', primaryText: 'Research Interests', primaryLink: 'research.html#research-interests', secondaryText: 'Publications', secondaryLink: 'research.html#publications', availability: 'Open to research collaboration', cardTitle: 'Natural language processing & responsible AI', stats: [{ value: '10,292', label: 'Annotated BIHSD dataset instances' }, { value: '0.8007', label: 'Best ensemble Macro-F1' }, { value: '3 classes', label: 'Hate-speech classification task' }] },
  about: { heading: 'Academic profile & research direction.', intro: 'Computer Science and Engineering graduate focused on natural language processing, machine learning, and explainable AI for low-resource languages.', paragraphs: ['I completed a BSc in Computer Science and Engineering at Dhaka International University in November 2026 with a CGPA of 3.54, building a foundation in programming, algorithms, data analysis, and machine learning.', 'My undergraduate thesis, BIHSD: A Dataset for Banglish Implicit Hate Speech Detection, developed and evaluated a 10,292-comment Romanized Bangla dataset across explicit hate, implicit hate, and non-hate classes. The study compared classical machine-learning, deep-learning, transformer, and large-language-model approaches while using LIME to analyze prediction behavior and errors.', 'Alongside my thesis, my research experience includes an explainable transformer ensemble study for Bengali depression detection (manuscript under review) and an ongoing heterogeneous stacked-ensemble study on long-term air quality forecasting in Bangladesh. Professionally, I also work with multilingual data curation and validation workflows supporting AI and machine-learning systems.', 'My technical background spans Python, C, C++, and JavaScript, with experience using Scikit-learn, XGBoost, CNN, BiLSTM, BanglaBERT, mBERT, XLM-R, FastText, LIME, Git, GitHub, MongoDB, and REST APIs. My research interests center on Natural Language Processing, Machine Learning, Deep Learning, Explainable AI, multilingual and low-resource language processing, and AI for social and mental health applications. Looking ahead, I aim to pursue graduate-level research that advances reliable, interpretable, and culturally grounded language technologies.'], info: [{ label: 'Degree', value: 'BSc in CSE · CGPA 3.54' }, { label: 'Institution', value: 'Dhaka International University' }, { label: 'Graduation', value: 'November 2026' }, { label: 'Primary areas', value: 'NLP · ML · Explainable AI' }, { label: 'Location', value: 'Dhaka, Bangladesh' }], chips: ['Natural Language Processing', 'Machine Learning', 'Deep Learning', 'Explainable AI', 'Low-Resource NLP', 'AI for Social Good'] },
  research: { heading: 'BIHSD: Banglish implicit hate-speech detection.', intro: 'This completed undergraduate thesis investigates implicit hate in Romanized Bangla, where harmful intent may be indirect, context-dependent, or conveyed through coded language.', tag: 'BSc thesis · Natural Language Processing · 2026', title: 'BIHSD: A Dataset for Banglish Implicit Hate Speech Detection', description: 'This study addresses implicit hate that may not be captured by keyword-based or explicit-hate-only systems. It presents a three-class classification framework for Banglish—Explicit Hate, Implicit Hate, and Non-Hate—and develops and evaluates a 10,292-comment dataset collected from Facebook, Twitter, and YouTube. Classical machine-learning, deep-learning, transformer, and large-language-model approaches are compared; LIME is used to examine model predictions and errors.', metrics: [{ value: '10,292', label: 'Annotated comments' }, { value: '3', label: 'Classification categories' }, { value: '80.07%', label: 'Soft-voting Macro-F1' }, { value: '83.40%', label: 'Soft-voting accuracy' }], methods: 'Data quality control, annotation by four annotators, comparative model evaluation, and weighted soft voting.', focus: 'Implicit-hate detection, contextual language understanding, explainability, and low-resource NLP.', note: 'On the held-out test set, the ensemble achieved 83.12% weighted F1. Implicit-hate F1 was 0.7598, underscoring the difficulty of context-sensitive classification.', interests: [{ title: 'Natural Language Processing (NLP)', description: 'Text classification, implicit hate-speech detection, and contextual language understanding.' }, { title: 'Machine Learning', description: 'Classical models, feature engineering, XGBoost, and heterogeneous ensemble methods.' }, { title: 'Deep Learning', description: 'Neural architectures including CNN, BiLSTM, and comparative sequence modeling.' }, { title: 'Explainable Artificial Intelligence (XAI)', description: 'Interpreting model predictions and error patterns using LIME and explainable ensembles.' }, { title: 'Multilingual and Low-Resource Language Processing', description: 'BanglaBERT, mBERT, XLM-R, and FastText for Bengali and Romanized Bangla (Banglish).' }, { title: 'AI for Social and Mental Health Applications', description: 'Responsible NLP for online safety, hate-speech mitigation, and Bengali depression detection.' }], outputs: [{ label: 'Thesis', title: 'BIHSD: A Dataset for Banglish Implicit Hate Speech Detection', description: 'Undergraduate thesis examining implicit-hate classification in Romanized Bangla.' }, { label: 'Manuscript', title: 'Transformer Ensemble for Bengali Depression Detection', description: 'Manuscript under review on explainable transformer ensembles for Bengali mental-health text classification.' }, { label: 'Ongoing study', title: 'Air Quality Forecasting in Bangladesh', description: 'In-progress study of heterogeneous ensemble methods for long-term AQI forecasting.' }] },
  projects: [
    {
      kind: 'research',
      status: 'UNDER REVIEW',
      title: 'Transformer Ensemble for Bengali Depression Detection',
      description: 'An explainable weighted ensemble of mBERT, XLM-RoBERTa, and BanglaBERT; the current evaluation reports 93% accuracy.',
      objectives: 'Improve detection of depressive language cues in Bengali social-media text while keeping model decisions interpretable.',
      highlights: ['Combined mBERT, XLM-RoBERTa, and BanglaBERT via weighted ensemble learning', 'Evaluated classification reliability with reported 93% accuracy', 'Applied explainable AI analysis to inspect prediction behavior'],
      tags: 'BanglaBERT · mBERT · XLM-R · Explainable AI',
      link: '',
      demoLink: '',
      paperLink: ''
    },
    {
      kind: 'research',
      status: 'ONGOING',
      title: 'Air Quality Forecasting',
      description: 'A heterogeneous stacked-ensemble study of Bangladesh AQI trends using 25 years of hourly environmental observations.',
      objectives: 'Forecast long-term air-quality trends across Bangladesh using multi-decade hourly meteorological and pollutant data.',
      highlights: ['Prepared and analyzed 25 years of hourly environmental observations', 'Designed heterogeneous stacked-ensemble modeling experiments'],
      tags: 'Scikit-learn · XGBoost · Ensemble Learning · Time-series',
      link: '',
      demoLink: '',
      paperLink: ''
    },
    {
      kind: 'software',
      status: 'AI PROJECT',
      title: 'Resume AI',
      description: 'An AI-focused resume tool for streamlining resume creation and analysis.',
      objectives: 'Automate and assist resume structuring, review, and formatting workflows.',
      highlights: ['Built the client-facing workflow for AI-assisted resume handling', 'Structured modular code for integration with a dedicated backend server'],
      tags: 'Python · AI · Resume tools',
      period: '10/03/2024 - 20/06/2024',
      link: 'https://github.com/Morsalin012/resume-ai-main',
      demoLink: '',
      paperLink: ''
    },
    {
      kind: 'software',
      status: 'BACKEND PROJECT',
      title: 'Resume AI Server',
      description: 'A server-side API project accompanying Resume AI.',
      objectives: 'Provide reliable backend endpoints and processing logic powering Resume AI.',
      highlights: ['Designed REST API endpoints for client-server communication', 'Separated backend processing cleanly from the frontend application'],
      tags: 'JavaScript · Node.js · REST APIs',
      period: '04/10/2024 - 23/01/2025',
      link: 'https://github.com/Morsalin012/resume-ai-server-main',
      demoLink: '',
      paperLink: ''
    },
    {
      kind: 'software',
      status: 'EDUCATION PROJECT',
      title: 'Course Assistant',
      description: 'A course-assistance application built to support academic coursework workflows.',
      objectives: 'Simplify access to structured study resources and academic assistance.',
      highlights: ['Implemented core course-support features with clear navigation', 'Organized repository structure for maintainable iteration'],
      tags: 'Python · Education · Course support',
      period: '04/04/2025 - 20/07/2025',
      link: 'https://github.com/Morsalin012/CourseAssistant-main',
      demoLink: '',
      paperLink: ''
    },
    {
      kind: 'software',
      status: 'WEB APPLICATION',
      title: 'Sushi Café Web',
      description: 'A full-stack restaurant web application featuring REST APIs, MongoDB persistence, JWT authentication, Google OAuth, and a responsive interface.',
      objectives: 'Deliver a complete, responsive ordering and authentication experience for a modern café web app.',
      highlights: ['Built REST APIs backed by MongoDB persistence', 'Implemented JWT authentication and Google OAuth sign-in', 'Designed a responsive frontend across desktop and mobile'],
      tags: 'JavaScript · MongoDB · REST APIs · JWT · OAuth',
      period: '01/09/2025 - 25/12/2025',
      link: 'https://github.com/Morsalin012/sushi-cafe-web',
      demoLink: '',
      paperLink: ''
    },
    {
      kind: 'software',
      status: 'COMPILER PROJECT',
      title: 'Lexical Analyzer',
      description: 'A Flex and C implementation for source-code tokenization, with operator classification, comment handling, and function recognition.',
      objectives: 'Implement a rule-based lexical analyzer capable of accurately tokenizing structured source code.',
      highlights: ['Classified operators, identifiers, comments, and functions using Flex rules', 'Built a clean C driver for systematic tokenization testing'],
      tags: 'C · Flex · Compiler Construction',
      period: '01/09/2024 - 25/12/2025',
      link: 'https://github.com/Morsalin012/Compiler-Project',
      demoLink: '',
      paperLink: ''
    }
  ],
  experience: [{ role: 'Data Science Intern', company: 'Codveda Technologies', period: 'December 2026 – Present', description: 'Contribute to data analysis, statistical modelling, and machine-learning projects, supporting the development and evaluation of data-driven solutions.' }, { role: 'Data Service Specialist', company: 'RWS Group', period: 'September 2026 – Present', description: 'Curate, annotate, and validate multilingual datasets to support the quality and reliability of AI and machine-learning workflows.' }, { role: 'Digital Marketing Manager', company: 'SOLMARE', period: 'March–August 2024', description: 'Coordinated brand-awareness initiatives across social media, content development, paid advertising, and performance analytics.' }],
  skills: [
    { title: 'Programming', description: 'Python, C, C++, JavaScript' },
    { title: 'Machine Learning', description: 'Scikit-learn, XGBoost, Ensemble Learning, Feature Engineering' },
    { title: 'Deep Learning', description: 'CNN, BiLSTM, Neural Networks' },
    { title: 'NLP & Transformers', description: 'BanglaBERT, mBERT, XLM-R, FastText, Text Classification, LIME Explainability' },
    { title: 'Tools & Technologies', description: 'Git, GitHub, MongoDB, REST APIs' }
  ],
  certificates: [{ title: 'Python Programming: A Concise Introduction', issuer: 'Wesleyan University · Coursera · November 2025', image: 'assets/certificates/wesleyan-python-programming.jpg', link: 'https://coursera.org/verify/IUEM4IH9Y8YQ' }, { title: 'Crash Course on Python', issuer: 'Google · Coursera · October 2025', image: 'assets/certificates/google-crash-course-python.jpg', link: 'https://coursera.org/verify/S5DJ0D7SXM2M' }, { title: 'R Programming Training', issuer: 'Uexcel · February 2026', image: 'assets/certificates/r-programming-training.png', link: 'assets/certificates/r-programming-training.png' }],
  contact: { heading: 'Research and professional enquiries.', intro: 'I welcome enquiries concerning research collaboration and opportunities in artificial intelligence, natural language processing, and data science.', email: 'muhammadmorsalin12@gmail.com', phone: '+880 1701-869376', linkedin: 'https://www.linkedin.com/in/muhammad-morsalin-177538233', github: 'https://github.com/Morsalin012', scholar: '', orcid: '', location: 'Dhaka, Bangladesh' }
};
window.setPortfolioTheme = function (theme, persist = true) {
  const activeTheme = theme === 'dark' ? 'dark' : 'light';
  const themeIcons = {
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 15.1A8.4 8.4 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/><path d="M17.5 3.5v3M16 5h3"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
  };
  document.documentElement.dataset.theme = activeTheme;
  document.documentElement.style.colorScheme = activeTheme;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.content = activeTheme === 'dark' ? '#0b1119' : '#f5f8fc';
  document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
    const action = activeTheme === 'dark' ? 'Switch to light mode' : 'Switch to night mode';
    button.setAttribute('aria-label', action);
    const icon = button.querySelector('[data-theme-icon]');
    const label = button.querySelector('[data-theme-label]');
    if (icon) icon.innerHTML = themeIcons[activeTheme === 'dark' ? 'dark' : 'light'];
    if (label) label.textContent = activeTheme === 'dark' ? 'Light mode' : 'Night mode';
  });
  if (persist) {
    try {
      localStorage.setItem('portfolio-theme', activeTheme);
    } catch (error) {
      console.warn('Theme changed, but the preference could not be saved.', error);
    }
  }
};
window.initializePortfolioThemeToggle = function (button) {
  if (!button || button.dataset.themeToggleInitialized) return;
  button.dataset.themeToggleInitialized = 'true';
  button.addEventListener('click', () => {
    window.setPortfolioTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });
  window.setPortfolioTheme(document.documentElement.dataset.theme || 'light', false);
};
let initialPortfolioTheme = 'light';
try {
  initialPortfolioTheme = localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light';
} catch (error) {
  console.warn('Theme preference could not be loaded.', error);
}
window.setPortfolioTheme(initialPortfolioTheme, false);
document.querySelectorAll('[data-theme-toggle]').forEach(window.initializePortfolioThemeToggle);
window.normalizeResearchContent = function (source) {
  const content = JSON.parse(JSON.stringify(source));
  const research = content.research;
  if (!research) return content;
  if (!Array.isArray(research.interests) || !research.interests.length) {
    research.interests = JSON.parse(JSON.stringify((window.DEFAULT_PORTFOLIO_DATA && window.DEFAULT_PORTFOLIO_DATA.research && window.DEFAULT_PORTFOLIO_DATA.research.interests) || []));
  }
  if (research.workItemsMigrated) return content;

  const outputs = Array.isArray(research.outputs) ? research.outputs : [];
  const thesis = outputs.find((item) => item.title === research.title);

  if (research.title && !thesis) {
    outputs.unshift({
      label: research.tag || 'Thesis',
      title: research.title,
      link: '',
      description: research.description || ''
    });
  }

  research.outputs = outputs;
  research.workItemsMigrated = true;
  return content;
};
window.SUPABASE_CONFIG = {
  url: 'https://wkumegkwdvnfbileqzss.supabase.co',
  anonKey: 'sb_publishable_Ko_jSwzIaJiIHZx6Fj25eA_qul_yzL0'
};
let portfolioSupabasePromise;
window.getPortfolioSupabaseClient = function () {
  const { url, anonKey } = window.SUPABASE_CONFIG;
  if (!url || !anonKey || /YOUR_/i.test(url + anonKey)) return Promise.resolve(null);
  if (window.portfolioSupabase) return Promise.resolve(window.portfolioSupabase);
  if (!portfolioSupabasePromise) {
    portfolioSupabasePromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
      script.onload = () => {
        if (!window.supabase || typeof window.supabase.createClient !== 'function') {
          reject(new Error('Supabase client library did not load.'));
          return;
        }
        window.portfolioSupabase = window.supabase.createClient(url, anonKey);
        resolve(window.portfolioSupabase);
      };
      script.onerror = () => reject(new Error('Could not load the Supabase client library.'));
      document.head.appendChild(script);
    });
  }
  return portfolioSupabasePromise;
};
window.loadPortfolioContent = async function (options = {}) {
  const client = await window.getPortfolioSupabaseClient();
  if (!client) {
    if (options.initialize) throw new Error('Configure the Supabase project URL and publishable key in js/portfolio-data.js.');
    return window.getPortfolioData();
  }
  const { data, error } = await client.from('portfolio_content').select('content').eq('id', 1).maybeSingle();
  if (error) throw error;
  if (data) return window.normalizeResearchContent(data.content);
  const content = options.initialize
    ? window.getPortfolioData()
    : window.normalizeResearchContent(window.DEFAULT_PORTFOLIO_DATA);
  if (options.initialize) {
    const { error: insertError } = await client.from('portfolio_content').insert({
      id: 1,
      content,
      updated_by: options.userId
    });
    if (insertError) throw insertError;
  }
  return content;
};
window.savePortfolioContent = async function (content, userId) {
  const client = await window.getPortfolioSupabaseClient();
  if (!client) throw new Error('Supabase is not configured.');
  const { error } = await client.from('portfolio_content').upsert({
    id: 1,
    content,
    updated_by: userId,
    updated_at: new Date().toISOString()
  }, { onConflict: 'id' });
  if (error) throw error;
};
window.getPortfolioData = function () {
  try {
    const saved = localStorage.getItem('portfolio-content');
    const data = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(window.DEFAULT_PORTFOLIO_DATA));
    if (saved && Array.isArray(data.projects)) {
      const repositoryProjects = window.DEFAULT_PORTFOLIO_DATA.projects.filter((project) => project.link);
      const savedProjectsByLink = new Map(data.projects.map((project) => [project.link, project]));
      repositoryProjects.forEach((project) => {
        const savedProject = savedProjectsByLink.get(project.link);
        if (savedProject && !savedProject.period && project.period) savedProject.period = project.period;
      });
      const newProjectLinks = new Set([
        'https://github.com/Morsalin012/resume-ai-main',
        'https://github.com/Morsalin012/resume-ai-server-main',
        'https://github.com/Morsalin012/CourseAssistant-main'
      ]);
      data.projects.push(...repositoryProjects.filter((project) => newProjectLinks.has(project.link) && !savedProjectsByLink.has(project.link)));
    }
    // Migrate the earlier informal hero copy so an old localStorage snapshot
    // cannot hide the revised academic wording.
    if (data.hero) {
      if (data.hero.title === 'Studying language,' || data.hero.title === 'Language,') data.hero.title = 'Investigating language,';
      if (data.hero.accent === 'context & AI.' || data.hero.accent === 'context & computation.') data.hero.accent = 'context & intelligent systems.';
      if (data.hero.eyebrow === 'Research Student · AI & NLP') data.hero.eyebrow = 'Computer Science Graduate · AI & NLP';
    }
    return window.normalizeResearchContent(data);
  } catch {
    return JSON.parse(JSON.stringify(window.DEFAULT_PORTFOLIO_DATA));
  }
};

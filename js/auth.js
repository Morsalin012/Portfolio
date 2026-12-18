(function () {
  const app = document.querySelector('.app-shell');
  if (!app) return;

  let client;
  let resolveReady;
  let readyResolved = false;
  window.portfolioAdminReady = new Promise((resolve) => { resolveReady = resolve; });

  const settleReady = (session) => {
    if (readyResolved) return;
    readyResolved = true;
    resolveReady(session);
  };
  const lock = () => { app.setAttribute('aria-hidden', 'true'); document.body.classList.add('admin-locked'); };
  const unlock = (session) => {
    app.removeAttribute('aria-hidden');
    document.body.classList.remove('admin-locked');
    document.querySelector('.admin-auth')?.remove();
    settleReady(session);
  };
  const show = (message = '') => {
    lock();
    document.querySelector('.admin-auth')?.remove();
    const panel = document.createElement('main');
    panel.className = 'admin-auth';
    panel.innerHTML = `<section class="auth-card"><div class="auth-mark">M<span>/ CMS</span></div><p class="auth-eyebrow">Private workspace</p><h1>Admin sign in</h1><p class="auth-copy">Sign in with the admin account provisioned in Supabase.</p><form class="auth-form"><label>Email<input name="email" type="email" autocomplete="username" required></label><label>Password<input name="password" type="password" autocomplete="current-password" required></label><p class="auth-error" role="alert"></p><button class="auth-submit" type="submit">Sign in</button></form><p class="auth-note">Only an explicitly authorized admin account can edit the live portfolio.</p></section>`;
    document.body.appendChild(panel);
    panel.querySelector('.auth-error').textContent = message;
    panel.querySelectorAll('input,button').forEach((control) => { control.disabled = !client; });
    panel.querySelector('input').focus();
    panel.querySelector('form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const email = String(form.get('email') || '').trim();
      const password = String(form.get('password') || '');
      const error = panel.querySelector('.auth-error');
      const submit = panel.querySelector('.auth-submit');
      submit.disabled = true;
      error.textContent = '';
      try {
        const { data, error: signInError } = await client.auth.signInWithPassword({ email, password });
        if (signInError) throw signInError;
        const { data: admin, error: accessError } = await client
          .from('portfolio_admins')
          .select('user_id')
          .eq('user_id', data.user.id)
          .maybeSingle();
        if (accessError) throw accessError;
        if (!admin) {
          await client.auth.signOut();
          throw new Error('This account is not authorized to manage the portfolio.');
        }
        unlock(data.session);
      } catch (loginError) {
        error.textContent = loginError.message || 'Sign in failed. Please try again.';
        submit.disabled = false;
      }
    });
  };

  window.portfolioAdminLogout = async function () {
    if (!client) return;
    const { error } = await client.auth.signOut();
    if (error) {
      show(`Could not sign out: ${error.message}`);
      return;
    }
    show();
  };

  (async function initialize() {
    client = await window.getPortfolioSupabaseClient();
    if (!client) {
      show('Supabase is not configured. Add your project URL and publishable key to js/portfolio-data.js.');
      settleReady(null);
      return;
    }
    window.portfolioSupabase = client;
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    if (!data.session) {
      show();
      return;
    }
    const { data: admin, error: accessError } = await client
      .from('portfolio_admins')
      .select('user_id')
      .eq('user_id', data.session.user.id)
      .maybeSingle();
    if (accessError) throw accessError;
    if (!admin) {
      await client.auth.signOut();
      show('This account is not authorized to manage the portfolio.');
      return;
    }
    unlock(data.session);
  })().catch((error) => {
    console.error('Unable to initialize admin authentication.', error);
    show(`Unable to connect to the admin service: ${error.message}`);
    if (!client) settleReady(null);
  });
}());

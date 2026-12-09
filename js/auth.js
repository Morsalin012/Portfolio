(function () {
  const credentialKey = 'portfolio-admin-credential';
  const sessionKey = 'portfolio-admin-session';
  const app = document.querySelector('.app-shell');
  if (!app) return;

  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
  const credential = () => { try { return JSON.parse(localStorage.getItem(credentialKey) || 'null'); } catch { return null; } };
  const bytesToBase64 = (bytes) => btoa(String.fromCharCode(...new Uint8Array(bytes)));
  const base64ToBytes = (value) => Uint8Array.from(atob(value), (char) => char.charCodeAt(0));
  const makeHash = async (password, salt) => {
    const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 180000, hash: 'SHA-256' }, material, 256);
    return bytesToBase64(bits);
  };
  const equal = (left, right) => left.length === right.length && [...left].every((value, index) => value === right.charCodeAt(index));
  const lock = () => { app.setAttribute('aria-hidden', 'true'); document.body.classList.add('admin-locked'); };
  const unlock = () => { app.removeAttribute('aria-hidden'); document.body.classList.remove('admin-locked'); sessionStorage.setItem(sessionKey, 'unlocked'); document.querySelector('.admin-auth')?.remove(); };
  const show = (mode = 'login', message = '') => {
    lock();
    document.querySelector('.admin-auth')?.remove();
    const setup = mode === 'setup';
    const panel = document.createElement('main');
    panel.className = 'admin-auth';
    panel.innerHTML = `<section class="auth-card"><div class="auth-mark">M<span>/ CMS</span></div><p class="auth-eyebrow">Private workspace</p><h1>${setup ? 'Create your admin password' : 'Welcome back'}</h1><p class="auth-copy">${setup ? 'Set a password for this browser. It will never be written into the project files.' : 'Enter your private password to manage the portfolio.'}</p><form class="auth-form"><label>Password<input name="password" type="password" autocomplete="${setup ? 'new-password' : 'current-password'}" minlength="8" required></label>${setup ? '<label>Confirm password<input name="confirm" type="password" autocomplete="new-password" minlength="8" required></label>' : ''}<p class="auth-error" role="alert">${esc(message)}</p><button class="auth-submit" type="submit">${setup ? 'Save password' : 'Unlock admin'}</button></form><p class="auth-note">This protects the admin controls on this browser. Portfolio pages remain public.</p></section>`;
    document.body.appendChild(panel);
    panel.querySelector('input').focus();
    panel.querySelector('form').addEventListener('submit', async (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const password = String(form.get('password') || '');
      const error = panel.querySelector('.auth-error');
      if (password.length < 8) { error.textContent = 'Use at least 8 characters.'; return; }
      if (setup && password !== String(form.get('confirm') || '')) { error.textContent = 'The passwords do not match.'; return; }
      panel.querySelector('.auth-submit').disabled = true;
      try {
        if (setup) {
          const salt = crypto.getRandomValues(new Uint8Array(16));
          localStorage.setItem(credentialKey, JSON.stringify({ salt: bytesToBase64(salt), hash: await makeHash(password, salt), algorithm: 'PBKDF2-SHA-256', iterations: 180000 }));
          unlock();
        } else {
          const saved = credential();
          const valid = saved && equal(await makeHash(password, base64ToBytes(saved.salt)), saved.hash);
          if (!valid) { error.textContent = 'Incorrect password.'; panel.querySelector('.auth-submit').disabled = false; return; }
          unlock();
        }
      } catch { error.textContent = 'Unable to unlock this browser. Please try again.'; panel.querySelector('.auth-submit').disabled = false; }
    });
  };

  const logout = () => { sessionStorage.removeItem(sessionKey); show('login'); };
  window.portfolioAdminLogout = logout;
  if (sessionStorage.getItem(sessionKey) === 'unlocked') unlock();
  else show(credential() ? 'login' : 'setup');
}());

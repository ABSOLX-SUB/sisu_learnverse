import { hostedPreview } from './hosting.js';

// The server supplies the identity. Only device profiles use a selectable index.
// Keep Google-linked learners outside that list, including after a sign-out.
export function currentProfile(data, session) {
  if (session.user) return data.googleProfiles?.['sub:' + session.user.id] ?? null;
  if (session.clientId === null && data.active) return data.profiles[data.active];
  return null;
}

// A saved preview learner can open a class, but isn't a verified login.
export function headerAccount(session, learner, publicScene, creating, practical) {
  if (publicScene && !session.user) return 'account';
  if (learner || (!session.user && practical)) return 'profile';
  if (creating) return session.user ? 'logout' : 'hidden';
  return 'account';
}

export function addProfile(data, session, draft, move) {
  const fresh = { name: 'Guest', solved: [], best: {} };
  const learner = Object.assign(move ? data.profiles[0] : fresh, draft);
  if (move) data.profiles[0] = fresh;
  if (session.user) {
    data.googleProfiles ??= {};
    data.googleProfiles['sub:' + session.user.id] = learner;
  } else {
    data.active = data.profiles.push(learner) - 1;
  }
}

export function requiresSignIn(hash, session, profile) {
  if (profile) return false;
  if (hash === 'create') return session.clientId !== null && !session.user;
  return /^(lesson|setup)(\/|$)/.test(hash) || ['personalize', 'edit-profile'].includes(hash);
}

async function request(action, body) {
  const response = await fetch('/api/auth/' + action, {
    cache: 'no-store',
    signal: AbortSignal.timeout(15000),
    ...(body && {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }),
  });
  if (!response.ok) throw Error('Account request failed');
  return response.json();
}

export async function getSession() {
  if (hostedPreview || location.protocol === 'file:') return { clientId: null, user: null };
  try {
    return await request('session');
  } catch {
    // A failing or misconfigured server does not enable preview accounts.
    return { unavailable: true };
  }
}

export async function endSession() {
  await request('logout', {});
  window.google?.accounts?.id?.disableAutoSelect();
}

let library;
function googleIdentity() {
  if (!library) {
    library = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const timer = setTimeout(() => script.onerror(), 12000);
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.onload = () => {
        clearTimeout(timer);
        if (window.google?.accounts?.id) resolve(window.google.accounts.id);
        else script.onerror();
      };
      script.onerror = () => {
        clearTimeout(timer);
        library = null;
        script.remove();
        reject(Error('Google is unavailable'));
      };
      document.head.appendChild(script);
    });
  }
  return library;
}

const googleLogo = `<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20">
  <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.09-1.92 3.27-4.75 3.27-8.1z"/>
  <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77c-.98.66-2.23 1.05-3.71 1.05-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23z"/>
  <path fill="#fbbc05" d="M5.84 14.1a6.62 6.62 0 0 1 0-4.2V7.06H2.15a11.02 11.02 0 0 0 0 9.88z"/>
  <path fill="#ea4335" d="M12 5.37c1.62 0 3.07.56 4.21 1.65l3.15-3.15A10.57 10.57 0 0 0 12 1a11 11 0 0 0-9.85 6.06L5.84 9.9C6.71 7.3 9.14 5.37 12 5.37z"/>
</svg>`;

export function signInDialog({
  panel,
  show,
  icon,
  safe,
  profiles,
  activeProfile,
  onSession,
  onLocal,
  onCreate,
}) {
  show(`<section class="signIn">
    <div class="signInBody">
      <img src="assets/brand1.webp" width="94" alt="Sisu">
      <h2 id="signInTitle">${hostedPreview ? 'Student profiles' : 'Log in or sign up'}</h2>
      <p>${hostedPreview ? 'Use a profile on this device to explore guided lessons and labs.' : 'Continue learning or set up a new student profile.'}</p>
      <div class="signInOptions" aria-live="polite"></div>
    </div>
  </section>`);
  panel.setAttribute('aria-labelledby', 'signInTitle');
  panel.addEventListener('close', () => panel.removeAttribute('aria-labelledby'), { once: true });
  const options = panel.querySelector('.signInOptions');
  const active = () => panel.open && options.isConnected;
  function retry(message) {
    if (!active()) return;
    options.innerHTML = `<p role="alert">${message}</p><button class="primary">Try again</button>`;
    options.querySelector('button').onclick = offer;
  }
  function localPreview() {
    const saved = profiles.slice(1);
    const googleOption = hostedPreview
      ? ''
      : `<button class="googlePreview" disabled>${googleLogo} Continue with Google</button>
      <small>Google sign-in isn’t configured for this preview.</small>
      <div class="localDivider">On this device</div>`;
    options.innerHTML = `${googleOption}
      ${
        saved.length
          ? `<select aria-label="Local profile">${saved.map((p, i) => `<option value="${i + 1}" ${activeProfile === i + 1 ? 'selected' : ''}>${safe(p.name)}</option>`).join('')}</select>
        <button class="primary" id="useLocal">Continue with this profile ${icon('right')}</button>`
          : ''
      }
      <button id="startLocal" class="${saved.length ? 'addLocal' : 'primary'}">Create a local profile ${icon(saved.length ? 'plus' : 'right')}</button>
      ${activeProfile && profiles[activeProfile] ? `<button class="manageLocal" data-act="profile">Manage ${safe(profiles[activeProfile].name)}’s profile</button>` : ''}
      <small>Your profile and progress stay in this browser.</small>`;
    options.querySelector('#startLocal').onclick = onCreate;
    if (saved.length)
      options.querySelector('#useLocal').onclick = () =>
        onLocal(Number(options.querySelector('select').value));
  }
  async function offer() {
    options.textContent = 'Checking sign-in options…';
    const session = await getSession();
    if (!active()) return;
    if (session.unavailable) return retry('Sign-in is unavailable. Please check the Sisu server.');
    if (session.user) return onSession(session);
    if (session.clientId === null) return localPreview();
    options.textContent = 'Connecting to Google…';
    try {
      const googleId = await googleIdentity();
      if (!active()) return;
      options.innerHTML =
        '<div class="googleEntry"></div><small>Your learning progress stays in this browser.</small>';
      const entry = options.querySelector('.googleEntry');
      googleId.initialize({
        client_id: session.clientId,
        nonce: session.nonce,
        callback: async ({ credential }) => {
          if (!active() || !entry.isConnected) return;
          options.textContent = 'Signing in…';
          try {
            const { user } = await request('google', { credential });
            const confirmed = await getSession();
            if (!confirmed.user || confirmed.user.id !== user.id)
              return retry('Couldn’t keep you signed in. Allow cookies for Sisu and try again.');
            if (active()) onSession(confirmed);
          } catch {
            retry('We couldn’t verify your sign-in. Please try again.');
          }
        },
      });
      googleId.renderButton(entry, {
        text: 'continue_with',
        theme: 'outline',
        shape: 'pill',
        size: 'large',
        width: Math.min(400, entry.clientWidth),
      });
    } catch {
      retry('Couldn’t connect to Google. Check your connection and try again.');
    }
  }
  offer();
}

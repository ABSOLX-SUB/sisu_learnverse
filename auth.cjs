const { randomBytes } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { OAuth2Client } = require('google-auth-library');

const nonceSeconds = 15 * 60;
const sessionSeconds = 24 * 60 * 60;
const randomId = () => randomBytes(32).toString('base64url');

function readClientId() {
  if (process.env.GOOGLE_CLIENT_ID) return process.env.GOOGLE_CLIENT_ID.trim();
  try {
    return readFileSync(join(__dirname, '.local', 'google-client-id.txt'), 'utf8').trim() || null;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return null;
  }
}

function send(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(value));
  return true;
}

async function readCredential(req) {
  let body = '';
  req.setEncoding('utf8');
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 16384) throw Error('Too large');
  }
  return JSON.parse(body)?.credential;
}

// The local server holds only pending sign-in challenges and verified identities.
// The browser receives a new opaque cookie upon login, never the token as a cookie.
function createAuth({ getClientId = readClientId, transporterOptions } = {}) {
  const google = new OAuth2Client({
    issuers: ['accounts.google.com', 'https://accounts.google.com'],
    transporterOptions: { timeout: 8000, ...transporterOptions },
  });
  const sessions = new Map();

  // Return false only when a request may continue to the tutor.
  return async function auth(req, res, path) {
    let clientId;
    try {
      clientId = getClientId();
      if (clientId !== null && !/^[\w.-]+\.apps\.googleusercontent\.com$/.test(clientId))
        throw Error('Invalid client ID');
    } catch {
      return send(res, 503, 'Check the Google sign-in configuration.');
    }

    const { host, origin, cookie } = req.headers;
    const protocol = req.socket.encrypted ? 'https://' : 'http://';
    const cookieName = '__Host-sisu-' + req.socket.localPort + '=';
    const id = cookie
      ?.split(/;\s*/)
      .find((s) => s.startsWith(cookieName))
      ?.slice(cookieName.length);
    for (const [key, item] of sessions) {
      if (item.expires <= Date.now() || item.clientId !== clientId) sessions.delete(key);
    }
    const current = sessions.get(id);
    const user = current?.user ?? null;
    if (!path.startsWith('/api/auth/')) {
      if (!clientId || user) return false;
      return send(res, 401, 'Sign in again to continue.');
    }

    // The Google popup returns its credential to our same-origin JS callback.
    if (
      !/^(localhost|127\.0\.0\.1):\d+$/.test(host) ||
      (origin && origin !== protocol + host) ||
      (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin')
    )
      return send(res, 403, 'Local access only.');

    function issue(details, seconds) {
      sessions.delete(id);
      const key = seconds ? randomId() : '';
      if (seconds)
        sessions.set(key, { ...details, clientId, expires: Date.now() + seconds * 1000 });
      res.setHeader(
        'Set-Cookie',
        cookieName + key + '; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=' + seconds,
      );
    }
    if (path === '/api/auth/session' && req.method === 'GET') {
      let nonce = current?.nonce ?? null;
      if (clientId && !current) {
        nonce = randomId();
        issue({ nonce }, nonceSeconds);
      }
      return send(res, 200, { clientId, user, nonce });
    }
    if (path !== '/api/auth/logout' && path !== '/api/auth/google')
      return send(res, 404, 'Unknown sign-in action.');
    if (req.method !== 'POST') return send(res, 405, 'Use POST.');
    if (!origin || !/^application\/json(?:;|$)/i.test(req.headers['content-type']))
      return send(res, 403, 'Use a same-origin JSON request.');
    if (path === '/api/auth/logout') {
      issue(null, 0);
      return send(res, 200, { user: null });
    }
    if (!clientId) return send(res, 503, 'Google sign-in is not configured.');
    if (!current?.nonce) return send(res, 401, 'Start Google sign-in again.');
    try {
      const credential = await readCredential(req);
      if (typeof credential !== 'string' || !/^[\w-]+\.[\w-]+\.[\w-]+$/.test(credential))
        return send(res, 400, 'Missing or invalid Google credential.');
      const ticket = await google.verifyIdToken({ idToken: credential, audience: clientId });
      const claims = ticket.getPayload();
      // Re-check the challenge after verification in case a parallel request used it.
      if (
        current !== sessions.get(id) ||
        current.expires <= Date.now() ||
        claims.nonce !== current.nonce ||
        claims.exp * 1000 <= Date.now() ||
        typeof claims.sub !== 'string' ||
        !claims.sub ||
        claims.email_verified !== true ||
        typeof claims.email !== 'string' ||
        !claims.email
      )
        return send(res, 401, 'Start Google sign-in again.');
      const user = { id: claims.sub, name: claims.name || '', email: claims.email };
      issue({ user }, sessionSeconds);
      return send(res, 200, { user });
    } catch {
      // Verification errors may contain credentials. Never log or return them.
      return send(res, 401, 'Could not verify Google sign-in. Please try again.');
    }
  };
}

module.exports = { createAuth };

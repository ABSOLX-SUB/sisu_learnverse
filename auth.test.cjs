const test = require('node:test');
const assert = require('node:assert/strict');
const { generateKeyPairSync, sign } = require('node:crypto');
const { createServer } = require('node:http');
const { once } = require('node:events');
const { createAuth } = require('./auth.cjs');

const clientId = '123-sisu.apps.googleusercontent.com';
const { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const user = { id: '123456789', email: 'student@example.org', name: 'Student' };
const encode = (data) => Buffer.from(JSON.stringify(data)).toString('base64url');

function token(nonce, overrides = {}) {
  const now = Math.floor(Date.now() / 1000);
  const claims = {
    iss: 'https://accounts.google.com',
    aud: clientId,
    sub: user.id,
    name: user.name,
    email: user.email,
    email_verified: true,
    iat: now,
    exp: now + 1800,
    nonce,
    ...overrides,
  };
  const data = encode({ alg: 'RS256', kid: 'test' }) + '.' + encode(claims);
  return data + '.' + sign('sha256', Buffer.from(data), privateKey).toString('base64url');
}

async function fixture(t, getClientId = () => clientId) {
  // Use the real Google verifier with a local certificate transport.
  const auth = createAuth({
    getClientId,
    transporterOptions: {
      adapter: async () => ({
        status: 200,
        headers: new Headers({ 'Cache-Control': 'max-age=300' }),
        data: { test: publicKey.export({ type: 'spki', format: 'pem' }) },
      }),
    },
  });
  const server = createServer(async (req, res) => {
    if (!(await auth(req, res, req.url))) res.end('"tutor"');
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  const origin = 'http://127.0.0.1:' + server.address().port;
  return async (path, cookie = '', data, headers = {}) => {
    const result = await fetch(origin + '/api/' + path, {
      method: data === undefined ? 'GET' : 'POST',
      headers: { origin, cookie, 'content-type': 'application/json', ...headers },
      body: JSON.stringify(data),
    });
    const issued = result.headers.get('set-cookie');
    return {
      status: result.status,
      data: await result.json(),
      issued,
      cookie: issued?.split(';')[0],
    };
  };
}

test('Unconfigured preview works locally, changes take effect and malformed config fails closed', async (t) => {
  let current = null;
  const request = await fixture(t, () => current);
  const guest = await request('auth/session');
  assert.deepEqual(guest.data, { clientId: null, nonce: null, user: null });
  assert.equal(guest.issued, null);
  assert.equal((await request('auth/google', '', {})).status, 503);
  assert.equal((await request('teach', '', {})).data, 'tutor');
  current = 'bad configuration';
  assert.equal((await request('auth/session')).status, 503);
  assert.equal((await request('teach', '', {})).status, 503);
  current = clientId;
  assert.equal((await request('auth/session')).data.clientId, clientId);
  assert.equal((await request('teach', '', {})).status, 401);
});

test('Login rotates the cookie and grants tutor access until logout', async (t) => {
  const request = await fixture(t);
  const challenge = await request('auth/session');
  assert.ok(challenge.data.nonce);
  assert.deepEqual((await request('auth/session', challenge.cookie)).data, challenge.data);
  for (const path of ['teach', 'say', 'pdf', 'captions']) {
    const denied = await request(path, challenge.cookie, {});
    assert.equal(denied.status, 401);
    assert.equal(denied.data, 'Sign in again to continue.');
  }
  const body = { credential: token(challenge.data.nonce) };
  const login = await request('auth/google', challenge.cookie, body);
  assert.deepEqual(login.data, { user });
  assert.notEqual(login.cookie, challenge.cookie);
  assert.match(login.issued, /HttpOnly; Secure; SameSite=Strict/);
  assert.equal((await request('auth/google', challenge.cookie, body)).status, 401);
  const session = await request('auth/session', login.cookie);
  assert.deepEqual(session.data, { clientId, user, nonce: null });
  assert.equal((await request('teach', login.cookie, {})).data, 'tutor');
  const logout = await request('auth/logout', login.cookie, {});
  assert.deepEqual(logout.data, { user: null });
  assert.match(logout.issued, /Max-Age=0/);
  assert.equal((await request('teach', login.cookie, {})).status, 401);
  assert.equal((await request('auth/session', login.cookie)).data.user, null);
});

test('Login rejects invalid signatures, issuer, audience, nonce, subject, email or expiry', async (t) => {
  const request = await fixture(t);
  const { data, cookie } = await request('auth/session');
  const signed = (claims) => token(data.nonce, claims);
  for (const credential of [
    signed().split('.').slice(0, 2).join('.') + '.invalid',
    signed({ iss: 'googleapis.com' }),
    signed({ aud: 'other-client' }),
    signed({ nonce: 'other-session' }),
    signed({ sub: '' }),
    signed({ email_verified: false }),
    signed({ exp: Math.floor(Date.now() / 1000) - 1 }),
  ]) {
    const result = await request('auth/google', cookie, { credential });
    assert.equal(result.status, 401);
    assert.equal(result.issued, null);
    assert.ok(!result.data.includes(credential));
  }
  assert.equal((await request('auth/session', cookie)).data.user, null);
});

test('Cross-origin and non-JSON logins or logouts are refused', async (t) => {
  const request = await fixture(t);
  const { data, cookie } = await request('auth/session');
  for (const path of ['auth/google', 'auth/logout']) {
    for (const headers of [
      { origin: 'https://example.org' },
      { origin: '' },
      { 'content-type': 'text/plain' },
    ]) {
      const result = await request(path, cookie, { credential: token(data.nonce) }, headers);
      assert.equal(result.status, 403);
      assert.equal(result.issued, null);
    }
  }
});

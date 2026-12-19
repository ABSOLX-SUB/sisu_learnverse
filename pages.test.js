import test from 'node:test';
import assert from 'node:assert/strict';

test('Pages offers local profiles and never sends questions to the host', async (t) => {
  globalThis.document = { documentElement: { dataset: { hosting: 'pages' } } };
  globalThis.location = { protocol: 'https:', hostname: 'absolx-sub.github.io' };
  t.after(() => {
    delete globalThis.document;
    delete globalThis.location;
  });
  const fetch = t.mock.method(globalThis, 'fetch', async () => {
    throw new Error('Unexpected network request');
  });
  const { getSession } = await import('./src/account.js');
  const { writeAnswer } = await import('./src/board.js');
  assert.deepEqual(await getSession(), { clientId: null, user: null });
  await assert.rejects(writeAnswer('A question', {}), /local Sisu website/);
  assert.equal(fetch.mock.callCount(), 0);
});

import test from 'node:test';
import assert from 'node:assert/strict';

import { access, wallet, start, loadPreview, previewActive } from './src/credits.js';
import { selection, courses, hasAccess } from './src/subjects.js';
import { mySubjects } from './src/catalog.js';

const local = { hostname: '127.0.0.1', protocol: 'http:' };
const until = Date.now() + 86400000;
const config = (until) => async () => Response.json({ until });

test('preview is limited to the local site and requires a valid deadline within 24 hours', async () => {
  await loadPreview({ ...local, hostname: 'example.com' }, config(until));
  assert.equal(previewActive(), false);
  for (const invalid of [0, 'invalid', until + 86400000]) {
    await loadPreview(local, config(invalid));
    assert.equal(previewActive(), false);
  }
  await loadPreview(local, async () => new Response(null, { status: 204 }));
  assert.equal(previewActive(), false);
});

test('preview opens both products in every syllabus and language without using the wallet', async () => {
  await loadPreview(local, config(until));
  for (const medium of ['en', 'si']) {
    const learner = { catalog: { medium } };
    const w = wallet(learner);
    w.free = 0;
    w.trials = { maths: 1, physics: 1 };
    const before = structuredClone(w);
    for (const subject of courses) {
      for (const product of ['lesson', 'game']) {
        assert.equal(selection(product + '/' + subject.id, learner).subject, subject);
        assert.equal(hasAccess(learner, product, subject, until - 1), true);
        assert.equal(hasAccess(learner, product, subject, until), false);
      }
    }
    assert.equal(access(learner, 'lesson', courses[0], until - 1, 'unknown'), 'invalid');
    assert.equal(selection('game/unknown', learner).subject, null);
    assert.deepEqual(mySubjects(learner), []);
    assert.deepEqual(w, before);
  }
});

test('preview protects credits, trials, purchases and existing library entries', async () => {
  await loadPreview(local, config(until));
  const learner = { savedSubjects: ['lesson/maths'] };
  const w = wallet(learner);
  w.owned.push('physics');
  w.trials.it = until + 1;
  const before = structuredClone(w);
  const chemistry = courses.find((s) => s.id === 'chemistry');
  assert.equal(start(learner, 'lesson', chemistry, 'spend'), false);
  assert.equal(start(learner, 'game', chemistry, 'pick'), false);
  assert.equal(start(learner, 'game', chemistry, 'buy'), false);
  const entries = mySubjects(learner).map((e) => e.key);
  assert.deepEqual(entries.sort(), ['game/it', 'game/physics', 'lesson/maths']);
  assert.deepEqual(w, before);
  assert.equal(access(learner, 'lesson', chemistry, until), 'spend');
  assert.equal(access(learner, 'game', chemistry, until), 'pick');
  assert.equal(access(learner, 'game', courses.find((s) => s.id === 'physics'), until), 'owned');
});

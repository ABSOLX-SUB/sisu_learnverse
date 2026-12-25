import test from 'node:test';
import assert from 'node:assert/strict';
import {
  job,
  newVernier,
  read,
  mark,
  opening,
  vernierAction,
  canSlide,
  diameter,
} from './src/et/vernier-state.js';
import { scaleSheet } from './src/et/vernier-scale.js';
import { manufacturingJobs } from './src/et/manufacturing.js';
import { bank, canPlay, earned } from './src/et/workshop.js';

function act(s, ...actions) {
  for (const a of actions) vernierAction(s, ...(Array.isArray(a) ? a : [a]));
  return s;
}
const fit = () => act(newVernier(), 'start', ['gap', 0], 'check', 'ans0');
const measure = () => act(fit(), ['gap', 1900], 'ring', ['gap', 0], 'check', 'lock');

test('S3 vernier aligns to one main graduation at every attainable opening', () => {
  for (let gap = 0; gap <= opening; gap += 2) {
    const { main, match, raw } = read(gap);
    assert.ok(Number.isInteger(match) && match >= 0 && match < 50);
    assert.equal(raw, 100 * main + match * 2);
    const reference = (main + match) * 100;
    assert.equal(mark(gap, match), reference);
    assert.equal(mark(gap, match + 1), reference + 98);
  }
  assert.deepEqual(read(0), { main: 0, match: 2, raw: 4, correct: 0 });
  assert.deepEqual(read(diameter), { main: 12, match: 17, raw: 1234, correct: 1230 });
});
test('S3 requires empty, closed jaws and subtraction of positive zero error', () => {
  const s = act(
    newVernier(),
    'start',
    'ring',
    ['gap', 1],
    ['gap', -2],
    ['gap', opening + 2],
    'check',
  );
  assert.equal(s.stage, 'zero');
  assert.equal(s.loaded, false);
  assert.equal(s.gap, 2100);
  act(s, ['gap', 0], 'check', 'ans1', ['gap', 1200]);
  assert.equal(s.note, 'correction');
  assert.equal(s.gap, 0);
  assert.equal(earned(s.errors), 2);
  act(s, 'ans0');
  assert.equal(s.stage, 'fit');
});
test('S3 requires clearance to insert the ring, contact to advance and lock to read', () => {
  const s = act(fit(), ['gap', diameter], 'ring', 'check');
  assert.equal(s.note, 'open');
  assert.ok(!s.loaded);
  act(s, ['gap', diameter + 2], 'ring', 'check');
  assert.equal(s.stage, 'fit');
  act(s, ['gap', 0], 'ring', 'check');
  assert.equal(s.stage, 'lock');
  assert.equal(s.gap, diameter);
  act(s, 'lock', ['gap', 2000], 'ring', 'check');
  assert.ok(s.locked && s.loaded && !canSlide(s));
  assert.equal(s.gap, diameter);
  assert.equal(s.stage, 'main');
});
test('S3 selectable scale marks map to each row and wrong answers stay on the same reading', () => {
  const s = measure();
  for (const [key, value, bad] of [
    ['main', 12, 13],
    ['match', 17, 16],
    ['raw', 1234, 1232],
    ['correct', 1230, 1238],
  ]) {
    if (key === 'main' || key === 'match') {
      const svg = scaleSheet(s, (en) => en);
      assert.equal(svg.match(/data-num=/g).length, 7);
      assert.ok(svg.includes('data-num="' + value + '"'));
    }
    act(s, [key, bad], 'check');
    assert.equal(s.stage, key);
    assert.equal(s.note, key);
    act(s, [key, value], 'check');
    assert.equal(s.note, '');
  }
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 1);
  assert.deepEqual(act(s, 'reset'), newVernier());
});
test('S3 is gated by S2 and the corrected measurement earns stars toward S4', () => {
  const learner = {};
  for (const j of manufacturingJobs.slice(0, 6)) bank(learner, j, 3);
  assert.ok(!canPlay(learner, manufacturingJobs, 7));
  bank(learner, manufacturingJobs[6], 3);
  assert.ok(canPlay(learner, manufacturingJobs, 7));
  assert.ok(!canPlay(learner, manufacturingJobs, 8));
  const s = act(
    measure(),
    ['main', 12],
    'check',
    ['match', 17],
    'check',
    ['raw', 1234],
    'check',
    ['correct', 1230],
    'check',
  );
  assert.equal(s.stage, 'won');
  bank(learner, job, earned(s.errors));
  assert.equal(learner.yard['skill--S3'], 3);
  assert.equal(manufacturingJobs[8].code, 'S4');
  assert.ok(canPlay(learner, manufacturingJobs, 8));
});

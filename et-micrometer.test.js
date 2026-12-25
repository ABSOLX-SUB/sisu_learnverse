import test from 'node:test';
import assert from 'node:assert/strict';
import { bank, canPlay, earned } from './src/et/workshop.js';
import { manufacturingJobs } from './src/et/manufacturing.js';
import {
  micrometerAction,
  job,
  newMicrometer,
  read,
  turn,
  travel,
  samples,
  canTurn,
} from './src/et/micrometer-state.js';
import { micrometerScale, micrometerDiagram } from './src/et/micrometer-scale.js';

function act(s, ...steps) {
  for (const a of steps) micrometerAction(s, ...(Array.isArray(a) ? a : [a]));
  return s;
}
const load = () => act(newMicrometer(), 'start', 'ans0', ['gap', 0], 'check');
const fit = (s) =>
  act(s, ['gap', 550], 'wire', ['gap', 0], 'ratchet', 'ratchet', 'ratchet', 'lock');
const finish = (s, whole, part, n) =>
  act(s, ['sleeve', whole], 'check', ['thimble', part], 'check', ['size', n], 'check');

test('S4 screw completes a revolution at each half mm, including the wrap to zero', () => {
  for (let gap = 0; gap <= travel; gap++) {
    const r = read(gap);
    assert.equal(r.sleeve + r.thimble, gap);
    assert.ok(r.thimble >= 0 && r.thimble < 50);
    assert.equal(r.sleeve % 50, 0);
    assert.equal(read(gap + turn).thimble, r.thimble);
  }
  assert.equal(read(samples.A).sleeve, job.actions[1].target * 100);
  assert.equal(read(samples.A).thimble, job.actions[2].target);
});
test('S4 starts with pitch and empty zero check, then requires insertion clearance', () => {
  const s = act(newMicrometer(), 'start', 'ans2', 'check', 'lock');
  assert.equal(s.note, 'pitch');
  assert.equal(earned(s.errors), 2);
  act(s, 'ans0', 'wire', 'check');
  assert.equal(s.stage, 'zero');
  assert.ok(!s.loaded);
  act(s, ['gap', 0], 'check', ['gap', 273], 'wire');
  assert.ok(!s.loaded);
  assert.equal(s.note, 'open');
  act(s, ['gap', 274], 'wire', 'ratchet');
  assert.ok(s.loaded);
  assert.equal(s.note, 'close');
  assert.equal(s.clicks, 0);
});
test('S4 ratchet slips only in contact and reopening resets the count', () => {
  const s = act(load(), ['gap', 900]);
  assert.equal(s.gap, travel);
  act(s, 'wire', ['gap', -10], 'ratchet', 'ratchet', 'lock');
  assert.equal(s.stage, 'contact');
  assert.equal(s.gap, 273);
  act(s, ['gap', 274]);
  assert.equal(s.clicks, 0);
  act(s, ['gap', 270], 'ratchet', 'ratchet', 'ratchet');
  assert.equal(s.stage, 'lock');
  assert.ok(!canTurn(s));
  act(s, 'lock', ['gap', 500], 'wire', 'check');
  assert.equal(s.gap, 273);
  assert.ok(s.locked && s.loaded);
  assert.equal(s.stage, 'sleeve');
});
test('S4 explanations stay on the missed reading and replay clears attempts', () => {
  const s = fit(load());
  for (const [step, wrong, right] of [
    ['sleeve', 200, 250],
    ['thimble', 24, 23],
    ['size', 223, 273],
  ]) {
    act(s, [step, wrong], 'check');
    assert.equal(s.stage, step);
    assert.equal(s.note, step);
    act(s, [step, right], 'check');
    assert.equal(s.note, '');
  }
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 1);
  assert.deepEqual(act(s, 'reset'), newMicrometer());
});
test('S4 extra wires cross whole and half marks with selectable matching ticks', () => {
  const s = load();
  for (const [wire, whole, part, n] of [
    ['A', 250, 23, 273],
    ['B', 300, 8, 308],
    ['C', 150, 46, 196],
  ]) {
    assert.equal(s.wire, wire);
    assert.equal(s.gap, 0);
    assert.ok(!micrometerDiagram(s).includes('NaN'));
    fit(s);
    assert.equal(s.gap, n);
    assert.ok(micrometerScale(s).includes('data-num="' + whole + '"'));
    act(s, ['sleeve', whole], 'check');
    assert.ok(micrometerScale(s).includes('data-num="' + part + '"'));
    act(s, ['thimble', part], 'check', ['size', n], 'check');
    assert.equal(s.stage, 'won');
    act(s, 'practice');
  }
  assert.equal(s.stage, 'won');
});
test('S4 follows S3, a perfect reading earns three stars and opens S5', () => {
  const learner = {};
  for (const j of manufacturingJobs.slice(0, 7)) bank(learner, j, 3);
  assert.ok(!canPlay(learner, manufacturingJobs, 8));
  bank(learner, manufacturingJobs[7], 3);
  assert.ok(canPlay(learner, manufacturingJobs, 8));
  assert.ok(!canPlay(learner, manufacturingJobs, 9));
  const s = finish(fit(load()), 250, 23, 273);
  assert.equal(s.stage, 'won');
  bank(learner, job, earned(s.errors));
  assert.equal(learner.yard['skill--S4'], 3);
  assert.ok(canPlay(learner, manufacturingJobs, 9));
  assert.equal(manufacturingJobs[9].code, 'S5');
});

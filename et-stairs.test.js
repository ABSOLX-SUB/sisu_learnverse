import test from 'node:test';
import assert from 'node:assert/strict';
import { job, newStairs, stairAction, reading, pair, tests } from './src/et/stairs-state.js';
import { bank, canPlay, earned } from './src/et/workshop.js';
import { installationJobs } from './src/et/installation.js';

function act(s, ...keys) {
  for (const key of keys) {
    if (typeof key === 'number') stairAction(s, 'answer', key);
    else stairAction(s, key);
  }
  return s;
}
function record() {
  const s = act(newStairs(), 'start');
  for (const [i, key] of ['A', 'B', 'A', 'B'].entries()) {
    assert.equal(s.stage, tests[i]);
    assert.equal(s.mask, job.actions[i].start);
    act(s, key, 'check');
  }
  assert.equal(s.stage, 'pairs');
  assert.deepEqual(s.log.map(pair), ['10', '11', '01', '00']);
  return s;
}
test('7.7.2 either rocker reverses the lamp from every healthy position', () => {
  const s = newStairs();
  for (let mask = 0; mask < 4; mask++) {
    s.mask = mask;
    const { a, b, on } = reading(s);
    assert.equal(on, a === b);
    assert.equal(pair(mask), String(a) + b);
    for (const key of ['A', 'B']) {
      act(s, key);
      assert.equal(reading(s).on, !on);
      act(s, key);
      assert.equal(s.mask, mask);
    }
  }
});
test('7.7.2 wrong tests retain the current step and do not enter the log', () => {
  const s = act(newStairs(), 'B', 'start', 1, 'check');
  assert.equal(s.note, 'foot');
  assert.deepEqual(s.log, []);
  act(s, 'A', 'check', 'check');
  assert.equal(s.note, 'landing');
  assert.deepEqual(s.log, [1]);
  assert.equal(s.errors, 2);
  act(s, 'reset');
  assert.deepEqual(s, newStairs());
});
test('7.7.2 traveller fault affects only 11 and leaves the original readings intact', () => {
  const s = record();
  act(s, 1);
  assert.equal(s.note, 'opposite');
  act(s, 2);
  assert.equal(s.note, 'oneEnd');
  act(s, 0, 'check');
  assert.equal(s.note, 'selectOne');
  for (const mask of [0, 1, 2, 3]) {
    s.mask = mask;
    assert.equal(reading(s).on, mask === 0);
  }
  act(s, 'check', 'A', 0);
  assert.equal(s.note, 'lamp');
  assert.equal(s.mask, 3);
  act(s, 2);
  assert.equal(s.note, 'zero');
  act(s, 1, 'check');
  assert.equal(s.stage, 'verify');
  assert.equal(s.note, 'selectOne');
  act(s, 'A', 'B', 'check');
  assert.equal(reading(s).on, true);
  assert.equal(s.stage, 'won');
  assert.deepEqual(s.log, [1, 3, 2, 0]);
  assert.equal(earned(s.errors), 1);
});
test('7.7.2 requires the room lab and opens the consumer unit after a verified repair', () => {
  const student = {};
  assert.ok(!canPlay(student, installationJobs, 1));
  bank(student, installationJobs[0], 2);
  assert.ok(canPlay(student, installationJobs, 1));
  assert.ok(!canPlay(student, installationJobs, 2));
  const s = act(record(), 0, 'B', 'A', 'check', 1, 'A', 'B', 'check');
  assert.equal(s.stage, 'won');
  bank(student, job, earned(s.errors));
  assert.equal(student.yard['core-12-7.7.2'], 3);
  assert.ok(canPlay(student, installationJobs, 2));
});

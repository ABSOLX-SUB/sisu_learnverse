import test from 'node:test';
import assert from 'node:assert/strict';
import { initialScope, signal, scopeAction } from './src/et/scope-state.js';
import { cursorAt } from './src/et/scope-trace.js';
import { earned, bank, canPlay } from './src/et/workshop.js';
import { acJobs } from './src/et/ac.js';

function actions(s, ...steps) {
  for (const [key, value] of steps) scopeAction(s, key, value);
  return s;
}
function setup() {
  return actions(initialScope(), ['start'], ['trigger'], ['volts', 2], ['time', 0.25], ['check']);
}

test('7.4.1 signal has the specified extrema, period and adjustable free-play source', () => {
  const s = initialScope();
  assert.equal(signal(s, 0.25), 4);
  assert.equal(signal(s, 0.75), -4);
  assert.ok(Math.abs(signal(s, 1)) < 1e-12);
  actions(s, ['time', 0.5], ['volts', 4]);
  assert.equal(signal(s, 0.25), 4);
  actions(s, ['hz', 500], ['amplitude', 3]);
  assert.equal(signal(s, 0.5), 3);
  actions(s, ['start'], ['amplitude', 6], ['hz', 250], ['volts', 999], ['check']);
  assert.equal(s.note, 'trigger');
  assert.equal(s.volts, 1);
  assert.equal(signal(s, 0.25), 4);
  actions(s, ['trigger'], ['check']);
  assert.equal(s.note, 'scale');
  assert.equal(s.stage, 'setup');
});

test('scope cursors snap to the grid, retain the dragged handle and clamp to screen limits', () => {
  const s = setup();
  assert.deepEqual(cursorAt(s, 0.2, 240 / 900), ['high', 4]);
  assert.deepEqual(cursorAt(s, 0.2, 640 / 900), ['low', -4]);
  assert.deepEqual(cursorAt(s, 0.2, 0.9, 'high'), ['high', 0]);
  s.stage = 'period';
  assert.deepEqual(cursorAt(s, 501 / 1200, 0.6), ['cursor', 1]);
  assert.deepEqual(cursorAt(s, -2, 0.6), ['cursor', 0]);
  assert.deepEqual(cursorAt(s, 2, 0.6), ['cursor', 2.5]);
});

test('7.4.1 requires both guides and gives specific feedback at each step', () => {
  const s = setup();
  function expect(note, ...moves) {
    actions(s, ...moves);
    assert.equal(s.note, note);
  }
  expect('guides', ['check', 8]);
  expect('number', ['high', 4], ['low', -4], ['check', NaN]);
  assert.equal(s.errors, 0);
  expect('span', ['check', 4]);
  expect('peak', ['check', 8], ['check', 8]);
  expect('half', ['check', 4], ['cursor', 0.5], ['check']);
  expect('double', ['cursor', 2], ['check']);
  expect('period', ['cursor', 0.75], ['check']);
  expect('match', ['cursor', 1], ['check'], ['check']);
  assert.equal(signal(s, 0.5, 0, true), 4);
  assert.ok(Math.abs(signal(s, 0.5)) < 1e-12);
  actions(s, ['hz', 1000], ['check']);
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 1);
  scopeAction(s, 'reset');
  assert.deepEqual(s, initialScope());
});

test('7.4.1 completion unlocks RMS and preserves the best attempt', () => {
  const learner = {};
  assert.equal(acJobs[0].code, '7.4.1');
  assert.ok(!canPlay(learner, acJobs, 1));
  const s = actions(
    setup(),
    ['high', 4],
    ['low', -4],
    ['check', 8],
    ['check', 4],
    ['cursor', 1],
    ['check'],
    ['hz', 1000],
    ['check'],
  );
  assert.equal(s.stage, 'won');
  bank(learner, acJobs[0], earned(s.errors));
  bank(learner, acJobs[0], 1);
  assert.equal(learner.yard['core-12-7.4.1'], 3);
  assert.ok(canPlay(learner, acJobs, 1));
  assert.ok(!canPlay(learner, acJobs, 2));
});

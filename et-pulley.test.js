import test from 'node:test';
import assert from 'node:assert/strict';
import {
  job,
  newPulley,
  pulleyAction,
  layout,
  freePlay,
  radius,
  stroke,
  gap,
} from './src/et/pulley-state.js';
import { manufacturingJobs } from './src/et/manufacturing.js';
import { bank, canPlay, earned } from './src/et/workshop.js';
function act(s, ...keys) {
  for (const key of keys) pulleyAction(s, ...(Array.isArray(key) ? key : [key]));
  return s;
}
const pair = () => act(newPulley(), 'start', 'ans0', 'washer1', 'washer0', 'check');
const trial = () =>
  act(pair(), 'read0', 'read1', 'check', ['play', 0.2], 'check', ['insert', 100], 'check');
test('8.5.2 the cord moves through the same arc length as the rim and the preview resets', () => {
  const s = newPulley();
  for (let d = 0; d <= stroke; d++) {
    act(s, ['pull', d]);
    assert.ok(Math.abs(layout(s).angle * radius - d) < 1e-8);
  }
  act(s, 'explode', ['pull', 1]);
  assert.equal(s.pull, stroke);
  assert.equal(layout(s).cord, false);
  assert.equal(layout(s).open, true);
  act(s, 'start');
  assert.equal(s.pull, 0);
  assert.equal(s.stage, 'bore');
});
test('8.5.2 assembly requires a washer on each face and two separate readings', () => {
  const s = act(newPulley(), 'start', 'ans1');
  assert.equal(s.note, 'bore');
  act(s, 'ans0', 'washer0', 'washer0', 'washer1', 'check');
  assert.equal(s.note, 'washers');
  act(s, 'washer0', 'check', 'read0', 'read0', 'check');
  assert.equal(s.stage, 'measure');
  act(s, 'read1', 'check', ['play', 0.6], 'check');
  assert.equal(s.note, 'play');
  assert.equal(earned(s.errors), 1);
  act(s, 'reset');
  assert.deepEqual(s, newPulley());
});
test('8.5.2 clearance and axle travel cannot be skipped or rounded from bad input', () => {
  assert.equal(freePlay(gap), job.actions[2].target);
  const s = act(pair(), 'read1', 'read0', 'check');
  for (const v of [Infinity, NaN, -0.1, 0.201, 1.1]) {
    act(s, ['play', v]);
    assert.equal(s.play, 0);
  }
  act(s, ['play', 0.2], 'check', ['insert', 99], 'check', 'turn');
  assert.equal(layout(s).secured, false);
  assert.equal(s.turned, false);
  act(s, ['insert', 100], 'check');
  assert.equal(layout(s).secured, true);
});
test('8.5.2 correcting plate spacing requires another wheel test', () => {
  const s = trial();
  act(s, 'turn');
  assert.equal(s.note, 'tight');
  assert.equal(freePlay(s.gap), 0);
  act(s, ['gap', 13.6], 'turn');
  assert.equal(s.note, 'loose');
  act(s, ['gap', 13], 'turn');
  assert.ok(s.turned);
  act(s, ['gap', 13.2], ['gap', 13], 'check');
  assert.equal(s.stage, 'spin');
  assert.equal(s.turned, false);
});
test('8.5.2 a full pull precedes the 1:1 ideal pulley question', () => {
  const s = act(trial(), ['gap', 13], 'turn', 'check', ['pull', 29], 'check', 'ans0');
  assert.equal(s.stage, 'pull');
  assert.equal(layout(s).angle, Math.PI / 2 + 29 / radius);
  act(s, ['pull', 30], 'check', 'ans2');
  assert.equal(s.note, 'ideal');
  assert.equal(s.stage, 'ideal');
  act(s, 'ans0');
  assert.equal(s.stage, 'won');
});
test('8.5.2 follows the wall rack and unlocks the dustpan', () => {
  const student = {};
  for (const j of manufacturingJobs.slice(0, 2)) bank(student, j, 3);
  assert.equal(canPlay(student, manufacturingJobs, 3), false);
  bank(student, manufacturingJobs[2], 3);
  assert.ok(canPlay(student, manufacturingJobs, 3));
  const s = act(trial(), ['gap', 13], 'turn', 'check', ['pull', stroke], 'check', 'ans0');
  assert.equal(s.stage, 'won');
  bank(student, job, earned(s.errors));
  assert.equal(student.yard['core-12-8.5.2'], 3);
  assert.equal(manufacturingJobs[4].code, '8.5.3');
  assert.ok(canPlay(student, manufacturingJobs, 4));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { newRooms, roomAction, roomLights, powered, job, tests } from './src/et/rooms-state.js';
import { installationJobs } from './src/et/installation.js';
import { bank, canPlay, earned } from './src/et/workshop.js';

function plan(s, ...inputs) {
  for (const id of inputs) roomAction(s, 'assign', id);
  roomAction(s, 'check');
}
function fault() {
  const s = newRooms();
  roomAction(s, 'start');
  plan(s, 'A', 'B', 'out');
  for (const [i, key] of ['A', 'B', 'A', 'B'].entries()) {
    assert.equal(s.stage, tests[i]);
    roomAction(s, key);
    assert.equal(s.mask, job.actions[i].target);
    assert.ok(powered(s));
    roomAction(s, 'check');
  }
  assert.deepEqual(s.log, [1, 3, 2, 0]);
  assert.equal(s.stage, 'fault');
  return s;
}
test('7.7.1 clears only the incorrect part of the plan and prevents skipping tests', () => {
  const s = newRooms();
  roomAction(s, 'start');
  assert.ok(!powered(s));
  plan(s, 'A');
  assert.equal(s.note, 'finish');
  assert.equal(s.errors, 0);
  roomAction(s, 'undo');
  plan(s, 'B', 'A', 'out');
  assert.equal(s.note, 'first');
  plan(s, 'A', 'A', 'out');
  assert.equal(s.note, 'second');
  plan(s, 'B', 'B');
  assert.equal(s.note, 'separate');
  plan(s, 'out');
  assert.equal(s.errors, 3);
  for (const key of [
    'check',
    'A',
    'check',
    'check',
    'B',
    'check',
    'check',
    'A',
    'check',
    'check',
  ]) {
    roomAction(s, key);
  }
  assert.deepEqual(s.log, [1, 3, 2]);
  assert.equal(s.note, 'dark');
  assert.equal(s.errors, 7);
});
test('7.7.1 distinguishes switch positions from actual lamp outputs during the fault', () => {
  const normal = newRooms(),
    broken = fault();
  for (const mask of [0, 1, 2, 3]) {
    normal.mask = broken.mask = mask;
    const a = !!(mask & 1),
      b = !!(mask & 2);
    assert.deepEqual(roomLights(normal), [a, b]);
    assert.deepEqual(roomLights(broken), [a, a]);
    assert.ok(powered(broken));
  }
  roomAction(broken, 'answer', 0);
  assert.equal(broken.note, 'series');
  roomAction(broken, 'answer', 2);
  assert.equal(broken.note, 'outlet');
  roomAction(broken, 'answer', 1);
  assert.equal(broken.stage, 'load');
  assert.deepEqual(roomLights(broken), [false, false]);
  assert.ok(powered(broken));
});
test('7.7.1 rejects invalid or incorrect current and leaves outlet active until shutdown', () => {
  const s = fault();
  roomAction(s, 'answer', 1);
  for (const v of [-1, 11, 0.25, NaN, Infinity, '5']) roomAction(s, 'amps', v);
  assert.equal(s.amps, 0);
  roomAction(s, 'amps', 4.5);
  roomAction(s, 'check');
  assert.equal(s.note, 'load');
  roomAction(s, 'amps', 5);
  roomAction(s, 'check');
  roomAction(s, 'answer', 1);
  assert.equal(s.note, 'isolate');
  assert.ok(powered(s));
  roomAction(s, 'answer', 0);
  assert.ok(!powered(s));
  roomAction(s, 'reset');
  assert.deepEqual(s, newRooms());
});
test('7.7.1 clean run saves three stars and unlocks the two-way lighting job', () => {
  const student = {};
  assert.ok(canPlay(student, installationJobs, 0));
  assert.ok(!canPlay(student, installationJobs, 1));
  const s = fault();
  roomAction(s, 'answer', 1);
  roomAction(s, 'amps', 1150 / 230);
  roomAction(s, 'check');
  roomAction(s, 'answer', 0);
  assert.equal(s.stage, 'won');
  bank(student, job, earned(s.errors));
  assert.equal(student.yard['core-12-7.7.1'], 3);
  assert.ok(canPlay(student, installationJobs, 1));
});

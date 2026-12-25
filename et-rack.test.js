import test from 'node:test';
import assert from 'node:assert/strict';
import { job, newRack, frame, rackAction, layout, width, depth } from './src/et/rack-state.js';
import { manufacturingJobs } from './src/et/manufacturing.js';
import { bank, canPlay, earned } from './src/et/workshop.js';
function act(s, ...keys) {
  for (const key of keys) rackAction(s, ...(Array.isArray(key) ? key : [key]));
  return s;
}
const matched = () => act(newRack(), 'start', 'ans0', ['offset', 0], 'check');
const trial = () => act(matched(), 'rod1', 'rod0', 'rod2', 'check', ['predict', 500], 'check');
const level = () => act(trial(), 'ans0', ['shift', 0], 'check');
test('8.5.1 projected frame keeps all four side lengths fixed and reproduces both lesson readings', () => {
  assert.equal(width, 400);
  assert.equal(depth, 300);
  assert.deepEqual(frame(6).diagonals, [495, 505]);
  for (let shift = -18; shift <= 18; shift++) {
    const {
      angle,
      run,
      diagonals: [a, b],
    } = frame(shift);
    assert.ok(Math.abs(Math.hypot(run, shift) - 300) < 1e-8);
    assert.deepEqual([b, a], frame(-shift).diagonals);
    assert.equal(a === b, shift === 0);
    assert.equal(angle === 90, shift === 0);
  }
});
test('8.5.1 marking comes before a dry assembly with three different rods', () => {
  const s = act(newRack(), ['explode', 90], 'start', 'ans1');
  assert.equal(s.note, 'datum');
  assert.equal(layout(s).spread, 0);
  act(s, 'ans0', 'rod2', ['offset', -10], ['offset', 3], 'check');
  assert.equal(s.note, 'match');
  assert.equal(s.offset, 20);
  act(s, ['offset', 0], 'check', 'rod0', 'rod0', 'rod1', 'rod2', 'check');
  assert.equal(s.note, 'rods');
  assert.deepEqual(s.rods, [false, true, true]);
  act(s, 'rod0', 'check', ['predict', 495], 'check');
  assert.equal(s.note, 'predict');
  assert.equal(earned(s.errors), 1);
  act(s, 'reset');
  assert.deepEqual(s, newRack());
});
test('8.5.1 the mean cannot substitute for square corners', () => {
  const s = trial();
  assert.deepEqual(layout(s).diagonals, [495, 505]);
  act(s, ['shift', 0], 'ans1');
  assert.equal(s.note, 'trial');
  assert.equal(s.shift, 6);
  act(s, 'ans0', ['shift', Infinity], ['shift', -19], ['shift', 0.1], 'check');
  assert.equal(s.note, 'square');
  assert.equal(s.shift, 6);
  act(s, ['shift', 0], 'check');
  assert.equal(s.stage, 'plane');
});
test('8.5.1 both mounting faces must be inspected independently after squaring', () => {
  const s = act(level(), 'face1', 'face1', 'check', 'result1');
  assert.equal(s.stage, 'plane');
  assert.deepEqual(s.checked, [false, true]);
  act(s, 'face0', 'check', 'result0');
  assert.equal(s.note, 'inspect');
  assert.equal(layout(s).gap, true);
  act(s, 'result1');
  assert.equal(s.stage, 'won');
  assert.equal(layout(s).wall, true);
});
test('8.5.1 is unlocked by the screwdriver and unlocks 8.5.2 on successful inspection', () => {
  const student = {};
  bank(student, manufacturingJobs[0], 3);
  assert.equal(canPlay(student, manufacturingJobs, 2), false);
  bank(student, manufacturingJobs[1], 3);
  assert.ok(canPlay(student, manufacturingJobs, 2));
  const s = act(level(), 'face0', 'face1', 'check', 'result1');
  assert.equal(s.stage, 'won');
  bank(student, job, earned(s.errors));
  assert.equal(student.yard['core-12-8.5.1'], 3);
  assert.equal(manufacturingJobs[3].code, '8.5.2');
  assert.ok(canPlay(student, manufacturingJobs, 3));
});

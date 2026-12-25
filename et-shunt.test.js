import test from 'node:test';
import assert from 'node:assert/strict';
import {
  armature,
  field,
  torque,
  advance,
  initial,
  job,
  trials,
  energized,
} from './src/et/shunt-state.js';
import { results, circuit } from './src/et/shunt-diagram.js';
import { bank, canPlay, earned } from './src/et/workshop.js';
import { machineJobs } from './src/et/machines.js';

function play(s, ...keys) {
  for (const key of keys) advance(s, key);
  return s;
}
const en = (a) => a;
const si = (_, b) => b;
function complete() {
  const s = play(initial(), 'parallel');
  for (const [swap, guess, record] of [
    [null, 'cw', 'logCW'],
    ['armature', 'ccw', 'logCCW'],
    ['field', 'cw', 'logCW'],
    ['armature', 'ccw', 'logCCW'],
  ]) {
    if (swap) advance(s, swap);
    play(s, guess, 'run', 'settled', record);
    assert.equal(s.power, 'coast');
    advance(s, 'stopped');
  }
  return s;
}

test('ET 2.5.3 covers all four signed trials in workshop order', () => {
  assert.equal(job.page, 48);
  assert.deepEqual(trials, [0, 2, 3, 1]);
  assert.deepEqual(trials.map(armature), [1, -1, -1, 1]);
  assert.deepEqual(trials.map(field), [1, 1, -1, -1]);
  for (const bits of trials) {
    assert.equal(torque(bits ^ 3), torque(bits));
    assert.equal(torque(bits ^ 1), -torque(bits));
    assert.equal(torque(bits ^ 2), -torque(bits));
  }
});
test('trace, set and predict before running. Changing a sign clears the prediction', () => {
  const s = play(initial(), 'series', 'cw', 'run');
  assert.equal(s.warn, 'series');
  assert.equal(s.power, 'off');
  play(s, 'parallel', 'armature', 'cw', 'run');
  assert.equal(s.warn, 'setup');
  play(s, 'armature', 'run');
  assert.equal(s.warn, 'predict');
  assert.equal(s.prediction, 0);
  assert.equal(s.power, 'off');
  assert.equal(earned(s.errors), 2);
});
test('selectors stay fixed during startup, rotation and coast. Interrupted runs earn no records', () => {
  const s = play(initial(), 'parallel', 'cw', 'run', 'logCW', 'armature');
  assert.equal(s.bits, 0);
  assert.equal(s.warn, 'moving');
  assert.equal(s.power, 'ramp');
  assert.ok(energized(s));
  play(s, 'stop', 'field', 'settled', 'run', 'logCW');
  assert.equal(s.power, 'coast');
  assert.equal(s.bits, 0);
  assert.ok(!energized(s));
  play(s, 'stopped', 'cw', 'run', 'settled', 'field', 'armature');
  assert.equal(s.bits, 0);
  play(s, 'stop', 'stopped');
  assert.equal(s.prediction, 0);
  assert.equal(s.log.length, 0);
});
test('wrong prediction is preserved, a wrong observation requires correction, and duplicate taps cannot log twice', () => {
  const s = play(initial(), 'parallel', 'ccw', 'run', 'settled');
  assert.equal(s.warn, 'prediction');
  play(s, 'logCCW');
  assert.equal(s.warn, 'observe');
  assert.equal(s.log.length, 0);
  play(s, 'logCW', 'logCW', 'stopped');
  assert.deepEqual(s.log, [{ bits: 0, prediction: -1 }]);
  assert.equal(s.errors, 2);
  assert.equal(s.stage, 'trial');
});
test('complete sign table and final comparison lead to transformer job, with best stars retained', () => {
  const s = complete();
  assert.equal(s.stage, 'compare');
  assert.equal(s.errors, 0);
  assert.deepEqual(
    s.log.map((r) => r.bits),
    trials,
  );
  play(s, 'ans1', 'ans2');
  assert.equal(s.stage, 'compare');
  play(s, 'ans0');
  assert.equal(s.stage, 'won');
  const student = {};
  for (const item of machineJobs.slice(0, 5)) bank(student, item, 3);
  assert.ok(!canPlay(student, machineJobs, 6));
  bank(student, job, earned(s.errors));
  assert.ok(canPlay(student, machineJobs, 6));
  bank(student, job, 1);
  assert.equal(student.yard[job.key], 2);
});
test('bilingual sign sheets remain unchanged in free practice and current markers switch off while coasting', () => {
  const s = play(complete(), 'ans0', 'explore');
  const original = results(s, en);
  assert.match(original, /2\.5\.3/);
  assert.match(original, /CCW/);
  assert.match(results(s, si), /නිරීක්ෂණය/);
  play(s, 'field', 'run', 'settled');
  assert.match(circuit(s, en), /animate/);
  play(s, 'stop');
  assert.doesNotMatch(circuit(s, en), /animate/);
  play(s, 'stopped', 'armature', 'run', 'settled', 'logCCW');
  assert.equal(s.stage, 'free');
  assert.equal(results(s, en), original);
});

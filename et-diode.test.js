import test from 'node:test';
import assert from 'node:assert/strict';
import { job, initial, advance, fraction, connected } from './src/et/diode-state.js';
import { report, circuit } from './src/et/diode-diagram.js';
import { analogueJobs } from './src/et/analogue.js';
import { earned, bank, canPlay } from './src/et/workshop.js';
const en = (a) => a,
  si = (_, b) => b;
function play(s, ...keys) {
  for (const key of keys) advance(s, key);
  return s;
}
const reference = ['right', 's0', 'low', 'black'];
const unknown = ['s1', 'low', 'swap', 'high', 'x'];
const suspect = ['s2', 'low', 'swap', 'low', 'short'];
const led = ['s3', 'high', 'swap', 'high', 'evidence'];
test('ET 3.2.1 needs both contacts on the active row before a reading can be logged', () => {
  const s = play(initial(), 'left');
  assert.equal(s.feedback, 'band');
  play(s, 'right', 's1', 'p0', 'low');
  assert.equal(connected(s), false);
  assert.equal(fraction(s), 0);
  assert.deepEqual(s.log[0], [null, null]);
  play(s, 'p1', 'high');
  assert.equal(s.feedback, 'low');
  assert.ok(fraction(s) > 0.5);
  play(s, 'low', 'red');
  assert.equal(s.stage, 'polarity');
  assert.equal(s.warn, true);
  assert.equal(s.errors, 3);
  play(s, 'black');
  assert.equal(s.row, 1);
  assert.deepEqual(s.tips, [null, null]);
});
test('D2 reverse measurement keeps the post mapping after disconnecting the black probe', () => {
  const s = play(initial(), ...reference, 's1', 'low', 'low');
  assert.deepEqual(s.log[1], ['low', null]);
  play(s, 'swap', 'detach0', 'p2');
  assert.deepEqual(s.tips, [null, 1]);
  play(s, 'p3', 'low');
  assert.ok(connected(s));
  assert.equal(s.feedback, 'high');
  assert.equal(fraction(s), 0);
  play(s, 'high', 'y');
  assert.equal(s.stage, 'anode');
  assert.equal(s.feedback, 'anode');
  play(s, 'x');
  assert.equal(s.row, 2);
});
test('short and LED give distinct two-way results and require separate conclusions', () => {
  const s = play(initial(), ...reference, ...unknown, 's2');
  assert.ok(fraction(s) > 0.98);
  play(s, 'low', 'swap', 'low', 'normal');
  assert.equal(s.stage, 'fault');
  play(s, 'short', 's3', 'high', 'swap', 'high', 'broken');
  assert.equal(s.stage, 'led');
  assert.equal(s.feedback, 'led');
  assert.equal(s.errors, 2);
  play(s, 'evidence');
  assert.equal(s.stage, 'won');
  assert.deepEqual(s.log, [
    ['low', null],
    ['low', 'high'],
    ['low', 'low'],
    ['high', 'high'],
  ]);
});
test('free mode preserves the readings and the original bilingual record', () => {
  const s = play(initial(), ...reference, ...unknown, ...suspect, ...led);
  const sheet = report(s, en);
  assert.match(sheet, /Inconclusive/);
  assert.match(report(s, si), /ඩයෝඩ/);
  play(s, 'free', 's1');
  assert.ok(fraction(s) > 0.5);
  assert.match(circuit(s, en), /XY/);
  play(s, 'swap');
  assert.equal(fraction(s), 0);
  assert.match(circuit(s, si), /YX/);
  play(s, 's0', 'swap', 'low');
  assert.equal(s.errors, 0);
  assert.equal(report(s, en), sheet);
});
test('diode tester uses the first analogue job and unlocks the rectifier', () => {
  const student = {};
  assert.equal(job.code, '3.2.1');
  assert.equal(job.page, 50);
  assert.equal(canPlay(student, analogueJobs, 0), true);
  assert.equal(canPlay(student, analogueJobs, 1), false);
  const s = play(initial(), ...reference, ...unknown, ...suspect, ...led);
  bank(student, job, earned(s.errors));
  assert.equal(student.yard['core-13-3.2.1'], 3);
  assert.equal(canPlay(student, analogueJobs, 1), true);
  assert.equal(analogueJobs[1].code, '3.3.1');
});

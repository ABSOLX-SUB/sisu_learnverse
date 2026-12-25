import test from 'node:test';
import assert from 'node:assert/strict';
import { analogueJobs, ledCurrent } from './src/et/analogue.js';
import { initial, advance, reading, complete, job } from './src/et/npn-state.js';
import { circuit, report } from './src/et/npn-diagram.js';
import { earned, bank, canPlay } from './src/et/workshop.js';
const en = (a) => a,
  si = (_, b) => b;
function play(s, ...keys) {
  for (const k of keys) typeof k === 'number' ? advance(s, 'check', k) : advance(s, k);
  return s;
}
const connect = ['E', '0V', 'K', 'C', 'RB', 'B', 'power'];
const testInputs = ['record', 'record', 'high', 'CE', 'record', 'record'];
const predict = () => play(initial(), ...connect, ...testInputs);
const finish = () => play(predict(), 2.8, 'R', 'record', 8.5, 'answer0');
test('NPN board interlocks power and requires the right pairs in either order', () => {
  const s = play(initial(), 'power', 'E', 'E');
  assert.equal(s.selected, null);
  assert.equal(s.power, false);
  play(s, 'E', 'K');
  assert.equal(s.warn, 'wire');
  assert.equal(s.wired, 0);
  play(s, '0V', 'E', 'E', 'C', 'K', 'B', 'RB');
  assert.equal(s.stage, 'ready');
  assert.equal(s.errors, 1);
  assert.equal(s.wired, 3);
  assert.equal(reading(s).BE, null);
});
test('NPN cutoff and saturation readings must be logged separately', () => {
  const s = play(initial(), ...connect, 'high');
  assert.equal(s.warn, 'measure');
  assert.equal(s.high, false);
  assert.equal(reading(s).current, 0);
  assert.doesNotMatch(circuit(s, en), /npFlow/);
  play(s, 'R', 'record');
  assert.deepEqual(s.logs, [{}, {}]);
  play(s, 'CE', 'record', 'CE', 'record');
  assert.equal(s.stage, 'low');
  play(s, 'BE', 'record', 'high', 'record', 'low');
  assert.equal(s.stage, 'high');
  assert.equal(s.high, true);
  assert.match(circuit(s, si), /npFlow/);
  assert.equal(reading(s).current, 1000 * ledCurrent);
  assert.ok(reading(s).base < reading(s).current);
  play(s, 'record');
  assert.deepEqual(s.logs, [
    { CE: 5, BE: 0 },
    { BE: 0.7, CE: 0.2 },
  ]);
  assert.equal(s.stage, 'drop');
});
test('Prediction, meter verification, current and reasoning each gate the next step', () => {
  const s = play(predict(), 'check');
  assert.equal(s.warn, 'empty');
  assert.equal(s.errors, 0);
  play(s, 3);
  assert.equal(s.warn, 'drop');
  play(s, 2.8, 'record');
  assert.equal(s.warn, 'resistor');
  assert.equal(s.stage, 'verify');
  play(s, 'R', 'record', 0.00848);
  assert.equal(s.warn, 'current');
  assert.equal(s.logs[1].R, 2.8);
  play(s, 8.5, 'answer1');
  assert.equal(s.warn, 'why');
  assert.equal(complete(s), false);
  play(s, 'answer0');
  assert.ok(complete(s));
  assert.equal(earned(s.errors), 1);
});
test('Changing series resistance only with power off changes brightness and preserves the original report', () => {
  const s = finish(),
    sheet = report(s, en);
  assert.match(sheet, /2.80 V/);
  assert.match(sheet, /8.5 mA/);
  assert.match(report(s, si), /ස්විච/);
  play(s, 'explore', 'r680');
  assert.equal(s.warn, 'isolate');
  assert.equal(s.resistance, 330);
  play(s, 'power', 'r680');
  assert.equal(reading(s).current, 0);
  play(s, 'power');
  assert.equal(reading(s).current.toFixed(1), '4.1');
  play(s, 'power', 'r1000', 'power');
  assert.equal(reading(s).current, 2.8);
  assert.equal(report(s, en), sheet);
  play(s, 'low');
  assert.equal(reading(s).on, false);
  play(s, 'result');
  assert.equal(s.stage, 'won');
  assert.equal(s.resistance, 330);
  assert.equal(earned(s.errors), 3);
});
test('ET 3.4.2 follows pin identification and unlocks the common emitter amplifier', () => {
  const student = {};
  assert.equal(job.key, 'core-13-3.4.2');
  assert.equal(job.page, 54);
  for (const item of analogueJobs.slice(0, 3)) bank(student, item, 2);
  assert.equal(canPlay(student, analogueJobs, 4), false);
  bank(student, analogueJobs[3], 3);
  assert.ok(canPlay(student, analogueJobs, 4));
  assert.equal(canPlay(student, analogueJobs, 5), false);
  bank(student, job, earned(finish().errors));
  assert.ok(canPlay(student, analogueJobs, 5));
  assert.equal(analogueJobs[5].code, '3.5.1');
});

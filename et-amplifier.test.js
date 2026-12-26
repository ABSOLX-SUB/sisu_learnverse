import test from 'node:test';
import assert from 'node:assert/strict';
import {
  job,
  initial,
  advance,
  reading,
  parts,
  sample,
  complete,
} from './src/et/amplifier-state.js';
import { report, scope, diagram } from './src/et/amplifier-display.js';
import { analogueJobs } from './src/et/analogue.js';
import { bank, canPlay, earned } from './src/et/workshop.js';
const en = (a) => a,
  si = (_, b) => b;
function play(s, ...events) {
  for (const event of events) Array.isArray(event) ? advance(s, ...event) : advance(s, event);
  return s;
}
const sine = [...parts, 'power', 'record', 'signal'];
const gain = () => play(initial(), ...sine, 'record', 'record');
const overdrive = () => play(gain(), ['check', 40], 'answer0');
const restore = () => play(overdrive(), ['adjust', 80], 'confirm', 'answer0');
const finish = () => play(restore(), ['adjust', 30], 'confirm');
test('ET 3.5.1 checks components and measures DC bias before applying a signal', () => {
  const s = play(initial(), 'power', 'signal');
  assert.equal(s.power, false);
  play(s, 'coupling');
  assert.equal(s.warn, 'divider');
  play(s, ...parts, 'signal');
  assert.equal(reading(s).bias, null);
  play(s, 'power', 'signal');
  assert.equal(s.input, 0);
  assert.equal(reading(s).bias, 2.5);
  play(s, 'record', 'signal');
  assert.equal(s.log.bias, 2.5);
  assert.equal(s.stage, 'measure');
  assert.match(diagram(s, si), /පොදු/);
});
test('CH1 and CH2 must both be recorded, in either order, before calculating gain', () => {
  const s = play(initial(), ...sine, 'outCH', 'record', 'outCH', 'record');
  assert.equal(s.stage, 'measure');
  assert.equal(s.log.output, 0.8);
  play(s, 'record', 'check');
  assert.equal(s.warn, 'empty');
  assert.equal(s.errors, 0);
  assert.equal(s.log.input, 20);
  assert.deepEqual(sample(s, 0.25), [10, -0.4]);
  assert.deepEqual(sample(s, 0.75), [-10, 0.4]);
  play(s, ['check', 0.04]);
  assert.equal(s.warn, 'gain');
  play(s, ['check', 40], 'answer1');
  assert.equal(s.warn, 'sign');
  play(s, 'answer0');
  assert.equal(s.stage, 'overdrive');
  assert.equal(earned(s.errors), 2);
});
test('Common-emitter waveform matches the scope readout at every dial step', () => {
  const s = overdrive();
  for (let mV = 5; mV <= 80; mV += 5) {
    play(s, ['adjust', mV]);
    const v = reading(s);
    assert.equal(v.clipped, mV > 50);
    assert.equal(v.output, Math.min(mV / 25, 2));
    assert.equal(sample(s, 0.75)[1] - sample(s, 0.25)[1], v.output);
  }
  assert.equal(sample(s, 0.16)[1], -1);
  assert.equal(sample(s, 0.32)[1], -1);
  assert.match(scope(s), /2.00 Vpp/);
  assert.doesNotMatch(scope(s), /NaN/);
});
test('Clipping diagnosis and clean output are required for a passing result', () => {
  const s = play(overdrive(), 'confirm');
  assert.equal(s.warn, 'raise');
  play(s, ['adjust', 100], 'confirm', 'answer1');
  assert.equal(s.warn, 'clip');
  assert.equal(s.log.overdrive.input, 80);
  play(s, 'answer0', 'confirm');
  assert.equal(s.warn, 'restore');
  assert.ok(!complete(s));
  play(s, ['adjust', 30], 'confirm');
  assert.ok(complete(s));
  assert.equal(s.log.clean.output, 1.2);
  assert.equal(s.log.clean.clipped, false);
});
test('Practice mode preserves the graded traces and changes frequency independently', () => {
  const s = finish(),
    sheet = report(s, en);
  assert.match(sheet, /1.20/);
  assert.match(report(s, si), /වර්ධක/);
  play(s, 'explore', 'hz2', 'inCH', ['adjust', 20]);
  assert.equal(s.mode, 'in');
  assert.equal(sample(s, 0.125)[0], 10);
  assert.equal(reading(s).output, 0.8);
  play(s, 'outCH', 'hz0.5');
  assert.equal(sample(s, 0.5)[0], 10);
  assert.equal(report(s, en), sheet);
  play(s, 'result');
  assert.equal(s.input, 30);
  assert.equal(s.frequency, 1);
  assert.equal(earned(s.errors), 3);
});
test('ET 3.5.1 follows the NPN switch and unlocks the sensor threshold', () => {
  const student = {};
  assert.equal(job.page, 55);
  assert.equal(job.key, 'core-13-3.5.1');
  for (const item of analogueJobs.slice(0, 4)) bank(student, item, 3);
  assert.equal(canPlay(student, analogueJobs, 5), false);
  bank(student, analogueJobs[4], 2);
  assert.ok(canPlay(student, analogueJobs, 5));
  assert.equal(canPlay(student, analogueJobs, 6), false);
  bank(student, job, earned(finish().errors));
  assert.ok(canPlay(student, analogueJobs, 6));
  assert.equal(analogueJobs[6].code, '3.6.1');
});

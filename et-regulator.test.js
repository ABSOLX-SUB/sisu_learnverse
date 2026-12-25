import test from 'node:test';
import assert from 'node:assert/strict';
import { job, initial, advance, sample, reading, range } from './src/et/regulator-state.js';
import { traces, diagram, report, scope, voltage } from './src/et/regulator-diagram.js';
import { analogueJobs } from './src/et/analogue.js';
import { earned, bank, canPlay } from './src/et/workshop.js';
const en = (a) => a,
  si = (_, b) => b;
function play(s, ...events) {
  for (const e of events)
    if (typeof e === 'string') advance(s, e);
    else advance(s, ...e);
  return s;
}
const setup = ['pin1', 'pin3', 'pin2', 'ground', 'power'];
const trials = ['9v', 'ma25', 'record', 'ma50', 'record'];
const sweep = () => play(initial(), ...setup, ...trials, ['check', 0.15]);
const dip = () => play(sweep(), ['adjust', 11], 'confirm');
const finish = () => play(dip(), 'dips', ['adjust', 1], 'confirm');
test('regulator identification and common return precede simulated power', () => {
  const s = play(initial(), 'pin2', 'pin1', 'pin1', 'power', 'ground');
  assert.equal(s.stage, 'pins');
  assert.equal(s.pins, 1);
  assert.equal(s.errors, 1);
  play(s, 'pin3', 'pin2', 'positive');
  assert.equal(s.warn, 'return');
  assert.equal(s.installed, false);
  assert.equal(reading(s).output, 0);
  play(s, 'ground', 'power', '3v');
  assert.equal(s.warn, 'output');
  assert.equal(s.log.length, 0);
  assert.equal(reading(s).output, 9);
});
test('load trials must be distinct and ordered, with power in watts', () => {
  const s = play(initial(), ...setup, '9v', 'ma50', 'record');
  assert.equal(s.warn, 'load');
  assert.equal(s.log.length, 1);
  play(s, 'ma25', 'record', 'record', 'ma50', 'record');
  assert.deepEqual(
    s.log.map((v) => [v.load, v.input, v.output, v.watts]),
    [
      [0, 12, 9, 0],
      [25, 12, 9, 0.075],
      [50, 12, 9, 0.15],
    ],
  );
  play(s, ['check', NaN]);
  assert.equal(s.errors, 0);
  play(s, ['check', 150]);
  assert.equal(s.warn, 'heat');
  play(s, ['check', 0.15]);
  assert.equal(s.stage, 'minimum');
});
test('the DC threshold is the lowest regulated setting', () => {
  const s = sweep();
  for (let v = 8; v <= 14; v += 0.5) {
    advance(s, 'adjust', v);
    assert.equal(reading(s).output, Math.min(9, v - 2));
    assert.equal(reading(s).dropout, v < 11);
  }
  for (const v of [NaN, 7.5, 10.25, 14.5]) advance(s, 'adjust', v);
  assert.equal(s.vin, 14);
  play(s, 'confirm');
  assert.equal(s.warn, 'minimum');
  play(s, ['adjust', 11], 'confirm');
  assert.equal(s.stage, 'dip');
});
test('100 Hz ripple can cause dropout at a 12 V average, then be corrected', () => {
  const s = dip();
  assert.equal(sample(s, 0).input, 13.5);
  assert.equal(sample(s, 5).input, 10.5);
  assert.equal(sample(s, 5).output, 8.5);
  assert.equal(sample(s, 15).output, 8.5);
  assert.equal(reading(s).peak, 9);
  assert.ok(
    Math.abs(
      traces(s)
        .slice(0, -1)
        .reduce((sum, v) => sum + v.input, 0) /
        240 -
        12,
    ) < 1e-8,
  );
  play(s, 'steady');
  assert.equal(s.warn, 'dip');
  play(s, 'dips', ['adjust', 1.25], 'confirm');
  assert.equal(s.warn, 'excess');
  assert.equal(voltage(reading(s).output), '8.75 V');
  play(s, ['adjust', 0.75], 'confirm');
  assert.equal(s.warn, 'more');
  play(s, ['adjust', 1]);
  assert.ok(traces(s).every((v) => v.output === 9));
  play(s, 'confirm');
  assert.equal(s.stage, 'won');
  assert.equal(s.power, false);
});
test('exploration respects the trainer range and preserves the bilingual record', () => {
  const s = finish();
  const sheet = report(s, en);
  assert.match(sheet, /0.150/);
  assert.match(report(s, si), /යාමිත/);
  play(s, 'free', ['adjust', 14], 'ripple', 'ma25');
  assert.equal(range(s).max, 12.5);
  assert.equal(sample(s, 0).input, 14);
  assert.match(diagram(s, en), /MC7809/);
  assert.match(scope(s, si), /අවම/);
  play(s, ['adjust', 9.5]);
  assert.equal(reading(s).input, 8);
  play(s, 'power');
  assert.ok(traces(s).every((v) => v.input === 0 && v.output === 0));
  assert.equal(report(s, en), sheet);
  assert.equal(earned(s.errors), 3);
});
test('ET 3.3.2 follows bridge testing and unlocks transistor identification', () => {
  const student = {};
  assert.equal(job.page, 52);
  assert.equal(job.key, 'core-13-3.3.2');
  bank(student, analogueJobs[0], 3);
  assert.equal(canPlay(student, analogueJobs, 2), false);
  bank(student, analogueJobs[1], 2);
  assert.equal(canPlay(student, analogueJobs, 2), true);
  assert.equal(canPlay(student, analogueJobs, 3), false);
  bank(student, job, earned(finish().errors));
  assert.equal(student.yard[job.key], 3);
  assert.equal(canPlay(student, analogueJobs, 3), true);
  assert.equal(analogueJobs[3].code, '3.4.1');
});

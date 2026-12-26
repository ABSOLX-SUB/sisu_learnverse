import test from 'node:test';
import assert from 'node:assert/strict';
import {
  job,
  initial,
  advance,
  loads,
  supplies,
  live,
  reading,
} from './src/et/transformer-state.js';
import { circuit, report } from './src/et/transformer-diagram.js';
import { machineJobs } from './src/et/machines.js';
import { bank, canPlay, earned } from './src/et/workshop.js';

const en = (a) => a,
  si = (_, b) => b;
const near = (x, y) => assert.ok(Math.abs(x - y) < 1e-9, x + ' vs ' + y);
function play(s, ...steps) {
  for (const key of steps)
    if (typeof key === 'number') advance(s, 'check', key);
    else advance(s, key);
  return s;
}
const setup = () => play(initial(), 3, 'v0');
const measure = () => play(setup(), 't2', 'power', 'record', 'load', 'power', 'record');

test('ET 2.6.1 maps the two ideal predictions to the final Electrical Machines job', () => {
  assert.equal(job, machineJobs.at(-1));
  assert.equal(job.page, 49);
  const s = initial();
  play(s, 'power', 'check');
  assert.equal(s.warn, 'empty');
  assert.equal(s.power, false);
  play(s, 48);
  assert.equal(s.stage, 'middle');
  play(s, 3, 'v1');
  assert.equal(s.stage, 'final');
  play(s, 'v0');
  assert.equal(s.stage, 'setup');
  assert.equal(s.errors, 2);
});
test('only a reducing then increasing pair can start the open-circuit trial', () => {
  for (const keys of [[], ['t1'], ['t1', 't2'], ['t2']]) {
    const s = play(setup(), ...keys, 'power');
    assert.equal(s.power, keys.length === 1 && keys[0] === 't2');
    if (!s.power) assert.equal(s.warn, 'ratios');
  }
});
test('the model keeps separate open and lamp records and blocks setting changes under power', () => {
  const s = play(setup(), 't2', 'load', 'power');
  assert.equal(s.load, 0);
  near(live(s).middle, 3);
  near(live(s).output, 12);
  near(live(s).input, 1);
  near(live(s).watts, 0);
  play(s, 't1', 'source', 'load');
  assert.equal(s.warn, 'off');
  assert.deepEqual(s.ratios, [4, 0.25]);
  play(s, 'record', 'record', 'power');
  assert.equal(s.log.length, 1);
  assert.equal(s.power, false);
  assert.equal(s.warn, 'attach');
  play(s, 't2', 'load', 'power', 'record');
  assert.equal(s.log.length, 2);
  assert.equal(s.power, false);
  assert.equal(s.stage, 'loss');
  const r = s.log[1];
  near(r.current, 0.75);
  near(r.middle, 2.85);
  near(r.output, 10.8);
  near(r.input, 10);
  near(r.watts, 8.1);
  near(r.loss, job.actions[2].target);
  near(r.efficiency, job.actions[3].target);
});
test('all supply and lamp settings conserve real power and lose voltage only under load', () => {
  for (const supply of supplies)
    for (const load of loads) {
      const r = reading(supply, load);
      near(r.watts + r.core + r.copper, r.input);
      near(r.watts, r.current * r.current * load);
      assert.equal(r.output < supply, load > 0);
      assert.ok(r.efficiency >= 0 && r.efficiency < 100);
    }
  assert.equal(reading(0, 14.4).input, 0);
});
test('incorrect loss, efficiency and explanation cannot bypass the comparison', () => {
  const s = measure();
  play(s, NaN, Infinity, 8.1);
  assert.equal(s.stage, 'loss');
  play(s, 1.9, 19);
  assert.equal(s.stage, 'eff');
  play(s, 81, 'equal', 'apparent');
  assert.equal(s.stage, 'explain');
  assert.equal(s.warn, 'apparent');
  play(s, 'losses');
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 1);
});
test('free practice leaves the original sign-off and both language reports unchanged', () => {
  const s = play(measure(), 1.9, 81, 'losses');
  const sheet = report(s, en);
  assert.match(sheet, /81%/);
  assert.match(report(s, si), /පරිණාමක/);
  assert.equal(earned(s.errors), 3);
  play(s, 'explore', 'source', 'load', 'power', 'record');
  assert.equal(s.volts, 6);
  assert.equal(s.load, 28.8);
  assert.match(circuit(s, en), /animate/);
  play(s, 'power');
  assert.doesNotMatch(circuit(s, en), /animate/);
  assert.equal(report(s, en), sheet);
});
test('2.5.3 is the last prerequisite and saved transformer stars finish all seven jobs', () => {
  const student = {};
  for (const j of machineJobs.slice(0, 5)) bank(student, j, 3);
  assert.equal(canPlay(student, machineJobs, 6), false);
  bank(student, machineJobs[5], 1);
  assert.equal(canPlay(student, machineJobs, 6), true);
  const s = play(measure(), 1.9, 81, 'losses');
  bank(student, job, earned(s.errors));
  assert.equal(student.yard['core-13-2.6.1'], 3);
  assert.equal(Object.keys(student.yard).length, 7);
});

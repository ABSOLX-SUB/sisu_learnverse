import test from 'node:test';
import assert from 'node:assert/strict';
import { initialLamps, lampReadings, lampAction } from './src/et/lamps-state.js';
import { earned, bank, canPlay } from './src/et/workshop.js';
import { dcJobs } from './src/et/dc.js';
import { motorLink } from './src/et/motor-state.js';

const run = (s, ...keys) => keys.forEach((k) => lampAction(s, k));
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-8);
test('Series voltages are 4 V and 8 V until both shunt leads are in place', () => {
  const s = initialLamps();
  run(s, 'series');
  for (const leads of [
    [null, null],
    [null, 3],
    [2, null],
  ]) {
    s.leads = leads;
    const r = lampReadings(s);
    assert.equal(r.v1, 4);
    assert.equal(r.v2, 8);
    close(r.current, 2 / 3);
    assert.equal(r.bypass, 0);
  }
  run(s, 'power');
  assert.equal(lampReadings(s).watts, 0);
});
test('every rheostat detent conserves current, voltage and power', () => {
  const s = initialLamps();
  for (let n = 4; n <= 24; n += 2) {
    lampAction(s, 'adjust', n);
    const r = lampReadings(s);
    assert.equal(s.resistance, n);
    close(r.v1 + r.v2, 12);
    close(r.i2 + r.bypass, r.current);
    close(r.watts, r.v1 * r.current + r.v2 * r.i2 + r.heat);
    close(r.heat, r.bypass ** 2 * n);
    assert.equal(r.v1 === 6 && r.v2 === 6, n === 12);
  }
  run(s, 'reset');
  for (const bad of [2, 13, Infinity, NaN, 26]) lampAction(s, 'adjust', bad);
  assert.equal(s.resistance, 12);
  assert.deepEqual(lampReadings(s), {
    v1: 6,
    v2: 6,
    current: 1,
    i2: 0.5,
    bypass: 0.5,
    watts: 12,
    heat: 3,
    bridged: true,
  });
});
test('the order of the shunt terminals does not affect operation or scoring', () => {
  for (const pins of [
    ['p4', 'p2', 'p5', 'p3'],
    ['p2', 'p5', 'p4', 'p3'],
  ]) {
    const s = initialLamps();
    run(s, 'start', 'six', 'power', 'three', ...pins, 'power');
    assert.equal(s.stage, 'tune');
    assert.ok(s.power);
    lampAction(s, 'adjust', 12);
    run(s, 'confirm');
    assert.equal(s.stage, 'heat');
    lampAction(s, 'check', 3);
    assert.equal(s.stage, 'won');
    assert.equal(earned(s.errors), 3);
    const learner = {};
    dcJobs.slice(0, 4).forEach((job) => bank(learner, job, 3));
    assert.equal(dcJobs[4].code, '7.3.1');
    assert.equal(canPlay(learner, dcJobs, 5), false);
    bank(learner, dcJobs[4], earned(s.errors));
    assert.ok(canPlay(learner, dcJobs, 5));
    assert.ok(motorLink({ search: '?play=lamps', hash: '#game/engineering' }, 'lamps'));
  }
});
test('wrong responses give targeted explanations and incomplete wiring cannot energise', () => {
  const s = initialLamps();
  run(s, 'start', 'same');
  assert.equal(s.note, 'rated');
  run(s, 'six', 'power', 'six');
  assert.equal(s.note, 'target');
  run(s, 'three', 'p4', 'p1');
  assert.equal(s.note, 'wrongLamp');
  run(s, 'p2', 'p3');
  assert.equal(s.note, 'pair');
  run(s, 'p2', 'p4', 'power');
  assert.equal(s.note, 'missing');
  assert.equal(s.power, false);
  run(s, 'p4');
  assert.deepEqual(s.leads, [null, null]);
  run(s, 'p4', 'p2', 'p3', 'p5', 'power', 'confirm');
  assert.equal(s.note, 'balance');
  lampAction(s, 'adjust', 12);
  run(s, 'confirm');
  lampAction(s, 'check', 12);
  assert.equal(s.note, 'heat');
  lampAction(s, 'check', NaN);
  assert.equal(s.note, 'number');
  lampAction(s, 'check', 3);
  assert.equal(s.errors, 5);
  assert.equal(earned(s.errors), 1);
  run(s, 'reset');
  assert.deepEqual(s, initialLamps());
});

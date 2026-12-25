import test from 'node:test';
import assert from 'node:assert/strict';
import { coilModel, inductorAction, inductorSample, newPhaseL } from './src/et/phase-l-state.js';
import { timeAt } from './src/et/phase-trace.js';
import { bank, canPlay, earned } from './src/et/workshop.js';
import { acJobs } from './src/et/ac.js';

const near = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) < 1e-7, actual + ' vs ' + expected);
function run(s, ...steps) {
  for (const [key, value] of steps) inductorAction(s, key, value);
  return s;
}
test('7.5.3 matches the series RL equation, energy and rising current crossings over the whole dial', () => {
  const s = newPhaseL();
  for (let hz = 500; hz <= 2000; hz += 250) {
    run(s, ['hz', hz]);
    assert.equal(s.hz, hz);
    for (const winding of [false, true]) {
      if (s.winding !== winding) run(s, ['coil']);
      const { lag, delay, peak } = coilModel(s);
      if (winding) assert.ok(lag > 0 && lag < Math.PI / 2);
      else near(lag, Math.PI / 2);
      near(inductorSample(s, 0).voltage, 0);
      near(inductorSample(s, delay).channel, 0);
      assert.ok(inductorSample(s, delay + 0.001).channel > 0);
      for (const sign of [-1, 1]) {
        const a = inductorSample(s, delay + (sign * 250) / hz);
        near(a.channel, sign * peak);
        near(a.energyUJ, 0.01 * peak ** 2);
      }
      for (let n = -4; n <= 24; n++) {
        const ms = (n * 1000) / (20 * hz),
          dt = 1e-6;
        const a = inductorSample(s, ms);
        const rate =
          (inductorSample(s, ms + dt).channel - inductorSample(s, ms - dt).channel) / (2 * dt);
        near(a.voltage, a.resistiveV + 0.02 * rate);
        near(a.energyUJ, 0.01 * a.channel ** 2);
        if (!winding) near(inductorSample({ ...s, angle: 90 }, ms).trial, a.channel);
      }
    }
  }
});
test('7.5.3 compares both measurements at the same frequency and snaps each trace correctly', () => {
  const s = run(
    newPhaseL(),
    ['coil'],
    ['hz', 2000],
    ['start'],
    ['coil'],
    ['hz', 500],
    ['cursor', 0.25],
  );
  assert.deepEqual(s, { ...newPhaseL(), stage: 'cross' });
  near(coilModel(s).delay, 0.25);
  assert.equal(timeAt(347 / 1200, 0.05, 0.5), 0.25);
  run(s, ['check', 'voltage'], ['cursor', 0.24], ['cursor', 0.55], ['cursor', NaN]);
  assert.equal(s.cursor, 0);
  run(s, ['cursor', 0.25], ['check'], ['angle', 90], ['check'], ['check']);
  assert.equal(s.note, 'switch');
  assert.equal(s.errors, 0);
  run(s, ['coil'], ['hz', 2000]);
  assert.equal(s.hz, 1000);
  near(coilModel(s).delay, 0.2);
  near((coilModel(s).lag * 180) / Math.PI, 72);
  assert.equal(timeAt(330 / 1200, 0.05, 0.5), 0.2);
  run(s, ['coil']);
  near(coilModel(s).delay, 0.25);
});
test('7.5.3 corrects errors individually and cannot skip the second measurement', () => {
  const s = newPhaseL();
  function wrong(note, ...steps) {
    run(s, ...steps);
    assert.equal(s.note, note);
  }
  wrong('cross', ['start'], ['check', 'current']);
  wrong('together', ['check', 'both']);
  wrong('half', ['check', 'voltage'], ['cursor', 0.5], ['check']);
  wrong('opposite', ['cursor', 0.25], ['check'], ['angle', 180], ['check']);
  wrong('winding', ['angle', 90], ['check'], ['coil'], ['check']);
  wrong('difference', ['cursor', 0.2], ['check'], ['check', 18]);
  wrong('lag', ['check', 90]);
  wrong('inductive', ['check', 72], ['check', 2]);
  wrong('sum', ['check', 3]);
  assert.equal(s.errors, 9);
  run(s, ['check', 1], ['check', 2], ['coil']);
  assert.equal(s.stage, 'won');
  assert.equal(s.winding, true);
  assert.equal(earned(s.errors), 1);
  run(s, ['reset']);
  assert.deepEqual(s, newPhaseL());
});
test('7.5.3 needs the capacitor lab and awards a clean run three stars to unlock 7.6.1', () => {
  const student = {};
  for (const job of acJobs.slice(0, 3)) bank(student, job, 3);
  assert.ok(!canPlay(student, acJobs, 4));
  bank(student, acJobs[3], 2);
  assert.ok(canPlay(student, acJobs, 4));
  assert.ok(!canPlay(student, acJobs, 5));
  const s = run(
    newPhaseL(),
    ['start'],
    ['check', 'voltage'],
    ['cursor', 0.25],
    ['check'],
    ['angle', 90],
    ['check'],
    ['coil'],
    ['cursor', 0.2],
    ['check'],
    ['check', 72],
    ['check', 1],
  );
  assert.equal(s.stage, 'won');
  bank(student, acJobs[4], earned(s.errors));
  assert.equal(student.yard['core-12-7.5.3'], 3);
  assert.equal(acJobs[5].code, '7.6.1');
  assert.ok(canPlay(student, acJobs, 5));
  assert.ok(!canPlay(student, acJobs, 6));
});

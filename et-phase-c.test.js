import test from 'node:test';
import assert from 'node:assert/strict';
import { newPhaseC, capacitorAction, capacitorSample } from './src/et/phase-c-state.js';
import { timeAt } from './src/et/phase-trace.js';
import { bank, earned, canPlay } from './src/et/workshop.js';
import { acJobs } from './src/et/ac.js';

function run(s, ...commands) {
  for (const [key, value] of commands) capacitorAction(s, key, value);
  return s;
}
test('7.5.2 current is the rate of change of charge and leads voltage by a quarter cycle', () => {
  const s = newPhaseC();
  for (let hz = 500; hz <= 2000; hz += 250) {
    capacitorAction(s, 'hz', hz);
    assert.equal(s.hz, hz);
    const T = 1000 / hz;
    const zero = capacitorSample(s, T / 4),
      crest = capacitorSample(s, T / 2);
    assert.ok(Math.abs(zero.voltage) < 1e-10);
    assert.ok(Math.abs(zero.channel - (8 * Math.PI * hz) / 1000) < 1e-9);
    assert.equal(crest.voltage, 4);
    assert.equal(crest.chargeUC, 4);
    assert.ok(Math.abs(crest.channel) < 1e-10);
    for (let i = -4; i <= 32; i++) {
      const ms = (T * i) / 16,
        dt = 0.000001;
      const sample = capacitorSample({ ...s, angle: 90 }, ms);
      const derivative =
        (capacitorSample(s, ms + dt).chargeUC - capacitorSample(s, ms - dt).chargeUC) / (2 * dt);
      assert.ok(Math.abs(derivative - sample.channel) < 1e-6);
      assert.ok(Math.abs(sample.trial - sample.channel) < 1e-10);
    }
  }
});
test('7.5.2 cursor snaps to 0.05 ms and only the active controls can change settings', () => {
  assert.equal(timeAt(347 / 1200, 0.05, 0.5), 0.25);
  assert.equal(timeAt(1, 0.05, 0.5), 0.5);
  assert.equal(timeAt(0, 0.05, 0.5), 0);
  const s = run(
    newPhaseC(),
    ['hz', 2000],
    ['start'],
    ['hz', 2000],
    ['cursor', 0.25],
    ['angle', 90],
    ['check', 'current'],
    ['cursor', 0.23],
    ['cursor', 0.55],
    ['cursor', NaN],
  );
  assert.equal(s.stage, 'delay');
  assert.deepEqual([s.cursor, s.angle, s.hz], [0, 0, 1000]);
});
test('7.5.2 explains misconceptions and requires retuning before the final answer', () => {
  const s = run(newPhaseC(), ['start'], ['check', 'both']);
  assert.equal(s.note, 'together');
  run(s, ['check', 'current'], ['cursor', 0.5], ['check']);
  assert.equal(s.note, 'half');
  run(s, ['cursor', 0.25], ['check'], ['angle', 180], ['check']);
  assert.equal(s.note, 'opposite');
  run(s, ['angle', 90], ['check'], ['check', 1]);
  assert.equal(s.note, 'peak');
  run(s, ['check', 0], ['check', 0.125]);
  assert.equal(s.note, 'frequency');
  assert.equal(s.stage, 'tune');
  assert.equal(s.errors, 4);
  run(s, ['hz', 2000], ['check', 0.5]);
  assert.equal(s.note, 'period');
  run(s, ['check', 0.125]);
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 1);
  run(s, ['reset']);
  assert.deepEqual(s, newPhaseC());
});
test('7.5.2 awards three stars for a clean run and unlocks the inductor job', () => {
  const learner = {};
  for (const job of acJobs.slice(0, 2)) bank(learner, job, 3);
  assert.ok(!canPlay(learner, acJobs, 3));
  bank(learner, acJobs[2], 2);
  assert.ok(canPlay(learner, acJobs, 3));
  assert.ok(!canPlay(learner, acJobs, 4));
  const s = run(
    newPhaseC(),
    ['start'],
    ['check', 'current'],
    ['cursor', 0.25],
    ['check'],
    ['angle', 90],
    ['check'],
    ['check', 0],
    ['hz', 2000],
    ['check', 0.125],
  );
  assert.equal(s.stage, 'won');
  bank(learner, acJobs[3], earned(s.errors));
  assert.equal(learner.yard['core-12-7.5.2'], 3);
  assert.equal(acJobs[4].code, '7.5.3');
  assert.ok(canPlay(learner, acJobs, 4));
  assert.ok(!canPlay(learner, acJobs, 5));
});

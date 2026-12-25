import test from 'node:test';
import assert from 'node:assert/strict';
import { newPhaseR, phaseAction, periodMs, resistorSample } from './src/et/phase-r-state.js';
import { timeAt } from './src/et/phase-r-trace.js';
import { bank, earned, canPlay } from './src/et/workshop.js';
import { acJobs } from './src/et/ac.js';

function run(s, ...commands) {
  for (const [key, value] of commands) phaseAction(s, key, value);
  return s;
}
test('7.5.1 ideal 100 Ω load follows the voltage at all settings, even with the display inverted', () => {
  const s = newPhaseR();
  for (let hz = 250; hz <= 1500; hz += 250) {
    phaseAction(s, 'hz', hz);
    const T = periodMs(hz);
    assert.equal(s.hz, hz);
    assert.equal(resistorSample(s, T / 4).voltage, 4);
    assert.equal(resistorSample(s, T / 4).mA, 40);
    assert.equal(resistorSample(s, (3 * T) / 4).mA, -40);
    for (let i = -5; i < 50; i++) {
      const ms = (T * i) / 20;
      const a = resistorSample(s, ms),
        b = resistorSample({ ...s, inverted: true }, ms);
      assert.ok(Math.abs(a.voltage - (100 * a.mA) / 1000) < 1e-10);
      assert.equal(a.mA, b.mA);
      assert.equal(a.channel, -b.channel);
    }
  }
});
test('7.5.1 aligns both views with zero at the second division and snaps to 0.25 ms', () => {
  for (let i = 0; i <= 8; i++) assert.equal(timeAt((262 + i * 85) / 1200, 0.25), i * 0.25);
  assert.equal(timeAt(0.01, 0.25), 0);
  assert.equal(timeAt(1, 0.25), 2);
  const s = run(
    newPhaseR(),
    ['hz', 750],
    ['invert'],
    ['start'],
    ['check', 'both'],
    ['cursor', 0.9],
    ['cursor', null],
    ['hz', 250],
    ['invert'],
  );
  assert.equal(s.hz, 500);
  assert.equal(s.inverted, false);
  assert.equal(s.cursor, 1);
});
test('7.5.1 explains wrong direction, cycle, apparent phase and frequency separately', () => {
  const s = newPhaseR();
  function note(reason, ...commands) {
    run(s, ...commands);
    assert.equal(s.note, reason);
  }
  note('cross', ['start'], ['check', 'voltage']);
  note('falling', ['check', 'both'], ['check']);
  note('repeat', ['cursor', 2], ['check']);
  note('delay', ['cursor', 0.25], ['check']);
  note('angle', ['cursor', 0], ['check'], ['check', 90]);
  note('switch', ['check', 0], ['check', 180]);
  assert.equal(s.errors, 5);
  note('apparent', ['invert'], ['check', 0]);
  note('invert', ['check', 90]);
  note('restore', ['check', 180], ['check']);
  note('tune', ['invert'], ['hz', 750], ['check']);
  run(s, ['hz', 1000], ['check']);
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 1);
  phaseAction(s, 'reset');
  assert.deepEqual(s, newPhaseR());
});
test('7.5.1 requires RMS completion for scoring and opens only the next capacitor lab', () => {
  const learner = {};
  assert.equal(acJobs[2].code, '7.5.1');
  bank(learner, acJobs[0], 3);
  assert.ok(!canPlay(learner, acJobs, 2));
  bank(learner, acJobs[1], 2);
  assert.ok(canPlay(learner, acJobs, 2));
  const s = run(
    newPhaseR(),
    ['start'],
    ['check', 'both'],
    ['cursor', 0],
    ['check'],
    ['check', 0],
    ['invert'],
    ['check', 180],
    ['invert'],
    ['hz', 1000],
    ['check'],
  );
  assert.equal(s.stage, 'won');
  assert.equal(periodMs(s.hz), 1);
  bank(learner, acJobs[2], earned(s.errors));
  assert.equal(learner.yard['core-12-7.5.1'], 3);
  assert.equal(acJobs[3].code, '7.5.2');
  assert.ok(canPlay(learner, acJobs, 3));
  assert.ok(!canPlay(learner, acJobs, 4));
});

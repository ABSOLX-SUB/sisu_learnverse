import test from 'node:test';
import assert from 'node:assert/strict';
import { job, newEnergy, energyAction, readings, usage } from './src/et/energy-state.js';
import { installationJobs } from './src/et/installation.js';
import { bank, canPlay, earned } from './src/et/workshop.js';

function act(s, ...items) {
  for (const item of items) {
    if (Array.isArray(item)) energyAction(s, ...item);
    else energyAction(s, item);
  }
  return s;
}
const trial = () =>
  act(newEnergy(), 'start', ['pick', 0], ['answer', 150], 'check', ['answer', 9], 'check');
test('S11 keeps power, time, energy and the illustrative flat rate distinct', () => {
  const s = newEnergy();
  assert.deepEqual(usage(150), { energy: [9, 1.35], cost: [360, 54], money: 306, saved: 7.65 });
  for (let h = 0; h <= 24; h++) {
    act(s, ['daily', h], ['rate', 55]);
    const { time, energy, cost } = readings(s);
    assert.equal(time, h * 30);
    assert.deepEqual(energy, [(h * 1800) / 1000, (h * 270) / 1000]);
    assert.equal(cost[1], Math.round(h * 27 * 55) / 100);
  }
  act(s, 'a', ['daily', 7]);
  assert.deepEqual(readings(s).energy, [null, 1.89]);
  act(s, 'start');
  assert.equal(s.rate, 40);
  assert.deepEqual(s.enabled, [true, true]);
  assert.deepEqual(readings(s).energy, [null, null]);
});
test('S11 protects predictions, pause and replay from bad inputs and premature completion', () => {
  const s = trial();
  assert.equal(s.stage, 'run');
  act(s, 'check', ['tick', 120]);
  assert.equal(s.elapsed, 0);
  act(s, 'play', ['tick', 50], 'play', ['tick', 50], 'check');
  assert.equal(s.stage, 'run');
  assert.equal(s.running, false);
  assert.deepEqual(readings(s).energy, [3, 0.45]);
  act(s, 'play', ['tick', NaN], ['tick', -1], ['tick', 400]);
  assert.equal(s.elapsed, 150);
  assert.equal(s.running, false);
  act(s, 'play');
  assert.equal(s.elapsed, 0);
  act(s, 'finish', 'check');
  assert.equal(s.stage, 'saving');
  assert.deepEqual(readings(s).energy, [9, 1.35]);
  act(s, 'reset');
  assert.deepEqual(s, newEnergy());
});
test('S11 rejects incorrect units, unsupported dial values and answers below or over the maximum', () => {
  const s = act(newEnergy(), 'start', ['pick', 2]);
  assert.equal(s.note, 'power');
  act(s, ['pick', 0], ['answer', 151], ['answer', Infinity], ['answer', 250]);
  assert.equal(s.answer, 0);
  act(s, 'check');
  assert.equal(s.note, 'hours');
  act(s, ['answer', 150], 'check', ['answer', 6], 'check');
  assert.equal(s.note, 'predict');
  act(s, ['answer', 9], 'check', 'finish', 'check', ['answer', 7.62], 'check');
  assert.equal(s.answer, 0);
  assert.equal(s.note, 'saving');
  act(s, ['answer', 7.65], 'check', ['pick', 2]);
  assert.equal(s.note, 'cost');
  act(s, ['pick', 1]);
  for (const v of [0, 6, 8, 24]) {
    act(s, ['answer', v], 'check');
    assert.equal(s.note, 'budget');
  }
  act(s, ['answer', 7], 'check');
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 1);
});
test('S11 follows the consumer unit and a perfect run completes all four installation jobs', () => {
  const student = {};
  for (const item of installationJobs.slice(0, 2)) bank(student, item, 3);
  assert.equal(canPlay(student, installationJobs, 3), false);
  bank(student, installationJobs[2], 3);
  assert.ok(canPlay(student, installationJobs, 3));
  const s = act(
    trial(),
    'play',
    ['tick', 150],
    'check',
    ['answer', 7.65],
    'check',
    ['pick', 1],
    ['answer', 7],
    'check',
  );
  assert.equal(s.stage, 'won');
  bank(student, job, earned(s.errors));
  assert.equal(student.yard['skill--S11'], 3);
  assert.equal(
    Object.values(student.yard).reduce((a, b) => a + b),
    12,
  );
});

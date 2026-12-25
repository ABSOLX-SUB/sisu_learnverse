import test from 'node:test';
import assert from 'node:assert/strict';
import { job, newDriver, driverAction, rod, dimensions } from './src/et/driver-state.js';
import { manufacturingJobs } from './src/et/manufacturing.js';
import { bank, canPlay, earned } from './src/et/workshop.js';

function act(s, ...keys) {
  for (const key of keys) driverAction(s, ...(Array.isArray(key) ? key : [key]));
  return s;
}
const shaped = () =>
  act(newDriver(), 'start', 'ans0', ['bend', 100], 'check', ['length', 80], ['width', 40], 'check');
const selected = () => act(shaped(), 'ans0', 'tip1', 'check', 'steel1');
test('8.4.1 bend keeps the rod length and does not kink halfway through the sweep', () => {
  for (let percent = 0; percent <= 100; percent++) {
    const { path, shaft } = rod(80, 40, percent);
    let total = shaft,
      previous = 0;
    for (let i = 1; i < path.length; i++) {
      const dx = path[i][0] - path[i - 1][0],
        dz = path[i][1] - path[i - 1][1];
      total += Math.hypot(dx, dz);
      const heading = Math.atan2(dz, -dx);
      assert.ok(Math.cos(heading - previous) > 0.99);
      previous = heading;
    }
    assert.ok(Math.abs(total - 320) < 1e-6);
  }
});
test('8.4.1 dimensions include both 3 mm radii', () => {
  for (const length of [74, 80, 86])
    for (const width of [34, 40, 46]) {
      const { path } = rod(length, width, 100),
        z = path.map((p) => p[1]);
      assert.ok(Math.abs(6 - Math.min(...path.map((p) => p[0])) - length) < 1e-6);
      assert.ok(Math.abs(6 + Math.max(...z) - Math.min(...z) - width) < 1e-6);
    }
});
test('8.4.1 reject incomplete loops, wrong deviations, wrong fit and wrong test evidence separately', () => {
  const s = act(newDriver(), 'start', 'ans2', 'ans0', ['bend', 95], 'check');
  assert.equal(s.stage, 'form');
  act(s, ['bend', 100], 'check', ['length', 80], 'check');
  assert.equal(s.note, 'size');
  act(s, ['width', 40], 'check', 'ans1');
  assert.equal(s.note, 'compare');
  assert.deepEqual(dimensions(s), [81, 39, 100]);
  act(s, 'ans0', 'tip0', 'check');
  assert.equal(s.note, 'round');
  act(s, 'tip2', 'check');
  assert.equal(s.note, 'large');
  act(s, 'tip1', 'check', 'steel0');
  assert.equal(s.note, 'sample');
  assert.equal(earned(s.errors), 1);
  act(s, 'reset');
  assert.deepEqual(s, newDriver());
});
test('8.4.1 blade must align and seat before the screw can turn', () => {
  const s = selected();
  act(s, ['depth', 100], ['turn', 90]);
  assert.equal(s.note, 'blocked');
  assert.equal(s.depth, 0);
  assert.equal(s.turn, 0);
  act(s, ['angle', 0], ['depth', 99], 'check');
  assert.equal(s.note, 'seat');
  act(s, ['depth', 100], ['angle', 15]);
  assert.equal(s.depth, 0);
  act(s, ['angle', 0], ['depth', 100], 'check', ['turn', Infinity], ['turn', -1], ['turn', 130]);
  assert.equal(s.turn, 0);
  act(s, ['turn', 89], 'check');
  assert.equal(s.note, 'turn');
});
test('8.4.1 the bottle opener unlocks the screwdriver and the quarter turn unlocks the rack', () => {
  const student = {};
  assert.equal(canPlay(student, manufacturingJobs, 1), false);
  bank(student, manufacturingJobs[0], 3);
  assert.ok(canPlay(student, manufacturingJobs, 1));
  assert.equal(canPlay(student, manufacturingJobs, 2), false);
  const s = act(selected(), ['angle', 0], ['depth', 100], 'check', ['turn', 90], 'check');
  assert.equal(s.stage, 'won');
  bank(student, job, earned(s.errors));
  assert.equal(student.yard['core-12-8.4.1'], 3);
  assert.ok(canPlay(student, manufacturingJobs, 2));
});

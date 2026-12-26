import test from 'node:test';
import assert from 'node:assert/strict';
import { bank, canPlay, earned } from './src/et/workshop.js';
import { manufacturingJobs } from './src/et/manufacturing.js';
import {
  gearAction,
  job,
  newGears,
  advance,
  angle,
  layout,
  output,
  pairs,
  tau,
  progress,
} from './src/et/gears-state.js';
import { profile } from './src/et/gears-profile.js';
function act(s, ...steps) {
  for (const a of steps) gearAction(s, ...(Array.isArray(a) ? a : [a]));
  return s;
}
const count = () => act(newGears(), 'start', 'input', ['rpm', 120], 'check');
function run() {
  const s = count();
  act(s, ...Array(12).fill('tooth'), 'check', 'ans0', ['prediction', 40], 'check');
  return s;
}
test('S5 requires the correct driver and converts turns per second to rpm', () => {
  const s = act(newGears(), 'idler', ['pair', 2], 'start', 'output', 'check', 'play');
  assert.equal(s.note, 'driver');
  assert.equal(s.idler, false);
  assert.equal(s.pair, 0);
  act(s, 'input', ['rpm', 190], ['rpm', 119]);
  assert.equal(s.rpm, 0);
  act(s, ['rpm', 60], 'check');
  assert.equal(s.note, 'speed');
  act(s, ['rpm', 120], 'check');
  assert.equal(s.stage, 'count');
});
test('S5 pause, step and rewind never skip the one-turn observation', () => {
  const s = act(count(), 'play');
  advance(s, 0.25);
  assert.equal(s.travel, 1.5);
  act(s, 'play', 'tooth', 'check', ['drag', 12], ['rpm', 180], 'idler');
  advance(s, 8);
  assert.equal(s.stage, 'count');
  assert.equal(s.travel, 2);
  assert.equal(s.rpm, 120);
  assert.equal(s.idler, false);
  act(s, 'rewind', 'slow', 'play');
  advance(s, 10);
  assert.ok(progress(s));
  assert.equal(s.travel, 12);
  assert.ok(!s.running);
  act(s, 'check', 'ans2');
  assert.equal(s.note, 'flow');
  act(s, 'ans0', ['prediction', 60], 'check');
  assert.equal(s.note, 'predict');
  assert.equal(s.errors, 2);
  assert.equal(earned(s.errors), 2);
});
test('S5 three input turns equal one output turn at either playback speed', () => {
  for (const slow of [true, false]) {
    const s = run();
    if (!slow) act(s, 'slow');
    act(s, 'play');
    const duration = slow ? 6 : 1.5;
    advance(s, duration / 2);
    assert.equal(s.travel, 18);
    act(s, 'check');
    assert.equal(s.stage, 'run');
    advance(s, duration);
    assert.equal(s.travel, 36);
    assert.equal(output(s), 40);
    act(s, 'check', 'ans1');
    assert.equal(s.note, 'direction');
    act(s, 'ans0');
    assert.equal(s.stage, 'won');
    assert.equal(earned(s.errors), 2);
    assert.deepEqual(act(s, 'reset'), newGears());
  }
});
test('S5 every pair shares a pitch line and each mesh reverses angular motion', () => {
  for (const [pair, [a, b]] of pairs.entries())
    for (const idler of [true, false]) {
      const s = act(newGears(), ['pair', pair], ['rpm', 120]);
      if (idler) act(s, 'idler');
      assert.equal(output(s), (120 * a) / b);
      const wheels = layout(s);
      assert.equal(wheels.length, idler ? 3 : 2);
      for (let i = 0; i < wheels.length; i++) {
        const g = wheels[i],
          pts = profile(g);
        assert.ok(pts.every(([x, y]) => Number.isFinite(x + y)));
        assert.equal(
          pts.filter(([x, y]) => Math.abs(Math.hypot(x, y) - (g.r + g.module)) < 1e-8).length,
          2 * g.n,
        );
        if (i === 0) continue;
        const prev = wheels[i - 1];
        assert.ok(Math.abs(g.x - prev.x - prev.r - g.r) < 1e-8);
        for (const d of [0, 0.5, 1, 4.78, -13, 36]) {
          const phase = (angle(g, d) * g.n + angle(prev, d) * prev.n) / tau;
          assert.ok(Math.abs(phase - 0.5) < 1e-8);
        }
      }
      const out = wheels.at(-1);
      assert.ok(Math.abs((angle(out, b) - angle(out, 0)) / tau - (idler ? 1 : -1)) < 1e-8);
    }
});
test('S5 handbook pair and idler preserve the two output turns for six input turns', () => {
  const s = act(newGears(), ['pair', 2], 'idler', ['rpm', 120], 'play');
  advance(s, 3);
  assert.equal(s.travel, 120);
  assert.equal(s.travel / layout(s).at(-1).n, 2);
  act(s, ['rpm', 0]);
  assert.ok(!s.running);
  act(s, 'play');
  advance(s, 2);
  assert.equal(s.travel, 120);
  act(s, ['drag', -5]);
  assert.equal(s.travel, -5);
});
test('S5 follows S4 and the completed direction check opens batch pricing', () => {
  const learner = {};
  for (const j of manufacturingJobs.slice(0, 8)) bank(learner, j, 3);
  assert.ok(!canPlay(learner, manufacturingJobs, 9));
  bank(learner, manufacturingJobs[8], 3);
  assert.ok(canPlay(learner, manufacturingJobs, 9));
  assert.ok(!canPlay(learner, manufacturingJobs, 10));
  const s = act(run(), 'play');
  advance(s, 6);
  act(s, 'check', 'ans0');
  assert.equal(s.stage, 'won');
  bank(learner, job, earned(s.errors));
  assert.equal(learner.yard['skill--S5'], 3);
  assert.ok(canPlay(learner, manufacturingJobs, 10));
  assert.equal(manufacturingJobs[10].code, 'S10');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { newRc, rcAction, rcValues, rcWave, meter, active } from './src/et/rc-state.js';
import { rcLesson } from './src/et/rc-lesson.js';
import { plotDial } from './src/et/rc-screen.js';
import { bank, earned, canPlay } from './src/et/workshop.js';
import { acJobs } from './src/et/ac.js';

function run(s, ...commands) {
  for (const [k, v] of commands) rcAction(s, k, v);
  return s;
}
const pair = (s, a, b) => run(s, ['pin', a], ['pin', b]);
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' vs ' + b);
function ready() {
  const s = run(newRc(), ['start']);
  pair(s, 'B2', 'B1');
  return run(s, ['check'], ['answer', 1], ['dial', 4], ['check']);
}
test('7.6.2 samples sum instantaneously and reproduce RMS magnitudes at every setting', () => {
  const s = newRc();
  for (let c = 0; c <= 6; c += 0.5) {
    run(s, ['dial', c]);
    const values = rcValues(s);
    close(values.r, 3);
    close(values.c, c);
    if (c) close(0.01 / (2000 * Math.PI * values.capUF * 1e-6), c);
    else assert.equal(values.capUF, null);
    let a = 0,
      b = 0,
      d = 0,
      cross = 0;
    for (let i = 0; i < 200; i++) {
      const { vr, vc, vs } = rcWave(s, i / 200);
      close(vs, vr + vc);
      a += vr * vr;
      b += vc * vc;
      d += vs * vs;
      cross += vr * vc;
    }
    close(Math.sqrt(a / 200), 3);
    close(Math.sqrt(b / 200), c);
    close(Math.sqrt(d / 200), values.v);
    close(cross, 0);
    close(rcWave(s, 0.25).vr, Math.SQRT2 * 3);
    close(rcWave(s, 0.5).vc, Math.SQRT2 * c);
  }
});
test('7.6.2 keeps output off until the link and scale are correct and rejects invalid settings', () => {
  const s = run(newRc(), ['start'], ['pin', 'A'], ['pin', 'A'], ['check']);
  assert.deepEqual(s.pins, []);
  assert.equal(s.errors, 0);
  assert.equal(s.note, 'select');
  run(pair(s, 'A', 'D'), ['check']);
  assert.equal(s.note, 'link');
  assert.equal(active(s), false);
  assert.equal(meter(s), null);
  run(pair(s, 'B1', 'B2'), ['check'], ['answer', 0]);
  assert.equal(s.note, 'scale0');
  assert.equal(active(s), false);
  run(s, ['answer', 1], ['dial', NaN], ['dial', 1.1], ['dial', 7], ['check']);
  assert.equal(s.dial, 1);
  assert.equal(s.note, 'tune');
  assert.ok(active(s));
  assert.equal(plotDial(s, 363, 580), 4);
});
test('7.6.2 accepts either end of the jumper and either probe order but rejects readings across the link', () => {
  for (const joint of ['B1', 'B2']) {
    const s = ready();
    run(pair(s, 'B1', 'B2'), ['check']);
    assert.equal(meter(s), 0);
    assert.equal(s.note, 'same');
    run(pair(s, 'D', 'A'), ['check']);
    assert.equal(s.stage, 'resistor');
    pair(s, joint, 'A');
    assert.equal(meter(s), 3);
    run(s, ['check']);
    pair(s, 'D', joint);
    assert.equal(meter(s), 4);
    run(s, ['check']);
    assert.equal(s.stage, 'formula');
  }
});
test('7.6.2 corrects the 7 V misconception and explains each incorrect choice in both languages', () => {
  const s = ready();
  for (const [a, b] of [
    ['A', 'D'],
    ['A', 'B1'],
    ['B2', 'D'],
  ])
    run(pair(s, a, b), ['check']);
  run(s, ['answer', 0], ['answer', 2], ['dial', 7], ['check']);
  assert.equal(s.note, 'sum');
  assert.equal(s.stage, 'vector');
  assert.equal(meter(s), 5);
  assert.equal(plotDial(s, 363, 580), 5);
  run(s, ['dial', 5], ['check'], ['answer', 2], ['answer', 0]);
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 1);
  for (const key of [
    'scale0',
    'scale2',
    'formula0',
    'formula1',
    'limits1',
    'limits2',
    'link',
    'same',
    'source',
    'resistor',
    'capacitor',
    'vector',
    'sum',
    'tune',
  ]) {
    assert.ok(rcLesson((en) => en).hints[key]);
    assert.match(rcLesson((_, si) => si).hints[key], /[\u0d80-\u0dff]/);
  }
  run(s, ['reset']);
  assert.deepEqual(s, newRc());
});
test('the final 7.6.2 bench requires 7.6.1 and a clean run completes all seven AC jobs', () => {
  const student = {};
  for (const j of acJobs.slice(0, 5)) bank(student, j, 3);
  assert.ok(!canPlay(student, acJobs, 6));
  bank(student, acJobs[5], 3);
  assert.ok(canPlay(student, acJobs, 6));
  const s = ready();
  for (const [a, b, v] of [
    ['A', 'D', 5],
    ['A', 'B1', 3],
    ['B2', 'D', 4],
  ]) {
    pair(s, a, b);
    assert.equal(meter(s), v);
    run(s, ['check']);
  }
  run(s, ['answer', 2], ['dial', 5], ['check'], ['answer', 0]);
  assert.equal(s.stage, 'won');
  bank(student, acJobs[6], earned(s.errors));
  assert.equal(student.yard['core-12-7.6.2'], 3);
  assert.equal(
    acJobs.reduce((n, j) => n + student.yard[j.key], 0),
    21,
  );
});

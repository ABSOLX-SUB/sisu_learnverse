import assert from 'node:assert/strict';
import test from 'node:test';
import {
  job,
  samples,
  offset,
  initial,
  advance,
  display,
  stable,
  count,
  total,
  choices,
  ppt,
  stars,
} from './src/bst/wq-state.js';
import { diagram, report, show } from './src/bst/wq-diagram.js';
import { bstBenches } from './src/bst/benches.js';
import { inZone } from './src/bst/course.js';
import { waterCourse } from './src/bst/water-course.js';

const run = (s, ...keys) => keys.forEach((key) => (Array.isArray(key) ? advance(s, ...key) : advance(s, key)));
const wait = ['tick', 9];
const zero = ['start', 'down', 'down', 'down', 'cal'];
const sample = (n) => [n, wait, 'record', 'mSalt', wait, 'record', 'mTemp', wait, 'record', 'mPh', 'rinse', wait];
const all = [...zero, ...sample('A'), ...sample('B'), ...sample('C')];
const en = (e) => e,
  si = (e, s) => s;

test('water comparison bench is job 08, first in Water quality', () => {
  assert.equal(job.id, 8);
  assert.equal(job.page, 62);
  assert.equal(bstBenches.find((b) => b.id === 'bst-water').job, 8);
  assert.equal(inZone(3)[0].id, 8);
});

test('a correct run zeroes the meter, fills nine cells and keeps three stars', () => {
  const s = initial();
  run(s, ...all);
  assert.equal(count(s), total);
  assert.equal(s.stage, 'acid');
  for (const r of samples) assert.deepEqual(s.log[r.sample], { ph: r.ph, salt: r.salt, temp: r.temp });
  run(s, 'qB', 'sA', 'u0');
  assert.equal(s.stage, 'won');
  assert.equal(stars(s.errors), 3);
  assert.equal(ppt(s.log.A.salt), 0.035);
});

test('the zero error must be removed on distilled water before sampling', () => {
  const s = initial();
  run(s, 'start');
  assert.equal(display(s).value, offset);
  run(s, 'A');
  assert.equal(s.warn, 'zerofirst');
  assert.equal(s.at, 'rinse');
  run(s, 'mPh');
  assert.equal(s.warn, 'zeromode');
  assert.equal(s.errors, 0);
  run(s, 'cal');
  assert.equal(s.warn, 'high');
  assert.equal(s.errors, 1);
  run(s, 'down', 'down', 'down', 'down', 'cal');
  assert.equal(s.warn, 'low');
  run(s, 'up', 'cal');
  assert.equal(s.stage, 'measure');
  assert.equal(display(s).value, 7);
});

test('the probe must be rinsed between samples and the reading must be stable', () => {
  const s = initial();
  run(s, ...zero, 'record');
  assert.equal(s.warn, 'nosample');
  run(s, 'A', 'record');
  assert.equal(s.warn, 'unstable');
  assert.equal(stable(s), false);
  assert.equal(count(s), 0);
  run(s, wait);
  assert.equal(s.warn, '');
  run(s, 'record', 'record');
  assert.equal(s.warn, 'logged');
  assert.equal(count(s), 1);
  assert.equal(s.errors, 0);
  run(s, 'B');
  assert.equal(s.warn, 'rinse');
  assert.equal(s.at, 'A');
  assert.equal(s.errors, 1);
  run(s, 'rinse', 'B', wait, 'mSalt');
  assert.equal(stable(s), false);
  run(s, wait, 'record');
  assert.equal(s.log.B.salt, 5);
});

test('wrong answers are explained and cost stars', () => {
  const s = initial();
  run(s, ...all, 'qA', 'qA', 'qC', 'qB', 'sC', 'sA', 'u35', 'u0');
  assert.equal(s.stage, 'won');
  assert.equal(s.errors, 4);
  assert.equal(stars(s.errors), 1);
});

test('free practice changes sample A only and keeps the assessed table', () => {
  const s = initial();
  run(s, ...all, 'qB', 'sA', 'u0', 'explore', ['set', 80], 'A', wait);
  assert.equal(s.stage, 'free');
  assert.equal(s.mode, 'salt');
  assert.equal(display(s).value, 80);
  run(s, 'B');
  assert.equal(s.warn, 'rinse');
  assert.equal(s.errors, 0);
  run(s, ['set', 999]);
  assert.equal(s.saltA, 100);
  assert.equal(s.log.A.salt, 35);
  assert.match(report(s, en), /35 ppm/);
});

test('answers match the lesson and readings stay hidden until recorded', () => {
  for (const t of [en, si]) {
    const steps = waterCourse(t)[8].steps;
    assert.equal(steps[0].answer, 0);
    assert.equal(choices('acid').indexOf('qB'), steps[2].answer);
    assert.equal(choices('salt').indexOf('sA'), steps[3].answer);
    assert.equal(choices('unit').indexOf('u0'), steps[4].answer);
    const s = initial();
    assert.doesNotMatch(report(s, t), /8\.4|35 ppm|28 °C|0\.035/);
    run(s, ...zero, 'A', wait, 'record');
    assert.match(report(s, t), />7\.0</);
    assert.doesNotMatch(report(s, t), /35 ppm/);
    assert.match(diagram(s, t), /data-vn="rinse"/);
    assert.equal(show('ph', 7, true), '7.0');
    assert.equal(show('salt', 35, true), '35');
    assert.equal(show('salt', 34.62, false), '34.6');
    // Lesson table cells match the recorded values.
    steps[1].rows.forEach((row, i) => {
      const r = samples[i];
      assert.deepEqual(row, [show('ph', r.ph, true), show('salt', r.salt, true) + ' ppm', show('temp', r.temp, true) + ' °C']);
    });
  }
});

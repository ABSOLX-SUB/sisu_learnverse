import assert from 'node:assert/strict';
import test from 'node:test';
import { job, width, weeks, initial, advance, busy, week, choices, stars } from './src/bst/layer-state.js';
import { diagram, report } from './src/bst/layer-diagram.js';
import { bstBenches } from './src/bst/benches.js';
import { inZone } from './src/bst/course.js';
import { plantCourse } from './src/bst/plant-course.js';

const run = (s, ...keys) => keys.forEach((key) => (Array.isArray(key) ? advance(s, ...key) : advance(s, key)));
const wait = ['tick', 9];
const all = ['start', 'brB', ['set', 2.5], 'cut', 'coir', 'ends', wait, 'look', 'roots'];
const en = (e) => e,
  si = (e, s) => s;

test('air layering bench is job 11, first in Plant propagation', () => {
  assert.equal(job.id, 11);
  assert.equal(job.page, 65);
  assert.equal(inZone(4)[0].id, 11);
  assert.equal(bstBenches.find((b) => b.id === 'bst-air-layer').job, 11);
});

test('a correct run keeps three stars', () => {
  const s = initial();
  run(s, ...all);
  assert.equal(s.stage, 'won');
  assert.equal(stars(s.errors), 3);
  assert.equal(week(s), weeks);
});

test('a wrong band width is blocked and charged once per value', () => {
  const s = initial();
  run(s, 'start', 'brB', 'cut', 'cut');
  assert.equal(s.stage, 'band');
  assert.equal(s.warn, 'narrow');
  assert.equal(s.errors, 1);
  run(s, ['set', 5]);
  assert.equal(s.warn, '');
  run(s, 'cut');
  assert.equal(s.warn, 'wide');
  assert.equal(s.errors, 2);
  run(s, ['set', 2.5], 'cut');
  assert.equal(s.stage, 'medium');
});

test('wrong choices cost a star and keep the step open', () => {
  const s = initial();
  run(s, 'start', 'brA', 'brA', 'brC');
  assert.equal(s.stage, 'branch');
  assert.equal(s.errors, 2);
  run(s, 'brB', ['set', 2.5], 'cut', 'pool', 'coir', 'middle', 'ends', wait, 'look', 'leaf', 'roots');
  assert.equal(s.stage, 'won');
  assert.equal(s.errors, 5);
  assert.equal(stars(s.errors), 1);
});

test('roots cannot be checked before they have grown', () => {
  const s = initial();
  run(s, 'start', 'brB', ['set', 2.5], 'cut', 'coir', 'ends', ['tick', 1], 'look');
  assert.equal(s.stage, 'grow');
  assert.equal(s.warn, 'early');
  assert.equal(busy(s), true);
  assert.equal(s.errors, 0);
  run(s, wait);
  assert.equal(s.warn, '');
  run(s, 'look');
  assert.equal(s.stage, 'check');
});

test('free practice replays rooting week by week', () => {
  const s = initial();
  run(s, ...all, 'explore', ['set', 2]);
  assert.equal(week(s), 2);
  run(s, ['set', 99]);
  assert.equal(week(s), weeks);
  assert.equal(s.errors, 0);
});

test('answers match the lesson and results stay hidden until earned', () => {
  for (const t of [en, si]) {
    const steps = plantCourse(t)[11].steps;
    assert.equal(choices('branch').indexOf('brB'), steps[0].answer);
    assert.equal(width, steps[1].answer);
    assert.equal(choices('medium').indexOf('coir'), steps[2].answer);
    assert.equal(choices('wrap').indexOf('ends'), steps[3].answer);
    assert.equal(choices('check').indexOf('roots'), steps[4].answer);
    const s = initial();
    assert.doesNotMatch(report(s, t), /2\.5 cm/);
    assert.doesNotMatch(diagram(s, t), /2\.5 cm/);
    run(s, ...all);
    assert.match(report(s, t), /2\.5 cm/);
  }
});

import assert from 'node:assert/strict';
import test from 'node:test';
import {
  job,
  book,
  sightLine,
  initial,
  advance,
  reading,
  level,
  answer,
  stars,
  choices,
  dials,
} from './src/bst/rl-state.js';
import { diagram, report, scope } from './src/bst/rl-diagram.js';
import { bstBenches } from './src/bst/benches.js';
import { inZone } from './src/bst/course.js';
import { surveyCourse } from './src/bst/survey-course.js';

const run = (s, ...keys) => keys.forEach((key) => (Array.isArray(key) ? advance(s, ...key) : advance(s, key)));
const setUp = ['start', 'right', 'right', 'right', 'right', 'lock'];
const read = (at, cm) => ['aim' + at, 'focus', ['set', cm], 'book'];
const sum = (v) => [['set', v], 'check'];
const all = [
  ...setUp,
  ...read('A', 150),
  ...sum(10150),
  ...read('X', 80),
  'cRise',
  ...sum(10070),
  ...read('B', 210),
  ...sum(130),
  ...sum(9940),
  'kMinus',
];
const en = (e) => e,
  si = (e, s) => s;

test('level book bench is job 07, the last practical in Land surveying', () => {
  assert.equal(job.id, 7);
  assert.equal(job.page, 61);
  assert.equal(bstBenches.find((b) => b.id === 'bst-rl').job, 7);
  assert.deepEqual(inZone(2).map((j) => j.id), [5, 6, 7]);
});

test('a correct run fills the level book and keeps three stars', () => {
  const s = initial();
  run(s, ...all);
  assert.equal(s.stage, 'won');
  assert.equal(s.errors, 0);
  assert.equal(stars(s.errors), 3);
  assert.deepEqual(s.log, { A: 150, X: 80, B: 210 });
  assert.equal(sightLine, 10150);
  assert.deepEqual(['A', 'X', 'B'].map((at) => level(s, at)), book.map((r) => r.rl));
  // Every reduced level is the sight line minus the staff reading.
  for (const at of ['A', 'X', 'B']) assert.equal(level(s, at), sightLine - reading(s, at));
});

test('the instrument must be level, aimed at the right staff and focused', () => {
  const s = initial();
  run(s, 'start', 'lock');
  assert.equal(s.warn, 'tilted');
  assert.equal(s.stage, 'level');
  run(s, 'right', 'right', 'right', 'right', 'lock', 'book');
  assert.equal(s.warn, 'noaim');
  assert.equal(s.errors, 1);
  run(s, 'aimX', 'focus', ['set', 150], 'book');
  assert.equal(s.warn, 'wrongstaff');
  run(s, 'aimA', ['set', 150], 'book');
  assert.equal(s.warn, 'blur');
  assert.equal(s.stage, 'sightA');
  run(s, 'focus', 'book');
  assert.equal(s.stage, 'hi');
  assert.equal(s.errors, 3);
  assert.equal(stars(s.errors), 1);
});

test('wrong readings, sums and choices block progress', () => {
  const s = initial();
  run(s, ...setUp, 'aimA', 'focus', ['set', 152], 'book', 'book');
  assert.equal(s.warn, 'readHigh');
  assert.equal(s.errors, 1);
  run(s, ['set', 150]);
  assert.equal(s.warn, '');
  run(s, 'book', ...sum(10000));
  assert.equal(s.warn, 'hiLow');
  run(s, ...sum(10150), ...read('X', 80), 'cFall');
  assert.equal(s.stage, 'change');
  assert.equal(s.warn, 'cFall');
  run(s, 'cRise', ...sum(10070), ...read('B', 210), ...sum(200));
  assert.equal(s.warn, 'fallHigh');
  run(s, ...sum(130), ...sum(9940), 'kPlus', 'kMinus');
  assert.equal(s.stage, 'won');
  assert.equal(s.errors, 5);
});

test('free practice moves the ground at X without touching the assessed book', () => {
  const s = initial();
  run(s, ...all, 'explore', ['set', -50], 'aimX', 'focus');
  assert.equal(s.stage, 'free');
  assert.equal(reading(s, 'X'), 200);
  assert.equal(level(s, 'X'), 9950);
  run(s, ['set', 999]);
  assert.equal(s.lift, 120);
  assert.equal(s.errors, 0);
  assert.deepEqual(s.log, { A: 150, X: 80, B: 210 });
  assert.match(report(s, en), /100\.70/);
});

test('answers match the lesson and stay hidden until earned', () => {
  for (const t of [en, si]) {
    const steps = surveyCourse(t)[7].steps;
    const s = initial();
    assert.equal(answer(s, 'hi') / 100, steps[1].answer);
    assert.equal(choices('change').indexOf('cRise'), steps[2].answer);
    assert.equal(answer(s, 'rlX') / 100, steps[3].answer);
    assert.equal(answer(s, 'fall') / 100, steps[4].answer);
    assert.equal(answer(s, 'rlB') / 100, steps[5].answer);
    assert.equal(choices('check').indexOf('kMinus'), steps[6].answer);
    assert.doesNotMatch(report(s, t), /101\.50|100\.70|99\.40|1\.50|0\.80|2\.10/);
    run(s, ...setUp, 'aimA', 'focus');
    assert.doesNotMatch(scope(s, t), />1\.50</);
    assert.match(diagram(s, t), /data-vn="aimX"/);
    run(s, ['set', 150], 'book');
    assert.match(report(s, t), /1\.50/);
    assert.doesNotMatch(report(s, t), /101\.50|100\.70/);
  }
  for (const k of Object.keys(dials)) assert.notEqual(dials[k].start, answer(initial(), k));
});

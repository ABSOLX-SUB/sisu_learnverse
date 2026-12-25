import assert from 'node:assert/strict';
import test from 'node:test';
import { job, clarity, right, initial, advance, ntuA, ntuB, shown, busy, choices, drop, stars } from './src/bst/clear-state.js';
import { diagram, report, tint } from './src/bst/clear-diagram.js';
import { bstBenches } from './src/bst/benches.js';
import { waterCourse } from './src/bst/water-course.js';

const run = (s, ...keys) => keys.forEach((key) => (Array.isArray(key) ? advance(s, ...key) : advance(s, key)));
const wait = ['tick', 9];
const all = ['start', ['set', 250], 'pour', 'filter', wait, 'readA', 'fines', ['set', 2.5], 'add', 'stir', wait, 'calm', wait, 'readB', ['set', 75], 'check', 'bClear'];
const en = (e) => e,
  si = (e, s) => s;

test('clarification bench is job 10 in Water quality', () => {
  assert.equal(job.id, 10);
  assert.equal(job.page, 64);
  assert.equal(job.zone, 3);
  assert.equal(bstBenches.find((b) => b.id === 'bst-clarify').job, 10);
});

test('a correct run records 55 and 20 NTU and keeps three stars', () => {
  const s = initial();
  run(s, ...all);
  assert.equal(s.stage, 'won');
  assert.deepEqual(s.log, { A: clarity.cloth, B: clarity.settled });
  assert.equal(stars(s.errors), 3);
  assert.equal(drop(clarity.start, clarity.settled), right.percent);
});

test('wrong volume, dose and percentage are blocked and charged once each', () => {
  const s = initial();
  run(s, 'start', 'pour', 'pour');
  assert.equal(s.stage, 'split');
  assert.equal(s.warn, 'volumeLow');
  assert.equal(s.errors, 1);
  run(s, ['set', 500]);
  assert.equal(s.warn, '');
  run(s, 'pour');
  assert.equal(s.warn, 'volumeHigh');
  run(s, ['set', 250], 'pour', 'filter', wait, 'readA', 'fines', 'add');
  assert.equal(s.warn, 'massHigh');
  run(s, ['set', 2.5], 'add', 'stir', wait, 'calm', wait, 'readB', 'check');
  assert.equal(s.warn, 'percentLow');
  assert.equal(s.errors, 4);
  assert.equal(stars(s.errors), 1);
});

test('readings wait for the filter and for settling', () => {
  const s = initial();
  run(s, 'start', ['set', 250], 'pour', 'readA');
  assert.equal(s.warn, 'nofilter');
  run(s, 'filter', ['tick', 1], 'readA');
  assert.equal(s.warn, 'early');
  assert.equal(busy(s), true);
  assert.ok(ntuA(s) < clarity.start && ntuA(s) > clarity.cloth);
  run(s, wait);
  assert.equal(s.warn, '');
  run(s, 'readA', 'fines', ['set', 2.5], 'add', 'stir', ['tick', 1]);
  assert.equal(s.stage, 'stir');
  run(s, wait);
  assert.equal(s.stage, 'still');
  run(s, 'calm', ['tick', 1], 'readB');
  assert.equal(s.warn, 'early');
  assert.equal(s.log.B, null);
  assert.equal(s.errors, 0);
  run(s, wait, 'readB');
  assert.equal(shown(s), clarity.settled);
});

test('wrong choices cost a star and keep the question open', () => {
  const s = initial();
  run(s, 'start', ['set', 250], 'pour', 'filter', wait, 'readA', 'all', 'all', 'evap');
  assert.equal(s.stage, 'cloth');
  assert.equal(s.errors, 2);
  run(s, 'fines', ['set', 2.5], 'add', 'stir', wait, 'shake', 'calm', wait, 'readB', ['set', 75], 'check', 'safe', 'aLower', 'bClear');
  assert.equal(s.stage, 'won');
  assert.equal(s.errors, 5);
});

test('free practice replays settling without changing the record', () => {
  const s = initial();
  run(s, ...all, 'explore', ['set', 0]);
  assert.equal(ntuB(s), clarity.start);
  run(s, ['set', 50]);
  assert.ok(ntuB(s) < clarity.start && ntuB(s) > clarity.settled);
  run(s, ['set', 100]);
  assert.equal(ntuB(s), clarity.settled);
  assert.equal(s.log.B, clarity.settled);
  assert.equal(s.errors, 0);
});

test('answers match the lesson and results stay hidden until earned', () => {
  for (const t of [en, si]) {
    const steps = waterCourse(t)[10].steps;
    assert.equal(choices('cloth').indexOf('fines'), steps[1].answer);
    assert.equal(choices('still').indexOf('calm'), steps[3].answer);
    assert.equal(choices('conclude').indexOf('bClear'), steps[6].answer);
    assert.equal(right.volume, steps[0].answer);
    assert.equal(right.mass, steps[2].answer);
    assert.equal(right.percent, steps[5].answer);
    const s = initial();
    assert.doesNotMatch(report(s, t), />55 NTU|>20 NTU|>75 %|>2\.5 mg|>250 mL/);
    assert.doesNotMatch(diagram(s, t), /55 NTU|20 NTU/);
    run(s, ...all);
    assert.match(report(s, t), />55 NTU/);
    assert.match(report(s, t), />75 %/);
  }
  assert.notEqual(tint(80), tint(20));
});

import assert from 'node:assert/strict';
import test from 'node:test';
import {
  job,
  phPairs,
  refs,
  before,
  gap,
  initial,
  advance,
  display,
  paper,
  count,
  total,
  choices,
  calibrated,
  sampling,
  stars,
} from './src/bst/wp-state.js';
import { diagram, report, chart } from './src/bst/wp-diagram.js';
import { bstBenches } from './src/bst/benches.js';
import { inZone } from './src/bst/course.js';
import { waterCourse } from './src/bst/water-course.js';

const run = (s, ...keys) => keys.forEach((key) => (Array.isArray(key) ? advance(s, ...key) : advance(s, key)));
const wait = ['tick', 9];
const times = (key, n) => Array(n).fill(key);
const cal = ['start', 'b7', wait, ...times('up', 5), 'cal', 'rinse', 'b4', wait, ...times('down', 4), 'cal', 'rinse', 'b11', wait, ...times('up', 4), 'cal'];
const measure = ['A', wait, 'record', 'rinse', 'B', wait, 'record', 'dipA', ['set', 6], 'match', 'dipB', ['set', 8], 'match'];
const all = [...cal, 'blot', ...measure];
const en = (e) => e,
  si = (e, s) => s;

test('water pH bench is job 09 in Water quality, after the comparison bench', () => {
  assert.equal(job.id, 9);
  assert.equal(job.page, 63);
  assert.equal(bstBenches.find((b) => b.id === 'bst-water-ph').job, 9);
  assert.deepEqual(inZone(3).slice(0, 2).map((j) => j.id), [8, 9]);
});

test('a correct run calibrates three buffers, fills four cells and keeps three stars', () => {
  const s = initial();
  assert.deepEqual(before, { b7: 6.5, b4: 4.4, b11: 10.6 });
  run(s, ...cal);
  assert.deepEqual(calibrated(s), { b7: true, b4: true, b11: true });
  assert.equal(s.stage, 'carry');
  assert.equal(sampling(s), false);
  run(s, 'blot');
  assert.equal(sampling(s), true);
  assert.equal(s.at, 'rinse');
  run(s, ...measure);
  assert.equal(count(s), total);
  assert.deepEqual(s.log, { paper: { A: 6, B: 8 }, meter: { A: 6.2, B: 7.6 } });
  assert.equal(s.stage, 'diff');
  run(s, ['set', 0.4], 'check', 'test', 'isB');
  assert.equal(s.stage, 'won');
  assert.equal(stars(s.errors), 3);
  assert.equal(gap, 0.4);
});

test('calibration follows the lesson order and needs a rinse between buffers', () => {
  const s = initial();
  run(s, 'start', 'b4');
  assert.equal(s.warn, 'order');
  assert.equal(s.at, 'rinse');
  run(s, 'up');
  assert.equal(s.warn, 'nobuffer');
  run(s, 'b7', 'cal');
  assert.equal(s.warn, 'unstable');
  assert.equal(s.errors, 0);
  run(s, wait);
  assert.equal(display(s).ph, 6.5);
  run(s, 'cal');
  assert.equal(s.warn, 'low');
  assert.equal(s.errors, 1);
  run(s, ...times('up', 6), 'cal');
  assert.equal(s.warn, 'high');
  run(s, 'down', 'cal', 'b4');
  assert.equal(s.stage, 'calb4'.replace('b', ''));
  assert.equal(s.warn, 'rinse');
  assert.equal(s.at, 'b7');
  assert.equal(s.errors, 3);
});

test('paper needs a dipped strip and the right chart colour', () => {
  const s = initial();
  run(s, ...cal, 'wipe');
  assert.equal(s.warn, 'wipe');
  run(s, 'blot', 'match');
  assert.equal(s.warn, 'nostrip');
  run(s, 'record');
  assert.equal(s.warn, 'nosample');
  run(s, 'b7');
  assert.equal(s.at, 'rinse');
  run(s, 'dipA', ['set', 8], 'match', 'match');
  assert.equal(s.warn, 'matchHigh');
  assert.equal(s.errors, 2);
  run(s, ['set', 5]);
  assert.equal(s.warn, '');
  run(s, 'match');
  assert.equal(s.warn, 'matchLow');
  run(s, ['set', 6], 'match', 'match');
  assert.equal(s.warn, 'logged');
  assert.equal(s.log.paper.A, 6);
  run(s, 'A', wait, 'record', 'B');
  assert.equal(s.warn, 'rinse');
  assert.equal(s.errors, 4);
});

test('wrong difference and wrong conclusions are blocked', () => {
  const s = initial();
  run(s, ...all, 'check', 'check');
  assert.equal(s.warn, 'diffHigh');
  assert.equal(s.errors, 1);
  run(s, ['set', 0.4], 'check', 'higher', 'test', 'isA', 'isB');
  assert.equal(s.stage, 'won');
  assert.equal(s.errors, 3);
});

test('free practice changes sample B only and keeps the assessed table', () => {
  const s = initial();
  run(s, ...all, ['set', 0.4], 'check', 'test', 'isB', 'explore', ['set', 5.4], 'B', wait);
  assert.equal(display(s).ph, 5.4);
  assert.equal(paper(s, 'B'), 5);
  assert.equal(paper(s, 'A'), 6);
  run(s, ['set', 99]);
  assert.equal(s.phB, 9);
  assert.equal(s.errors, 0);
  assert.deepEqual(s.log.meter, { A: 6.2, B: 7.6 });
  assert.match(report(s, en), />7\.6</);
});

test('answers match the lesson and results stay hidden until earned', () => {
  for (const t of [en, si]) {
    const steps = waterCourse(t)[9].steps;
    refs.forEach((b, i) => assert.equal(+b.slice(1), steps[i].answer));
    assert.equal(choices('carry').indexOf('blot'), steps[3].answer);
    assert.deepEqual(steps[4].rows, phPairs.map((p) => [String(p.paper), p.meter.toFixed(1)]));
    assert.equal(gap, steps[5].answer);
    assert.equal(choices('alone').indexOf('test'), steps[6].answer);
    assert.equal(choices('which').indexOf('isB'), steps[7].answer);
    const s = initial();
    assert.doesNotMatch(report(s, t), /6\.2|7\.6|0\.4/);
    assert.match(diagram(s, t), /data-vn="b11"/);
    run(s, ...cal, 'blot');
    assert.match(diagram(s, t), /data-vn="dipB"/);
    assert.doesNotMatch(diagram(s, t), /data-vn="b11"/);
    // An undipped strip stays blank, so its colour cannot be read early.
    assert.match(diagram(s, t), /data-pad="B" fill="#f4f1e6"/);
    run(s, 'dipB');
    assert.match(diagram(s, t), new RegExp('data-pad="B" fill="#' + phPairs[1].colour + '"'));
    assert.match(diagram(s, t), /data-pad="A" fill="#f4f1e6"/);
  }
  for (const p of phPairs) assert.equal(chart[p.paper].toLowerCase(), '#' + p.colour);
});

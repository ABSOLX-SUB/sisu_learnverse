import assert from 'node:assert/strict';
import test from 'node:test';
import {
  job,
  chain,
  diagonal,
  initial,
  advance,
  tape,
  areas,
  answer,
  stars,
  choices,
  dials,
} from './src/bst/chain-state.js';
import { diagram, report } from './src/bst/chain-diagram.js';
import { bstBenches } from './src/bst/benches.js';
import { inZone } from './src/bst/course.js';
import { surveyCourse } from './src/bst/survey-course.js';

const run = (s, ...keys) => keys.forEach((key) => (Array.isArray(key) ? advance(s, ...key) : advance(s, key)));
const all = ['start', 'dRoot', ['set', 3], 'check', ['set', 11], 'check', ['set', 50], 'check', 'tSum', 'aAll'];
const en = (e) => e,
  si = (e, s) => s;

test('chain survey bench is job 06 in Land surveying, after the level', () => {
  assert.equal(job.id, 6);
  assert.equal(job.page, 60);
  const bench = bstBenches.find((b) => b.id === 'bst-chain');
  assert.equal(bench.job, 6);
  assert.deepEqual(inZone(2).slice(0, 2).map((j) => j.id), [5, 6]);
});

test('a correct run finishes with three stars and the lesson area', () => {
  const s = initial();
  run(s, ...all);
  assert.equal(s.stage, 'won');
  assert.equal(s.errors, 0);
  assert.equal(stars(s.errors), 3);
  assert.deepEqual(areas(s), { tri: 50, top: 44.28, total: 94.28 });
  assert.deepEqual(s.log, { E: { at: 3, offset: 4 }, D: { at: 11, offset: 4 } });
});

test('the tape is shortest and square only at the true foot of the offset', () => {
  const s = initial();
  assert.deepEqual(tape(s, 'E', chain.e), { length: 4, angle: 90 });
  assert.deepEqual(tape(s, 'D', chain.d), { length: 4, angle: 90 });
  for (let peg = 0; peg <= 14; peg++) {
    if (peg !== chain.e) assert.ok(tape(s, 'E', peg).length > 4 && tape(s, 'E', peg).angle !== 90);
    if (peg !== chain.d) assert.ok(tape(s, 'D', peg).length > 4 && tape(s, 'D', peg).angle !== 90);
  }
  assert.equal(diagonal.toFixed(2), '14.14');
});

test('wrong choices and wrong pegs block progress and cost stars once each', () => {
  const s = initial();
  run(s, 'start', 'dSide');
  assert.equal(s.stage, 'diag');
  assert.equal(s.warn, 'dSide');
  assert.equal(s.laid, false);
  run(s, 'dSide');
  assert.equal(s.errors, 1);
  run(s, 'dRoot');
  assert.equal(s.laid, true);
  assert.equal(s.guess, dials.offE.start);
  run(s, 'check', 'check');
  assert.equal(s.warn, 'beyond');
  assert.equal(s.errors, 2);
  run(s, ['set', 7]);
  assert.equal(s.warn, '');
  run(s, ['set', 1], 'check');
  assert.equal(s.warn, 'before');
  assert.equal(s.stage, 'offE');
  run(s, ['set', 3], 'check', ['set', 11], 'check', ['set', 100], 'check');
  assert.equal(s.warn, 'triHigh');
  run(s, ['set', 50], 'check', 'tFull', 'tSum', 'aTwice', 'aAll');
  assert.equal(s.stage, 'won');
  assert.equal(stars(s.errors), 1);
});

test('dial values are clamped and keys from other stages are ignored', () => {
  const s = initial();
  run(s, 'dRoot', 'check', ['set', 5]);
  assert.equal(s.stage, 'intro');
  run(s, 'start', 'tSum', 'check');
  assert.equal(s.stage, 'diag');
  assert.equal(s.errors, 0);
  run(s, 'dRoot', ['set', 99]);
  assert.equal(s.guess, 14);
  run(s, ['set', -4]);
  assert.equal(s.guess, 0);
});

test('free practice changes the offsets without touching the assessed result', () => {
  const s = initial();
  run(s, ...all, 'explore', ['set', 6]);
  assert.equal(s.stage, 'free');
  assert.equal(s.offset, 6);
  assert.equal(areas(s).total, 116.43);
  run(s, ['set', 40]);
  assert.equal(s.offset, 6);
  assert.equal(s.errors, 0);
  assert.match(report(s, en), /94\.28 m²/);
});

test('answers match the lesson choices and stay hidden until earned', () => {
  for (const t of [en, si]) {
    const steps = surveyCourse(t)[6].steps;
    assert.equal(choices('diag').indexOf('dRoot'), steps[0].answer);
    assert.equal(choices('top').indexOf('tSum'), steps[4].answer);
    assert.equal(choices('total').indexOf('aAll'), steps[5].answer);
    const s = initial();
    assert.equal(answer(s, 'offE'), steps[1].answer);
    assert.equal(answer(s, 'offD'), steps[2].answer);
    assert.equal(answer(s, 'tri'), steps[3].answer);
    assert.doesNotMatch(report(s, t), /94\.28|44\.28|14\.14/);
    assert.doesNotMatch(diagram(s, t), /14\.14/);
    run(s, 'start', 'dRoot');
    assert.match(diagram(s, t), /data-vn="inc"/);
    assert.match(report(s, t), /14\.14 m/);
    assert.doesNotMatch(report(s, t), /94\.28/);
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { newDustpan, dustpanAction, layout, job } from './src/et/dustpan-state.js';
import { manufacturingJobs } from './src/et/manufacturing.js';
import { bank, canPlay, earned } from './src/et/workshop.js';
function act(s, ...actions) {
  for (const a of actions) dustpanAction(s, ...(Array.isArray(a) ? a : [a]));
  return s;
}
const flat = () => act(newDustpan(), 'start', ['width', 280], 'check', 'ans0');
const prepared = () => act(flat(), 'waste0', 'waste1', 'check');
const folded = () => act(prepared(), ['fold', 100], 'check');
const assembled = () => act(folded(), 'rivet1', 'rivet0', 'check', ['offset', 0], 'check');
test('8.5.3 explore each bend without placing fasteners on the graded blank', () => {
  const s = newDustpan();
  assert.ok(layout(s).handle);
  for (const [n, side, rear, tab] of [
    [0, 0, 0, 0],
    [40, 90, 0, 0],
    [60, 90, 45, 0],
    [80, 90, 90, 0],
    [90, 90, 90, 45],
    [100, 90, 90, 90],
  ]) {
    act(s, ['progress', n]);
    const f = layout(s);
    assert.deepEqual([f.side, f.rear, f.tab], [side, rear, tab]);
    assert.equal(f.rivets.every(Boolean), n === 100);
  }
  act(s, 'start');
  assert.equal(layout(s).side, 0);
  assert.ok(!layout(s).handle);
  assert.deepEqual(s.rivets, [false, false]);
});
test('8.5.3 include both walls and keep the two overlap tabs', () => {
  const s = act(newDustpan(), 'start', ['width', 240], 'check');
  assert.equal(s.note, 'width');
  act(s, ['width', 280], 'check', 'ans2');
  assert.equal(s.note, 'tabs');
  act(s, 'ans0', 'tab1');
  assert.deepEqual(s.cut, [false, false]);
  assert.equal(s.note, 'tabs');
  act(s, 'waste1', 'waste1', 'check');
  assert.equal(s.stage, 'trim');
  act(s, 'waste0', 'check');
  assert.equal(s.stage, 'fold');
  assert.equal(earned(s.errors), 1);
});
test('8.5.3 reject premature fastening, incomplete bends and invalid slider values', () => {
  const s = act(
    prepared(),
    'rivet0',
    ['fold', 99],
    ['fold', 100.2],
    ['fold', NaN],
    ['fold', Infinity],
    ['progress', 100],
    'check',
  );
  assert.equal(s.fold, 99);
  assert.equal(s.note, 'fold');
  assert.deepEqual(s.rivets, [false, false]);
  act(s, ['fold', 100], 'check', 'rivet0', 'rivet0', 'check');
  assert.equal(s.note, 'join');
  act(s, 'rivet1', 'check', 'check');
  assert.equal(s.note, 'handle');
  act(s, ['offset', 0], 'check');
  assert.equal(s.stage, 'sweep');
});
test('8.5.3 require both sweeps and invalidate the old result after moving the lip', () => {
  const s = act(assembled(), ['gap', 0], 'brush', 'check');
  assert.equal(s.stage, 'sweep');
  act(s, ['gap', 8], 'brush', 'check');
  assert.equal(s.tested, true);
  assert.equal(s.stage, 'sweep');
  act(s, ['gap', 0], 'check');
  assert.equal(s.swept, false);
  act(s, 'brush', 'check', 'ans1');
  assert.equal(s.note, 'inspect');
  act(s, 'ans0', 'ans1');
  assert.equal(s.stage, 'won');
  act(s, 'reset');
  assert.deepEqual(s, newDustpan());
});
test('8.5.3 opens after the pulley and unlocks S1 on completion', () => {
  const student = {};
  for (const j of manufacturingJobs.slice(0, 3)) bank(student, j, 3);
  assert.ok(!canPlay(student, manufacturingJobs, 4));
  bank(student, manufacturingJobs[3], 3);
  assert.ok(canPlay(student, manufacturingJobs, 4));
  assert.ok(!canPlay(student, manufacturingJobs, 5));
  const s = act(assembled(), 'brush', ['gap', 0], 'brush', 'check', 'ans0');
  assert.equal(s.stage, 'won');
  bank(student, job, earned(s.errors));
  assert.equal(student.yard['core-12-8.5.3'], 3);
  assert.equal(manufacturingJobs[5].code, 'S1');
  assert.ok(canPlay(student, manufacturingJobs, 5));
});

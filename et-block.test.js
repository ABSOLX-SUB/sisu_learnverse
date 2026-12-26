import test from 'node:test';
import assert from 'node:assert/strict';
import { job, newBlock, layout, blockAction, outline } from './src/et/block-state.js';
import { manufacturingJobs } from './src/et/manufacturing.js';
import { bank, canPlay, earned } from './src/et/workshop.js';
function act(s, ...actions) {
  for (const a of actions) blockAction(s, ...(Array.isArray(a) ? a : [a]));
  return s;
}
const mark = () => act(newBlock(), 'start', 'ans0');
const draw = () => act(mark(), ['mark', 20], 'check', ['cut', 10], 'check');
const trace = () => act(draw(), ...outline.slice(1).map((point) => ['point', point]), 'check');
test('S1 explore and reset leave the original front intact for the first question', () => {
  const s = act(newBlock(), 'toggle');
  assert.equal(layout(s).lift, 0);
  act(s, ['lift', 100], 'start', 'ans2');
  assert.equal(s.stage, 'face');
  assert.equal(s.note, 'face');
  assert.equal(layout(s).area, 1800);
  act(s, 'reset');
  assert.deepEqual(s, newBlock());
});
test('S1 width and cut are separate measurements with bounded increments', () => {
  const s = act(mark(), ['mark', 21], ['mark', Infinity], ['cut', 10], 'check');
  assert.equal(s.mark, 10);
  assert.equal(s.cut, 0);
  assert.equal(s.note, 'mark');
  act(s, ['mark', 20], 'check', ['cut', 20], ['cut', -1], ['cut', NaN], 'check');
  assert.equal(s.note, 'cut');
  assert.equal(layout(s).y, 10);
  act(s, ['cut', 10], 'check');
  assert.equal(s.stage, 'trace');
  assert.equal(layout(s).area, 1600);
});
test('S1 the outline closes at the origin and matches the remaining front area', () => {
  const s = draw();
  assert.deepEqual(outline[0], outline.at(-1));
  const twiceArea = outline
    .slice(1)
    .reduce((total, [x, y], i) => total + outline[i][0] * y - outline[i][1] * x, 0);
  assert.equal(twiceArea / 2, layout(s).area);
  assert.equal(twiceArea / 2, job.actions[3].target);
});
test('S1 reject skipped turns, allow undo and require all six edges', () => {
  const s = act(draw(), ['point', [60, 20]], ['point', [60, 0]], 'undo', 'undo');
  assert.equal(s.trace, 0);
  assert.equal(s.errors, 1);
  act(s, ...outline.slice(1, -1).map((p) => ['point', p]), 'check');
  assert.equal(s.stage, 'trace');
  assert.equal(s.note, 'trace');
  act(s, ['point', [0, 0]], 'check');
  assert.equal(s.stage, 'which');
  assert.equal(s.errors, 2);
});
test('S1 plan and right share coordinates with the traced inside corner', () => {
  const s = act(trace(), 'ans2');
  assert.equal(s.note, 'which');
  act(s, 'ans0', ['plan', 20], 'check');
  assert.equal(s.note, 'plan');
  act(s, ['plan', outline[3][0]], 'check', ['right', 10], 'check');
  assert.equal(s.note, 'right');
  act(s, ['right', outline[3][1]], 'check', ['area', 1800], 'check');
  assert.equal(s.note, 'area');
  act(s, ['area', 1600], 'check');
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 1);
});
test('S1 follows the dustpan and a perfect drawing unlocks S2', () => {
  const learner = {};
  for (const j of manufacturingJobs.slice(0, 4)) bank(learner, j, 3);
  assert.ok(!canPlay(learner, manufacturingJobs, 5));
  bank(learner, manufacturingJobs[4], 3);
  assert.ok(canPlay(learner, manufacturingJobs, 5));
  assert.ok(!canPlay(learner, manufacturingJobs, 6));
  const s = act(
    trace(),
    'ans0',
    ['plan', 40],
    'check',
    ['right', 20],
    'check',
    ['area', 1600],
    'check',
  );
  assert.equal(s.stage, 'won');
  bank(learner, job, earned(s.errors));
  assert.equal(learner.yard['skill--S1'], 3);
  assert.equal(manufacturingJobs[6].code, 'S2');
  assert.ok(canPlay(learner, manufacturingJobs, 6));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { bank, canPlay, earned } from './src/et/workshop.js';
import { manufacturingJobs } from './src/et/manufacturing.js';
import {
  batchAction,
  job,
  newBatch,
  totals,
  fixed,
  capacity,
  ready,
} from './src/et/batch-state.js';
import { costRows, chart } from './src/et/batch-chart.js';
function act(s, ...steps) {
  for (const a of steps) batchAction(s, ...(Array.isArray(a) ? a : [a]));
  return s;
}
const predict = () => act(newBatch(), 'start', 'ans0', ['answer', 250], 'check');
const dispatch = () => act(predict(), ['answer', 12], 'check');
const order = () =>
  act(dispatch(), 'five', 'five', 'sell', 'sell', 'check', 'five', 'sell', 'sell', 'sell', 'check');
const second = () => act(order(), ['answer', 2000], 'check', ['answer', 15], 'check');
test('S10 setup is paid once and the two break-even quantities match the lesson', () => {
  const s = act(newBatch(), 'clear');
  assert.equal(totals(s).balance, -fixed);
  assert.equal(totals(s).unit, job.actions[1].target);
  assert.equal(totals(s).needed, job.actions[2].target);
  act(s, 'five', 'five', 'sell');
  assert.equal(totals(s).balance, -250);
  act(s, 'sell');
  assert.equal(totals(s).revenue, 8400);
  assert.equal(totals(s).balance, 0);
  const full = order();
  assert.equal(full.stage, 'surplus');
  assert.equal(totals(full).balance, job.actions[3].target);
  assert.equal(totals(full).total, 12000);
  const revised = second();
  assert.equal(revised.sold, 0);
  assert.equal(revised.cost, 500);
  assert.equal(totals(revised).needed, job.actions[4].target);
  act(revised, 'five', 'five', 'five');
  assert.equal(totals(revised).total, 10500);
  assert.equal(totals(revised).balance, 0);
});
test('S10 all free practice prices cover setup on the first whole sale or never', () => {
  const s = newBatch();
  for (let price = 400; price <= 900; price += 25)
    for (let cost = 350; cost <= 600; cost += 25) {
      act(s, ['price', price], ['cost', cost]);
      const r = totals(s);
      if (price <= cost) assert.equal(r.needed, null);
      else {
        assert.ok((r.needed - 1) * r.unit < fixed);
        assert.ok(r.needed * r.unit >= fixed);
      }
      for (let n = 0; n <= capacity; n++) {
        const row = totals({ ...s, sold: n });
        assert.equal(row.balance, n * price - (fixed + n * cost));
        assert.equal(row.balance >= 0, r.needed !== null && n >= r.needed);
      }
    }
});
test('S10 guided orders ignore free controls, invalid steps and early checks', () => {
  const s = act(newBatch(), ['price', 400], ['cost', 600], 'start', 'sell', 'check', 'ans1');
  assert.equal(s.sold, 0);
  assert.equal(s.price, 700);
  assert.equal(s.cost, 450);
  assert.equal(s.note, 'fixed');
  act(s, 'ans0', ['answer', 249], ['price', 600], 'check');
  assert.equal(s.answer, 0);
  assert.equal(s.note, 'unit');
  act(s, ['answer', 250], 'check', ['answer', 21], 'check');
  assert.equal(s.stage, 'predict');
  assert.equal(earned(s.errors), 1);
  act(s, ['answer', 12], 'check', 'five', 'five', 'five', 'check');
  assert.equal(s.stage, 'recover');
  assert.ok(!ready(s));
  act(s, 'undo', 'undo', 'undo');
  assert.ok(ready(s));
  act(s, 'check', 'check');
  assert.equal(s.stage, 'fill');
});
test('S10 rising material cost requires a new calculation and a fresh run', () => {
  const s = act(order(), ['answer', 5000], 'check');
  assert.equal(s.note, 'surplus');
  act(s, ['answer', 2000], 'check', ['answer', 12], 'check');
  assert.equal(s.note, 'rise');
  act(s, ['answer', 15], 'check', 'five', 'five', 'check');
  assert.equal(s.stage, 'verify');
  act(s, 'five', 'check');
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 2);
  act(s, 'five', 'sell', ['cost', 450], ['price', 700]);
  assert.equal(s.sold, 20);
  assert.equal(s.errors, 2);
  act(s, 'clear', 'undo');
  assert.equal(s.sold, 0);
  assert.deepEqual(act(s, 'reset'), newBatch());
});
test('S10 cost sheets and graphs show finite values in both languages', () => {
  for (const i of [0, 1]) {
    const t = (...options) => options[i];
    const s = act(second(), 'five', 'five', 'five');
    assert.equal(costRows(s, t).at(-1)[1], 15);
    assert.match(chart(s, t), /circle/);
    act(s, 'check', ['price', 400], ['cost', 400]);
    assert.ok(!/NaN|Infinity|undefined/.test(chart(s, t)));
    assert.equal(typeof costRows(s, t).at(-1)[1], 'string');
  }
});
test('S10 follows gear ratios and completes the manufacturing list', () => {
  const learner = {};
  for (const j of manufacturingJobs.slice(0, -2)) bank(learner, j, 3);
  const i = manufacturingJobs.indexOf(job);
  assert.equal(i, manufacturingJobs.length - 1);
  assert.ok(!canPlay(learner, manufacturingJobs, i));
  bank(learner, manufacturingJobs[i - 1], 3);
  assert.ok(canPlay(learner, manufacturingJobs, i));
  const s = act(second(), 'five', 'five', 'five', 'check');
  assert.equal(s.stage, 'won');
  bank(learner, job, earned(s.errors));
  assert.equal(learner.yard['skill--S10'], 3);
});

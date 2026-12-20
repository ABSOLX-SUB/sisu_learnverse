import test from 'node:test';
import assert from 'node:assert/strict';
import { digitalJobs as jobs } from './src/et/digital.js';
import { digitalLessons } from './src/et/digital-lessons.js';
import { digitalPanel } from './src/et/digital-display.js';
import {
  digitalState,
  counter,
  divide,
  gates,
  maskForRow,
  row,
  timer,
  toggleLatch,
} from './src/et/digital-state.js';
import { model, sockets } from './src/et/digital-model.js';
import { attempt, bank, best, canPlay, nextJob } from './src/et/workshop.js';
import { workshopCorrection } from './src/et/feedback.js';
const en = (x) => x,
  si = (_, x) => x;
test('six digital practicals lead to station F with 36 reachable checkpoints and 21 stars', () => {
  const user = {};
  assert.deepEqual(
    jobs.map((j) => j.page),
    [58, 59, 60, 61, 62, 63, 81],
  );
  assert.deepEqual(
    jobs.map((j) => j.actions.length),
    [4, 4, 4, 4, 4, 4, 12],
  );
  for (const [i, j] of jobs.entries()) {
    assert.equal(nextJob(user, jobs), i);
    assert.ok(canPlay(user, jobs, i) && !canPlay(user, jobs, i + 1));
    for (const a of j.actions) {
      for (const field of [a.prompt, a.hint, a.reason]) assert.match(field, / \/ .*[඀-෿]/);
      if (a.kind === 'dial') {
        const ticks = Math.round((a.target - a.min) / a.step);
        assert.ok(
          ticks >= 0 && a.target <= a.max && attempt(a, [], +(a.min + ticks * a.step).toFixed(2)),
        );
      } else if (a.kind === 'switches') assert.equal(a.labels.length, sockets(j.id).length);
      else assert.equal(new Set(a.options).size, a.options.length);
    }
    bank(user, j, 3);
    bank(user, j, 1);
  }
  assert.equal(nextJob(user, jobs), -1);
  assert.equal(
    jobs.reduce((n, j) => n + best(user, j), 0),
    21,
  );
});
test('all eight truth table predictions include intermediate X and mask future answers', () => {
  const expected = ['00', '01', '11', '10', '11', '10', '00', '01'];
  for (const [i, xy] of expected.entries()) {
    const v = maskForRow(i);
    assert.equal(row(v), i.toString(2).padStart(3, '0'));
    assert.equal(gates(v, false).y, Number(i !== 0));
    const { x, y } = gates(v, true);
    assert.equal(String(x) + y, xy);
    for (const mask of [1, 2, 4]) assert.notEqual(gates(v ^ mask, true).y, y);
    const a = jobs.at(-1).actions[i + 1];
    assert.equal(a.options[0], xy);
    assert.deepEqual([...a.options].sort(), ['00', '01', '10', '11']);
    assert.equal(digitalState(83, i + 1, 0).bits, v);
    const svg = digitalPanel(83, i + 1, 0, [], en, true);
    assert.equal(svg.match(/>\?</g)?.length, 2);
    assert.equal((svg.match(/>·</g) || []).length, 2 * (7 - i));
  }
});
test('feedback holds after release and retries recover from any reachable latch setting', () => {
  let v = 2;
  for (const [i, mask] of [1, 1, 2, 2].entries()) {
    const a = jobs[1].actions[i];
    assert.equal(a.start, v);
    v = toggleLatch(v, mask);
    assert.equal(v, [7, 6, 0, 2][i]);
    assert.ok(attempt(a, [], v));
    for (let state of [0, 1, 2, 6, 7]) {
      if (state === v) continue;
      const { retry } = workshopCorrection(a, state, [], en);
      for (const key of retry.match(/\b[SE]\b/g)) state = a.toggle(state, key === 'S' ? 1 : 2);
      assert.equal(state, v);
    }
  }
});
test('scope, one-shot lamp, rollovers and divisor use the simulated time base', () => {
  assert.equal(+timer(10).period.toFixed(1), 207.9);
  assert.equal(+timer(20).period.toFixed(1), 415.8);
  assert.equal(jobs[3].actions[2].pulseMs, 1100);
  assert.notDeepEqual(model(54, 2, [], 1, true), model(54, 2, [], 1, false));
  assert.deepEqual([9, 10, 16].map(counter), [
    { binary: 9, decimal: 9 },
    { binary: 10, decimal: 0 },
    { binary: 0, decimal: 6 },
  ]);
  assert.deepEqual(divide(5), { hz: 1, seconds: 1 });
});
test('all lesson poses and extreme control settings draw in both languages', () => {
  for (const t of [en, si]) {
    const pages = digitalLessons(t);
    assert.equal(pages.length, 4);
    function draw(id, s, done, v) {
      const parts = model(id, s, done, v);
      assert.ok(
        parts.length > 10 &&
          parts.every((p) =>
            p.every((val, k) => (k === 6 ? /^[a-f0-9]{6}$/i.test(val) : Number.isFinite(val))),
          ),
      );
      const svg = digitalPanel(id, s, v, done, t, true);
      assert.match(svg, /role="img"/);
      assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
    }
    for (const page of pages) {
      assert.ok(page.title && page.quiz.every(Boolean));
      for (const view of page.views) {
        assert.ok(view.label && view.body && view.example);
        draw(...view.pose);
      }
    }
    for (const j of jobs) {
      for (const [s, a] of j.actions.entries())
        for (const v of [a.start ?? a.min ?? 0, a.max ?? a.target ?? 0]) draw(j.id, s, [], v);
      draw(j.id, j.actions.length, [], 0);
    }
  }
});

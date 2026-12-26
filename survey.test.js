import test from 'node:test';
import assert from 'node:assert/strict';
import { surveyJobs as jobs } from './src/et/survey.js';
import { model } from './src/et/survey-model.js';
import { surveyPanel } from './src/et/survey-display.js';
import { surveyLessons } from './src/et/survey-lessons.js';
import {
  treeHeight,
  opposite,
  book,
  observations,
  levelBook,
  mmOnPlan,
  surveyState,
  plot,
} from './src/et/survey-state.js';
import { attempt, bank, best, canPlay, nextJob } from './src/et/workshop.js';
import { project } from './src/et/projection.js';
const en = (x) => x,
  si = (_, x) => x;
test('seven surveys and exam G unlock in sequence and keep up to 24 stars', () => {
  const user = {};
  assert.deepEqual(
    jobs.map((j) => j.page),
    [65, 66, 67, 68, 69, 70, 71, 82],
  );
  assert.equal(jobs.flatMap((j) => j.actions).length, 37);
  for (const [i, j] of jobs.entries()) {
    assert.equal(nextJob(user, jobs), i);
    assert.ok(canPlay(user, jobs, i) && !canPlay(user, jobs, i + 1));
    for (const a of j.actions) {
      for (const text of [a.prompt, a.hint, a.reason]) assert.match(text, / \/ .*[඀-෿]/);
      if (a.kind === 'dial') {
        const n = Math.round((a.target - a.min) / a.step);
        assert.ok(n > 0 && a.target <= a.max && attempt(a, [], +(a.min + n * a.step).toFixed(2)));
      } else if (a.kind === 'reading') {
        assert.ok(attempt(a, [], a.target));
        for (const wrong of [NaN, a.target + 0.001, Infinity, '']) assert.ok(!attempt(a, [], wrong));
      } else assert.equal(new Set(a.options).size, 3);
    }
    bank(user, j, 3);
    bank(user, j, 2);
  }
  assert.equal(nextJob(user, jobs), -1);
  assert.equal(
    jobs.reduce((n, j) => n + best(user, j), 0),
    24,
  );
});
test('plot dimensions, scaled offsets and measured triangles agree with the field examples', () => {
  const length = ([a, b]) => {
    const [x, y] = plot[a],
      [u, v] = plot[b];
    return Math.round((Math.hypot(x - u, y - v) / 0.18) * 100) / 100;
  };
  assert.deepEqual(['AB', 'AC', 'BC', 'CD'].map(length), [25, 20, 15, 18]);
  assert.deepEqual(
    [12, 3, 16].map((n) => mmOnPlan(n, 200)),
    [60, 15, 80],
  );
  assert.equal(mmOnPlan(18, 500), 36);
  assert.ok(Math.abs(treeHeight(10, 35) - treeHeight(7, 45)) < 0.005);
  assert.equal(opposite(12, 40).toFixed(2), '10.07');
  assert.equal(surveyState(59, 1, -3).offset, -3);
});
test('level book carries CP into setup 2 and distinguishes arithmetic closure from the known mark', () => {
  assert.deepEqual(book, {
    hi: 51230,
    p: 49690,
    cp: 49340,
    second: 50300,
    end: 49200,
    change: -800,
    error: -5,
  });
  assert.equal(book.change, book.end - observations.benchmark);
  assert.equal(levelBook({ ...observations, intermediate: 1770 }).end, book.end);
  assert.equal(levelBook({ ...observations, known: 49200 }).error, 0);
  for (const [step, reveal] of [
    [2, '51.230'],
    [3, '49.690'],
    [4, '49.340'],
    [5, '50.300'],
    [6, '49.200'],
    [8, '-5 mm'],
  ]) {
    assert.ok(!surveyPanel(84, step, 0, [], en).includes(reveal));
    assert.ok(surveyPanel(84, step + 1, 0, [], en).includes(reveal));
  }
});
test('picking stations on the landscape maps to the task and leaves room between targets', () => {
  for (const a of jobs.flatMap((j) => j.actions).filter((a) => a.pins)) {
    const seen = [];
    for (const [i, [key, ...pt]] of a.pins.entries()) {
      assert.ok(a.options[i].startsWith(key));
      const [x, y] = project(pt);
      assert.ok(seen.every(([u, v]) => Math.hypot(u - x, v - y) > 90));
      seen.push([x, y]);
    }
  }
});
test('lessons, slider endpoints and completed surveys render accessible bilingual views', () => {
  for (const t of [en, si]) {
    function check(id, s, done, v) {
      const parts = model(id, s, done, v);
      assert.ok(
        parts.length > 20 &&
          parts.every((p) =>
            p.every((val, k) => (k === 6 ? /^[a-f0-9]{6}$/i.test(val) : Number.isFinite(val))),
          ),
      );
      const svg = surveyPanel(id, s, v, done, t);
      assert.match(svg, /role="img"/);
      assert.doesNotMatch(svg, /undefined|NaN|Infinity/);
    }
    const pages = surveyLessons(t);
    assert.equal(pages.length, 4);
    for (const page of pages) {
      assert.ok(page.title && page.quiz.every(Boolean));
      for (const view of page.views) {
        assert.ok(view.body && view.label && view.example);
        check(...view.pose);
      }
    }
    for (const j of jobs) {
      for (const [s, a] of j.actions.entries()) {
        for (const v of [a.min ?? 0, a.target ?? 0, a.max ?? 0]) check(j.id, s, [], v);
        if (a.kind === 'dial')
          assert.notDeepEqual(model(j.id, s, [], a.min), model(j.id, s, [], a.target));
      }
      check(j.id, j.actions.length, [], 0);
    }
  }
});

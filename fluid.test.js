import test from 'node:test';
import assert from 'node:assert/strict';
import { fluidJobs as jobs } from './src/et/fluid.js';
import { fluidLessons } from './src/et/fluid-lessons.js';
import { fluidPanel } from './src/et/fluid-display.js';
import { model } from './src/et/fluid-model.js';
import { hydraulic, liftState, pumpState } from './src/et/fluid-state.js';
import { attempt, bank, best, canPlay, nextJob } from './src/et/workshop.js';
import { project } from './src/et/projection.js';

const en = (x) => x,
  si = (_, x) => x;
test('fluid workshop follows the handbook and unlocks the lift after the pump', () => {
  assert.deepEqual(
    jobs.map((j) => [j.id, j.page, j.actions.length]),
    [
      [57, 64, 9],
      [71, 75, 7],
    ],
  );
  const user = {};
  assert.equal(canPlay(user, jobs, 1), false);
  for (const [i, j] of jobs.entries()) {
    assert.ok(canPlay(user, jobs, i));
    assert.equal(nextJob(user, jobs), i);
    for (const a of j.actions) {
      for (const value of [a.prompt, a.hint, a.reason, ...(a.options ?? [])])
        assert.match(value, / \/ .*[඀-෿]/);
      if (a.kind === 'dial') {
        const n = (a.target - a.min) / a.step;
        assert.ok(
          Number.isInteger(n) && n > 0 && a.target <= a.max && attempt(a, [], a.min + n * a.step),
        );
      } else assert.equal(new Set(a.options).size, 3);
    }
    bank(user, j, 3);
    bank(user, j, 1);
  }
  assert.equal(nextJob(user, jobs), -1);
  assert.equal(
    jobs.reduce((n, j) => n + best(user, j), 0),
    6,
  );
});
test('suction and impeller hotspots correspond to the same choices on the bench and in the task', () => {
  for (const [i, key] of [
    [1, 'B'],
    [3, 'C'],
  ]) {
    const a = jobs[0].actions[i];
    assert.equal(a.pins[0][0], key);
    const positions = [];
    for (const [n, [letter, ...point]] of a.pins.entries()) {
      assert.ok(a.options[n].startsWith(letter + ' · '));
      const [x, y] = project(point);
      assert.ok(x > 0 && x < 840 && y > 0 && y < 640);
      assert.ok(positions.every(([u, v]) => Math.hypot(x - u, y - v) > 90));
      positions.push([x, y]);
    }
  }
});
test('cover, vane inspection and reassembly stages change the model', () => {
  assert.deepEqual(
    [0, 50, 100].map((v) => pumpState(2, v).slide),
    [0, 0.5, 1],
  );
  assert.deepEqual(model(57, 2, [], 100), model(57, 3));
  assert.equal(pumpState(4, 0).removed, true);
  assert.equal(pumpState(5, 0).removed, false);
  assert.equal(pumpState(6, 45).angle, 45);
  assert.notDeepEqual(model(57, 6, [], 45), model(57, 6, [], 0));
  assert.equal(pumpState(7, 0).rub, true);
  assert.equal(pumpState(8, 0).primed, false);
  assert.equal(pumpState(9, 0).primed, true);
  assert.doesNotMatch(fluidPanel(57, 9, 0, [], en, true), /emSpin/);
});
test('ideal lift conserves volume and work for all bore settings, with a separate air fault', () => {
  for (let d = 10; d <= 30; d++)
    for (let s = 0; s <= 40; s++) {
      const r = hydraulic(d, s, 30);
      assert.ok(Math.abs(100 * s - d * d * r.rise) < 1e-9);
      assert.ok(Math.abs(r.force * s - r.output * r.rise) < 1e-9);
    }
  assert.equal(liftState(1, 20).rise, 5);
  assert.equal(liftState(3, 30).output, 120);
  assert.equal(liftState(4, 0).rise, 3);
  assert.equal(liftState(5, 36).rise, 4);
  assert.equal(liftState(6, 0).output, 270);
  assert.match(fluidPanel(71, 2, 5, [], en), />\? mm</);
});
test('all fluid lessons and interactive poses render finite geometry and accessible diagrams', () => {
  for (const t of [en, si]) {
    function check(id, s, done, v) {
      const parts = model(id, s, done, v);
      assert.ok(
        parts.length > 20 &&
          parts.every((p) =>
            p.every((val, k) => (k === 6 ? /^[a-f0-9]{6}$/i.test(val) : Number.isFinite(val))),
          ),
      );
      const panel = fluidPanel(id, s, v, done, t, true);
      assert.match(panel, /role="img"/);
      assert.doesNotMatch(panel, /undefined|NaN|Infinity/);
    }
    const lessons = fluidLessons(t);
    assert.equal(lessons.length, 3);
    for (const page of lessons) {
      assert.ok(page.title && page.quiz.every(Boolean));
      for (const view of page.views) {
        assert.ok(view.body && view.label && view.example);
        check(...view.pose);
      }
    }
    for (const job of jobs) {
      for (const [i, a] of job.actions.entries()) {
        for (const v of [a.min ?? 0, a.target ?? 0, a.max ?? 0]) check(job.id, i, [], v);
      }
      check(job.id, job.actions.length, [], 0);
    }
  }
});

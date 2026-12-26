import test from 'node:test';
import assert from 'node:assert/strict';
import { manufacturingJobs as jobs } from './src/et/manufacturing.js';
import { manufacturingLessons } from './src/et/manufacturing-lessons.js';
import { model, sockets } from './src/et/manufacturing-model.js';
import { detail } from './src/et/manufacturing-display.js';
import { attempt, bank, best, canPlay, nextJob } from './src/et/workshop.js';
import { project } from './src/et/projection.js';

const en = (a) => a,
  si = (_, b) => b;
test('manufacturing links five handbook builds and six skills in order with 33 available stars', () => {
  const student = {};
  assert.deepEqual(
    jobs.map((j) => j.id),
    [31, 32, 33, 34, 35, 66, 67, 68, 69, 70, 75],
  );
  assert.equal(jobs.flatMap((j) => j.actions).length, 45);
  for (const [i, j] of jobs.entries()) {
    assert.equal(nextJob(student, jobs), i);
    assert.equal(canPlay(student, jobs, i), true);
    assert.equal(canPlay(student, jobs, i + 1), false);
    bank(student, j, 3);
    bank(student, j, 1);
    assert.equal(best(student, j), 3);
  }
  assert.equal(nextJob(student, jobs), -1);
  assert.equal(
    jobs.reduce((n, j) => n + best(student, j), 0),
    33,
  );
});
test('every manufacturing checkpoint and lesson has English and Sinhala content', () => {
  for (const j of jobs) {
    assert.match(j.theorySi, /[඀-෿]/);
    assert.ok(j.why && j.why !== j.example.split(' / ')[0]);
    assert.notDeepEqual(model(j.id, 0, [], j.actions[0].min ?? 0), model(j.id, j.actions.length, [], 0));
    for (const a of j.actions) {
      for (const value of [a.prompt, a.reason, a.hint, j.example]) {
        const [eng, sin] = value.split(' / ');
        assert.match(eng, /[a-z]/i);
        assert.match(sin, /[඀-෿]/);
      }
      if (a.options) assert.equal(new Set(a.options).size, 3);
    }
  }
  for (const t of [en, si]) {
    const pages = manufacturingLessons(t);
    assert.equal(pages.length, 4);
    for (const page of pages)
      for (const view of page.views) {
        for (const value of [page.title, ...page.quiz, view.body, view.example])
          assert.match(value, t === en ? /[a-z]/i : /[඀-෿]/);
        assert.ok(model(...view.pose).length > 20);
      }
  }
});
test('all dial targets are reachable, including corrected scale readings and batch costs', () => {
  const targets = jobs.flatMap((j) =>
    j.actions
      .filter((a) => a.kind === 'dial')
      .map((a) => {
        let v = a.min;
        while (v < a.target && v < a.max) v = Number((v + a.step).toFixed(2));
        assert.ok(attempt(a, [], v) && v <= a.max);
        return v;
      }),
  );
  assert.deepEqual(
    targets,
    [1, 80, 500, 0.2, 280, 10, 1600, 12, 17, 12.3, 2.5, 23, 2.73, 120, 40, 250, 12, 2000, 15],
  );
});
test('each part has its own visible target and changes the 3D model only once', () => {
  for (const j of jobs)
    for (const [s, a] of j.actions.entries()) {
      if (a.kind !== 'place') continue;
      const points = sockets(j.id);
      assert.equal(points.length, a.count);
      const done = [];
      for (const [i, pos] of points.entries()) {
        const [x, y] = project(pos);
        assert.ok(x > 0 && x < 840 && y > 0 && y < 640);
        for (const other of done) {
          const [u, w] = project(points[other]);
          assert.ok(Math.hypot(x - u, y - w) > 84);
        }
        assert.ok(attempt(a, done, i));
        const before = model(j.id, s, done, 0);
        done.push(i);
        assert.notDeepEqual(model(j.id, s, done, 0), before);
        assert.ok(!attempt(a, done, i));
      }
    }
});
test('manufacturing models and scale details remain valid through every slider increment and completion', () => {
  for (const j of jobs)
    for (let s = 0; s <= j.actions.length; s++) {
      const a = j.actions[s];
      for (let v = a?.min ?? 0; v <= (a?.max ?? 0); v = Number((v + (a?.step ?? 1)).toFixed(2))) {
        const p = model(j.id, s, [], v);
        assert.ok(p.length > 20);
        for (const part of p) {
          assert.ok(part.every((x, i) => (i === 6 ? /^[0-9a-f]{6}$/.test(x) : Number.isFinite(x))));
          assert.ok(part.slice(3, 6).every((x) => x > 0));
        }
        for (const t of [en, si]) {
          const fig = detail(j.id, s, v, t, true);
          assert.doesNotMatch(fig, /undefined|NaN|Infinity/);
          if ([34, 66, 68, 69, 70, 75].includes(j.id)) assert.match(fig, /thStill/);
        }
      }
    }
});

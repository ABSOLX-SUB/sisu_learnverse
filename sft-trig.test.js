import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, trigCourse } from './src/sft/trig.js';
import {
  triangleState,
  surveyState,
  sectorState,
  thread,
  trigExhibits,
  trigModel,
  trigView,
} from './src/sft/trig-models.js';
import { campusModel } from './src/sft/models.js';
import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 07 covers lessons 21–23 with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, 3);
  assert.equal(index[6].last - index[6].first + 1, jobs.length);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, String(21 + i));
    assert.equal(j.page, index[6].first + i);
    assert.equal(j.grade, 12);
    assert.equal(j.topic, '7.' + (i + 1));
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 9, xp: 300, count: 3 });
  assert.equal(totals(scores).xp, 470);
});
test('Trigonometry map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = campusModel((r * Math.PI) / 2, trigExhibits);
    assert.deepEqual(
      pins.map((p) => p[2]),
      ['1', '2', '3'],
    );
    for (const [i, [x, y]] of pins.entries()) {
      assert.ok(x > 45 && x < 795 && y > 45 && y < 595);
      for (const [a, b] of pins.slice(i + 1)) assert.ok(Math.hypot(a - x, b - y) > 114);
    }
  }
});
test('Both languages have 15 distinct practice questions and feedback for every step', () => {
  for (const t of [en, si]) {
    const prompts = new Set();
    function check(value) {
      assert.ok(value?.trim());
      // “Undefined” is legitimate in the explanation of tan 90°.
      assert.doesNotMatch(value, /^undefined$|NaN|~/);
      if (t === si) assert.match(value, /[\u0D80-\u0DFF]/);
    }
    for (const job of jobs) {
      const c = trigCourse(t)[job.id];
      assert.equal(c.steps.length, 5);
      assert.equal(c.demo.length, 3);
      check(c.intro);
      check(c.name);
      for (const s of [job.check.prompt, job.check.reason]) check(t(...s.split('~')));
      for (const option of job.check.options) {
        if (option.includes('~')) check(t(...option.split('~')));
        else assert.match(option, /^−?\d/);
      }
      for (const [n, q] of c.steps.entries()) {
        check(q.prompt);
        check(q.label);
        check(q.why);
        if (q.choices) assert.ok(q.choices[q.answer]);
        else {
          const { min, max, step, start } = q.dial;
          assert.ok(q.answer >= min && q.answer <= max && q.answer !== start);
          const k = (q.answer - min) / step;
          assert.ok(Math.abs(Math.round(k) - k) < 1e-6);
        }
        const view = trigView(job.id, n, q.answer, t, c);
        check(view.title);
        assert.doesNotMatch(view.content, /undefined|NaN|~/);
      }
      const qs = questions(allJobs.indexOf(job), t);
      assert.equal(qs.length, 5);
      for (const q of qs) {
        assert.ok(q.type.endsWith(job.code));
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        check(q.prompt);
        check(q.reason);
        prompts.add(q.prompt);
      }
    }
    assert.equal(prompts.size, 15);
  }
});
test('Every model draws at dial bounds, on replay and at every rotation', () => {
  const course = trigCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = trigModel(id, n, v, (r * Math.PI) / 4, p);
            assert.ok(parts.length > 10);
            for (const [x, y] of pins) assert.ok(x > 0 && x < 840 && y > 0 && y < 640);
            for (const part of parts) {
              assert.ok(
                part.every((x, k) => (k === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
              );
              assert.ok(part.slice(3, 6).every((x) => x > 0));
            }
          }
    }
});
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' ≠ ' + b);
const course = trigCourse(en);
test('The unit arm preserves the ratio identity and handles both endpoints', () => {
  const steps = course.angleBoard.steps;
  for (let angle = 0; angle <= 90; angle++) {
    const { opposite, adjacent, tangent } = triangleState(1, angle);
    near(opposite ** 2 + adjacent ** 2, 1);
    if (angle < 90) near(tangent, opposite / adjacent);
    const view = trigView('angleBoard', 4, angle, en, course.angleBoard);
    assert.doesNotMatch(view.content, /NaN|Infinity|null/);
  }
  near(triangleState(1, steps[1].answer).opposite, 0.5);
  near(triangleState(2, steps[2].answer).tangent, 1);
  near(triangleState(3, 0).adjacent, 0.5);
  assert.equal(triangleState(4, steps[4].answer).tangent, null);
  assert.match(trigView('angleBoard', 4, 90, en, course.angleBoard).content, /Undefined/);
});
test('Two observation points align with the same treetop at different angles', () => {
  const steps = course.treeSurvey.steps;
  const a = surveyState(1, steps[1].answer),
    b = surveyState(4, steps[4].answer);
  assert.equal(a.distance, steps[0].answer);
  near(a.rise, steps[2].answer);
  near(a.height, steps[3].answer);
  near(a.height, b.height);
  assert.ok(b.distance > a.distance && b.degrees < a.degrees);
  for (const n of [1, 4]) {
    for (let v = 0; v <= steps[n].dial.max; v++)
      assert.equal(surveyState(n, v).aligned, v === steps[n].answer);
  }
});
test('The quarter circle uses the guide approximation for arc, area and perimeter', () => {
  const steps = course.sectorWheel.steps;
  const quarter = sectorState(0, steps[0].answer);
  assert.deepEqual(
    [quarter.arc, quarter.area, quarter.perimeter],
    steps.slice(2).map((q) => q.answer),
  );
  assert.deepEqual(
    [quarter.degrees, quarter.radius, quarter.arc, quarter.area, quarter.perimeter],
    [90, 7, 11, 38.5, 25],
  );
  near(sectorState(0, 180).area, 2 * quarter.area);
});
test('Straightening the thread preserves its length throughout the replay', () => {
  const { start: origin, end: tip } = thread(1);
  const length = Math.hypot(tip[0] - origin[0], tip[1] - origin[1]);
  const radius = (length * 2) / Math.PI;
  for (let frame = 0; frame <= 20; frame++) {
    const { angle, start, end } = thread(frame / 20);
    const dx = end[0] - start[0],
      dy = end[1] - start[1];
    near(angle * radius + Math.hypot(dx, dy), length);
    near(dx * Math.sin(angle) + dy * Math.cos(angle), 0);
  }
});

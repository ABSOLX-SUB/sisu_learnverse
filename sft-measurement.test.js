import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, measurementCourse } from './src/sft/measurement.js';
import { jobs as area } from './src/sft/area.js';
import { award, unlocked, totals, allJobs } from './src/sft/progress.js';
import { questions } from './src/sft/quiz.js';
import { campusModel } from './src/sft/models.js';
import {
  measurementModel,
  measurementView,
  immersion,
  paper,
  calipers,
  pendulum,
} from './src/sft/measurement-models.js';
const en = (e) => e,
  si = (_, s) => s;
test('Measurement unlocks in sequence without consuming area progress or paying twice', () => {
  const scores = { tiles: 3, sheet: 2 };
  assert.equal(unlocked(jobs[0], scores), true);
  assert.equal(award(jobs[1], scores, 0), null);
  for (const [i, j] of jobs.entries()) {
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.deepEqual(award(j, scores, 2), { count: i + 1, best: 3, gain: 0, stars: 1 });
  }
  assert.deepEqual(totals(scores, area), { xp: 170, count: 2, stars: 5 });
  assert.deepEqual(totals(scores, jobs), { xp: 300, count: 3, stars: 9 });
  assert.equal(totals(scores).xp, 470);
});
test('Guide readings and close-ups agree with lessons 04–06', () => {
  const c = measurementCourse(en);
  assert.deepEqual(
    jobs.map((j) => [j.code, j.page, j.topic]),
    [
      ['04', 7, '2.1'],
      ['05', 8, '2.1'],
      ['06', 9, '2.1'],
    ],
  );
  assert.deepEqual(
    c.paper.steps.slice(1, 4).map((q) => q.answer),
    [10, 10, 0.1],
  );
  assert.equal(c.calipers.steps[1].answer, 6);
  assert.equal(c.calipers.steps[2].answer, 12.4);
  assert.equal(c.calipers.steps[4].answer, 3.75);
  assert.equal(c.pendulum.steps[2].answer, 1.5);
  assert.equal(c.pendulum.steps[4].answer, 15);
  assert.deepEqual([0, 1].map(immersion), [0, 1]);
  for (const p of [0, 0.4, 0.5, 1]) {
    const water = measurementModel('pendulum', 4, 15, 0, p).parts.filter((r) => r[6] === '19afd5');
    const strip = measurementView('pendulum', 4, 15, en, c.pendulum, p).content;
    assert.equal(water.length, 2);
    for (const row of water) assert.ok(strip.includes(Math.round(row[4] / 0.04) + ' mL'));
  }
});
test('All three measurement stations have bilingual explanations, reachable values and linked quiz sets', () => {
  for (const t of [en, si]) {
    const lessons = measurementCourse(t);
    for (const job of jobs) {
      const course = lessons[job.id];
      assert.equal(course.demo.length, 3);
      assert.equal(course.steps.length, 5);
      assert.match(job.check.reason, /[\u0D80-\u0DFF]/);
      for (const [n, q] of course.steps.entries()) {
        assert.ok(q.prompt && q.label && q.why);
        if (t === si)
          for (const text of [q.prompt, q.label, q.why]) assert.match(text, /[\u0D80-\u0DFF]/);
        if (q.dial) {
          const { min, max, step } = q.dial;
          const k = (q.answer - min) / step;
          assert.ok(q.answer >= min && q.answer <= max && Math.abs(Math.round(k) - k) < 1e-8);
        } else assert.ok(q.choices[q.answer]);
        for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.answer]) {
          const view = measurementView(job.id, n, v, t, course);
          assert.doesNotMatch(view.content, /NaN|undefined/);
          for (let i = 0; i < 8; i++)
            for (const p of [0, 0.5, 1]) {
              const { parts } = measurementModel(job.id, n, v, (i * Math.PI) / 4, p);
              assert.ok(parts.length > 10);
              for (const row of parts) {
                assert.ok(row.slice(3, 6).every((n) => n > 0));
                assert.ok(
                  row.every((val, k) =>
                    k === 6 ? /^[a-f0-9]{6}$/i.test(val) : Number.isFinite(val),
                  ),
                );
              }
            }
        }
      }
      const quiz = questions(allJobs.indexOf(job), t);
      assert.equal(quiz.length, 5);
      for (const q of quiz) {
        assert.ok(q.type.endsWith(job.code) && q.options.includes(q.answer));
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.reason && q.prompt);
        if (t === si)
          for (const text of [q.reason, q.prompt]) assert.match(text, /[\u0D80-\u0DFF]/);
      }
    }
  }
});
test('Measurement map pins remain separate on all four sides', () => {
  for (let i = 0; i < 4; i++) {
    const { pins } = campusModel((i * Math.PI) / 2, [paper, calipers, pendulum]);
    assert.deepEqual(
      pins.map((p) => p[2]),
      ['1', '2', '3'],
    );
    for (const [j, [x, y]] of pins.entries())
      for (const [a, b] of pins.slice(j + 1)) assert.ok(Math.hypot(x - a, y - b) > 112);
  }
});

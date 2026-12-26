import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, livingCourse, readings, nursery } from './src/sft/living.js';
import { livingCampus, livingModel, livingView } from './src/sft/living-models.js';
import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 04 covers all seven guide pages with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, index[3].last - index[3].first + 1);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, String(8 + i).padStart(2, '0'));
    assert.equal(j.page, 11 + i);
    assert.equal(j.grade, 12);
    assert.equal(j.topic, '4.' + (i + 1));
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 21, xp: 700, count: 7 });
  assert.equal(totals(scores).xp, 870);
});
test('Living Systems map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = livingCampus((r * Math.PI) / 2);
    assert.deepEqual(
      pins.map((p) => p[2]),
      ['1', '2', '3', '4', '5', '6', '7'],
    );
    for (const [i, [x, y]] of pins.entries()) {
      assert.ok(x > 45 && x < 795 && y > 45 && y < 595);
      for (const [a, b] of pins.slice(i + 1)) assert.ok(Math.hypot(a - x, b - y) > 114);
    }
  }
});
test('Both languages have 35 distinct practice questions and feedback for every step', () => {
  for (const t of [en, si]) {
    const prompts = new Set();
    function check(value) {
      assert.ok(value?.trim());
      assert.doesNotMatch(value, /undefined|NaN|~/);
      if (t === si) assert.match(value, /[\u0D80-\u0DFF]/);
    }
    for (const job of jobs) {
      const c = livingCourse(t)[job.id];
      assert.equal(c.steps.length, 5);
      assert.equal(c.demo.length, 3);
      check(c.intro);
      check(c.name);
      for (const s of [job.check.prompt, ...job.check.options, job.check.reason])
        check(t(...s.split('~')));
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
        const view = livingView(job.id, n, q.answer, t, c);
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
    assert.equal(prompts.size, 35);
  }
});
test('Every model draws at dial bounds, on replay and at every rotation', () => {
  const course = livingCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = livingModel(id, n, v, (r * Math.PI) / 4, p);
            assert.ok(parts.length > 10);
            if (q.marked) assert.equal(pins.length, q.choices.length);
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
test('The models show the same counts, observations and changes as the guided tasks', () => {
  const course = livingCourse(en);
  const count = (id, n, v, color) =>
    livingModel(id, n, v).parts.filter((row) => row[6] === color).length;
  assert.equal(count('cells', 2, 6, '187b42'), course.cells.steps[2].answer);
  assert.equal(count('plantlets', 2, 68, '229462'), nursery.survived);
  assert.equal(count('plantlets', 2, 68, 'ffb62e'), nursery.total - nursery.survived);
  assert.deepEqual(
    course.plantlets.steps.slice(1).map((q) => q.answer),
    [80, 68, 12, 85],
  );
  assert.deepEqual(
    course.products.steps.slice(0, 3).map((q) => q.answer),
    readings,
  );
  assert.deepEqual(
    livingModel('sources', 4, 1).pins.map((row) => row[2]),
    ['1 · A', '2 · C', '3 · D', '4 · B'],
  );
  for (const [id, n] of [
    ['stems', 3],
    ['runoff', 2],
    ['animals', 4],
  ]) {
    const frame = (p) => livingModel(id, n, course[id].steps[n].answer, 0, p).parts;
    assert.notDeepEqual(frame(0), frame(1));
  }
});

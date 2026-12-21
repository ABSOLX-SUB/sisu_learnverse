import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, rotationCourse } from './src/sft/rotation.js';
import {
  wheelState,
  barState,
  flyState,
  rotationExhibits,
  rotationModel,
  rotationView,
} from './src/sft/rotation-models.js';
import { campusModel } from './src/sft/models.js';
import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 08 covers lessons 24–25 with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, 3);
  assert.equal(index[7].last - index[7].first + 1, 2);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, ['24', '25A', '25B'][i]);
    assert.equal(j.page, index[7].first + Number(i > 0));
    assert.equal(j.grade, 12);
    assert.equal(j.topic, i ? '8.2' : '8.1');
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 9, xp: 300, count: 3 });
  assert.equal(totals(scores).xp, 470);
});
test('Rotation map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = campusModel((r * Math.PI) / 2, rotationExhibits);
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
      assert.doesNotMatch(value, /^undefined$|NaN|~/);
      if (t === si) assert.match(value, /[\u0D80-\u0DFF]/);
    }
    for (const job of jobs) {
      const c = rotationCourse(t)[job.id];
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
        const view = rotationView(job.id, n, q.answer, t, c);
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
  const course = rotationCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = rotationModel(id, n, v, (r * Math.PI) / 4, p);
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
test('The two marks cover different distances in a shared period', () => {
  const s = wheelState(1, 5);
  near(s.turns, 10);
  near(s.angle, 20 * Math.PI);
  near(s.outer, 2 * s.inner);
  near(wheelState(3, 0.5).turns, 1);
  near(wheelState(1, 5, 0.5).turns, 5);
});
test('Doubling the radius under equal torque quarters the angle swept from rest', () => {
  const a = barState(0, 0.1),
    b = barState(2, 0.2);
  near(a.inertia, 0.002);
  near(b.inertia, 0.008);
  near(a.alpha, 4);
  near(b.alpha, 1);
  near(b.angle, a.angle / 4);
  near(barState(2, 0.2, 0.5).angle, b.angle / 4);
});
test('The flywheel stores the work done by the net torque throughout a run', () => {
  for (const torque of [0, 0.25, 1, 2])
    for (const p of [0, 0.2, 0.5, 1]) {
      const s = flyState(2, torque, p);
      near(s.energy, torque * s.angle);
      near(s.speed, 2 * torque * s.time);
    }
  const s = flyState(0, 4);
  near(s.speed, 8);
  near(s.energy, 16);
  near(flyState(4, 2).energy, 4);
});
test('All three replays change geometry and readouts', () => {
  const c = rotationCourse(en);
  for (const { id } of jobs) {
    const v = c[id].steps[0].answer;
    assert.notDeepEqual(
      rotationModel(id, 0, v, 0, 0).parts,
      rotationModel(id, 0, v, 0, 0.33).parts,
    );
    assert.notEqual(
      rotationView(id, 0, v, en, c[id], 0).content,
      rotationView(id, 0, v, en, c[id], 1).content,
    );
  }
});

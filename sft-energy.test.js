import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, energyCourse } from './src/sft/energy.js';
import {
  liftState,
  hoistState,
  dropState,
  energyExhibits,
  energyModel,
  energyView,
} from './src/sft/energy-models.js';
import { campusModel } from './src/sft/models.js';
import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 06 covers lesson 20 with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, 3);
  assert.equal(index[5].first, index[5].last);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, '20' + 'ABC'[i]);
    assert.equal(j.page, index[5].first);
    assert.equal(j.grade, 12);
    assert.equal(j.topic, '6.1');
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 9, xp: 300, count: 3 });
  assert.equal(totals(scores).xp, 470);
});
test('Energy map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = campusModel((r * Math.PI) / 2, energyExhibits);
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
      assert.doesNotMatch(value, /undefined|NaN|~/);
      if (t === si) assert.match(value, /[\u0D80-\u0DFF]/);
    }
    for (const job of jobs) {
      const c = energyCourse(t)[job.id];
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
        const view = energyView(job.id, n, q.answer, t, c);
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
  const course = energyCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = energyModel(id, n, v, (r * Math.PI) / 4, p);
            assert.ok(parts.length > 10);
            if (id === 'twinHoists')
              assert.deepEqual(
                pins.map((pin) => pin[2]),
                ['A', 'B'],
              );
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
test('Only the vertical part of the journey changes gravitational energy', () => {
  const steps = energyCourse(en).bookLift.steps;
  const raised = liftState(1, steps[1].answer),
    carried = liftState(3, 0, 1);
  assert.equal(raised.energy, steps[2].answer);
  assert.equal(raised.height, 0.8);
  assert.ok(carried.x > raised.x);
  assert.equal(carried.angle, 90);
  assert.equal(carried.energy - raised.energy, steps[4].answer);
});
test('Both motors share a clock, finish at the same height and deliver different power', () => {
  const steps = energyCourse(en).twinHoists.steps;
  const [a, b] = hoistState(0, steps[0].answer, 0.5);
  assert.deepEqual([a.time, b.time, a.height, b.height], [2, 2, 0.8, 0.4]);
  assert.equal(a.power, steps[1].answer);
  assert.equal(b.power, steps[3].answer);
  assert.equal(b.duration, steps[2].answer);
  assert.equal(((a.power * a.time) / 20) * 100, steps[4].answer);
  for (const n of [0, 2])
    for (let value = 1; value <= 6; value++) {
      const end = hoistState(n, value);
      for (const motor of end) {
        assert.equal(motor.height, 0.8);
        assert.equal(motor.duration, motor.time);
        assert.equal(motor.power * motor.time, 4);
      }
    }
});
test('Free fall accelerates from rest and conserves energy at every frame', () => {
  const steps = energyCourse(en).bookDrop.steps;
  assert.equal(dropState(0, steps[0].answer).potential, 4);
  const mid = dropState(1, steps[1].answer);
  assert.equal(mid.potential, steps[2].answer);
  assert.ok(Math.abs(mid.potential - mid.kinetic) < 1e-10);
  const end = dropState(4, 0);
  assert.deepEqual([end.time, end.height, end.speed, end.kinetic], [0.4, 0, steps[4].answer, 4]);
  for (let i = 0; i <= 20; i++) {
    const state = dropState(3, 0, i / 20);
    assert.ok(Math.abs(state.potential + state.kinetic - 4) < 1e-10);
    assert.ok(Math.abs(state.distance - 5 * state.time ** 2) < 1e-10);
  }
  assert.equal(dropState(3, 0, 0.5).distance, 0.2);
});

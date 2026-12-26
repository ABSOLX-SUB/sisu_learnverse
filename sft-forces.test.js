import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, forcesCourse } from './src/sft/forces.js';
import {
  flight,
  frictionState,
  combine,
  doorState,
  beamState,
  forcesCampus,
  forcesModel,
  forcesView,
} from './src/sft/forces-models.js';
import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 05 covers all five guide pages with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, index[4].last - index[4].first + 1);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, String(15 + i).padStart(2, '0'));
    assert.equal(j.page, 18 + i);
    assert.equal(j.grade, 12);
    assert.equal(j.topic, ['5.1', '5.1', '5.2', '5.3', '5.4'][i]);
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 15, xp: 500, count: 5 });
  assert.equal(totals(scores).xp, 670);
});
test('Forces map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = forcesCampus((r * Math.PI) / 2);
    assert.deepEqual(
      pins.map((p) => p[2]),
      ['1', '2', '3', '4', '5'],
    );
    for (const [i, [x, y]] of pins.entries()) {
      assert.ok(x > 45 && x < 795 && y > 45 && y < 595);
      for (const [a, b] of pins.slice(i + 1)) assert.ok(Math.hypot(a - x, b - y) > 114);
    }
  }
});
test('Both languages have 25 distinct practice questions and feedback for every step', () => {
  for (const t of [en, si]) {
    const prompts = new Set();
    function check(value) {
      assert.ok(value?.trim());
      assert.doesNotMatch(value, /undefined|NaN|~/);
      if (t === si) assert.match(value, /[\u0D80-\u0DFF]/);
    }
    for (const job of jobs) {
      const c = forcesCourse(t)[job.id];
      assert.equal(c.steps.length, 5);
      assert.equal(c.demo.length, 3);
      check(c.intro);
      check(c.name);
      for (const s of [job.check.prompt, job.check.reason]) check(t(...s.split('~')));
      for (const option of job.check.options) {
        if (option.includes('~')) check(t(...option.split('~')));
        else assert.match(option, /^\d/);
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
        const view = forcesView(job.id, n, q.answer, t, c);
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
    assert.equal(prompts.size, 25);
  }
});
test('Every model draws at dial bounds, on replay and at every rotation', () => {
  const course = forcesCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = forcesModel(id, n, v, (r * Math.PI) / 4, p);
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
test('The timing gates and the velocity graph agree for a 0.5 kg trolley', () => {
  const steps = forcesCourse(en).trolley.steps;
  const force = steps[3].answer;
  const mid = flight(force, 1),
    end = flight(force, 2);
  assert.equal(mid.velocity, steps[1].answer);
  assert.equal(end.acceleration, steps[2].answer);
  assert.deepEqual([mid.distance, end.distance, end.velocity, end.momentum], [1, 4, 4, 2]);
  assert.deepEqual(
    forcesModel('trolley', 1, mid.velocity).parts,
    forcesModel('trolley', 0, 0, 0, 0.5).parts,
  );
});
test('Friction balances the pull up to the limit, then falls to kinetic friction', () => {
  for (const pull of [0, 2, 4]) {
    const state = frictionState(1, pull, 1);
    assert.equal(state.drag, pull);
    assert.equal(state.travel, 0);
    assert.equal(state.sliding, false);
  }
  assert.equal(frictionState(1, 5, 1).drag, 3);
  assert.ok(frictionState(1, 5, 1).travel > 0);
  const steady = frictionState(2, 0, 1);
  assert.equal(steady.pull, steady.drag);
  assert.ok(steady.travel > 0);
  assert.equal(frictionState(4, 8, 1).peak, 8);
  assert.equal(frictionState(4, 9, 1).drag, 6);
});
test('Parallel, perpendicular and opposing pulls give the expected resultant', () => {
  assert.deepEqual(
    [0, 90, 180].map((angle) => combine(4, 3, angle).size),
    [7, 5, 1],
  );
  assert.equal(combine(4, 3, 90).direction.toFixed(1), '36.9');
});
test('Only the perpendicular lever arm contributes to turning the door', () => {
  const steps = forcesCourse(en).hinge.steps;
  const near = doorState(0, steps[0].answer, 1),
    far = doorState(2, steps[2].answer, 1);
  assert.equal(near.moment, steps[1].answer);
  assert.equal(far.moment, steps[3].answer);
  assert.equal(far.turn, 4 * near.turn);
  assert.equal(doorState(4, steps[4].answer, 1).turn, 0);
});
test('The ruler balances at 8 cm and the two supports balance both force and moment', () => {
  const steps = forcesCourse(en).balance.steps;
  assert.equal(steps[2].answer, 8);
  assert.deepEqual(
    [7, 8, 9].map((d) => Math.sign(beamState(2, d).tilt)),
    [1, 0, -1],
  );
  assert.equal(steps[3].answer * 4, 80);
  assert.equal(steps[3].answer + steps[4].answer, 80);
  const frame = (p) => forcesModel('balance', 2, 8, 0, p).parts;
  assert.notDeepEqual(frame(0), frame(1));
});

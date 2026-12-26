import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, thermochemistryCourse } from './src/sft/thermochemistry.js';
import {
  bottleState,
  particleState,
  reactionState,
  thermochemistryExhibits,
  thermochemistryModel,
  thermochemistryView,
} from './src/sft/thermochemistry-models.js';
import { campusModel } from './src/sft/models.js';
import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 11 covers lessons 34–35 with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, 3);
  assert.equal(index[10].last - index[10].first + 1, 2);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, ['34A', '34B', '35'][i]);
    assert.equal(j.page, index[10].first + Number(i === 2));
    assert.equal(j.grade, 12);
    assert.equal(j.topic, i === 2 ? '11.2' : '11.1');
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 9, xp: 300, count: 3 });
  assert.equal(totals(scores).xp, 470);
});
test('Thermochemistry map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = campusModel((r * Math.PI) / 2, thermochemistryExhibits);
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
      const c = thermochemistryCourse(t)[job.id];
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
        const view = thermochemistryView(job.id, n, q.answer, t, c);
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
  const course = thermochemistryCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = thermochemistryModel(id, n, v, (r * Math.PI) / 4, p);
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
test('Only the form of the water changes inside the sealed bottle', () => {
  for (let interval = 0; interval <= 8; interval++) {
    const { water, ice, open } = bottleState(1, interval);
    assert.equal(open, false);
    near(ice, 40 - 5 * interval);
    near(water + ice, 200);
  }
  assert.equal(bottleState(0, 0, 0).dew, 0);
  assert.equal(bottleState(0, 0, 1).dew, 1);
  assert.equal(bottleState(3, 0).open, true);
  assert.equal(bottleState(4, 0).ice, 40);
});
test('Particle transitions conserve 18 water molecules and skip liquid in sublimation', () => {
  for (let n = 0; n < 5; n++) {
    for (let i = 0; i <= 100; i++) {
      const { counts, molecules } = particleState(n, 6, i / 100);
      assert.equal(counts.s + counts.l + counts.g, 18);
      assert.equal(molecules.length, 18);
      if (n === 4) assert.equal(counts.l, 0);
      for (const {
        xyz: [x, y, z],
      } of molecules)
        assert.ok(Math.hypot(x, z) < 2.18 && y > 0.43 && y < 3.81);
    }
  }
  for (let i = 0; i <= 18; i++)
    assert.deepEqual(particleState(1, i).counts, { s: 0, l: 18 - i, g: i });
  assert.equal(particleState(0, 0).counts.l, 18);
  assert.equal(particleState(2, 0).counts.l, 18);
  assert.equal(particleState(3, 0).counts.s, 18);
  assert.equal(particleState(4, 0).counts.g, 18);
});
test('The calorimeter reproduces lesson 35 and shows why heat loss biases the estimate', () => {
  const s = reactionState(3, 0);
  near(s.rise, 6.5);
  near(s.temp, 31.5);
  near(s.heat, 2730);
  near(s.enthalpy, -54.6);
  near(reactionState(2, 50).moles, 0.05);
  near(reactionState(2, 50, 0.5).moles, 0.025);
  const loss = reactionState(4, 20);
  near(loss.rise, 5.2);
  near(loss.temp, 30.2);
  near(loss.enthalpy, -43.68);
  for (let v = 0; v <= 50; v += 5) near(reactionState(4, v).heat, s.heat * (1 - v / 100));
});
test('A scrubbed demo has a deterministic start, intermediate pose and end', () => {
  for (const { id } of jobs) {
    for (const [n, v] of thermochemistryCourse(en)[id].demo) {
      const at = (p) => thermochemistryModel(id, n, v, 0, p).parts;
      assert.notDeepEqual(at(0), at(0.35));
      assert.notDeepEqual(at(0.35), at(1));
      assert.deepEqual(at(0.35), at(0.35));
    }
  }
});

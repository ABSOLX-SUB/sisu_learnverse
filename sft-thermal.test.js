import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, thermalCourse } from './src/sft/thermal.js';
import {
  bridgeState,
  mixState,
  meltState,
  coolingState,
  thermalExhibits,
  thermalModel,
  thermalView,
} from './src/sft/thermal-models.js';
import { campusModel } from './src/sft/models.js';
import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 10 covers lessons 31–33 with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, 3);
  assert.equal(index[9].last - index[9].first + 1, 3);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, String(31 + i));
    assert.equal(j.page, index[9].first + i);
    assert.equal(j.grade, 12);
    assert.equal(j.topic, '10.' + (i + 1));
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 9, xp: 300, count: 3 });
  assert.equal(totals(scores).xp, 470);
});
test('Thermal map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = campusModel((r * Math.PI) / 2, thermalExhibits);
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
      const c = thermalCourse(t)[job.id];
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
        const view = thermalView(job.id, n, q.answer, t, c);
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
  const course = thermalCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = thermalModel(id, n, v, (r * Math.PI) / 4, p);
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
test('Expansion in millimetres consumes the gap and stops at the abutment', () => {
  near(bridgeState(1, 30, 0).extension, 0);
  near(bridgeState(1, 30, 0.5).extension, 3.6);
  const open = bridgeState(3, 8);
  near(open.extension, 7.2);
  near(open.remaining, 0.8);
  assert.equal(open.blocked, false);
  const closed = bridgeState(4, 0);
  assert.equal(closed.blocked, true);
  near(closed.remaining, 0);
});
test('Warm water loses as much heat as the cooler water gains during mixing', () => {
  near(mixState(100, 0).temperature, 20);
  near(mixState(100).temperature, 30);
  near(mixState(150).temperature, 32);
  for (const p of [0.1, 0.5, 1]) {
    const { poured, temperature } = mixState(150, p);
    near(100 * (temperature - 20), poured * (40 - temperature));
  }
});
test('Melting conserves mass and uses all the available heat before warming water', () => {
  near(meltState(33.4, 0.5).ice, 50);
  near(meltState(33.4).ice, 0);
  near(meltState(37.6).temperature, 10);
  for (const kJ of [0, 16.7, 33.4, 37.6]) {
    const s = meltState(kJ);
    near(s.ice + s.water, 100);
    if (kJ <= 33.4) near(s.temperature, 0);
    near(s.water * 0.334 + 0.1 * 4.2 * s.temperature, s.energy);
  }
});
test('Cooling curves start together and the wrapped cup cools more slowly', () => {
  assert.deepEqual(coolingState(6, 0), { time: 0, bare: 80, wrapped: 80 });
  const { bare, wrapped } = coolingState(6);
  near(bare, 63.74);
  near(wrapped, 71.4425);
  for (let i = 1; i <= 5; i++) {
    const s = coolingState(10, i / 5);
    assert.ok(s.wrapped > s.bare && s.bare > 20 && s.wrapped < 80);
  }
});
test('Replay moves the apparatus in all three labs', () => {
  for (const { id } of jobs) {
    const [n, v] = thermalCourse(en)[id].demo[0];
    assert.notDeepEqual(thermalModel(id, n, v, 0, 0).parts, thermalModel(id, n, v, 0, 0.31).parts);
  }
});

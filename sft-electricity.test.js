import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, electricityCourse } from './src/sft/electricity.js';
import {
  ohmState,
  branchState,
  billState,
  driveState,
  transformerState,
  electricityCampus,
  electricityModel,
  electricityView,
} from './src/sft/electricity-models.js';

import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 09 covers lessons 26–30 with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, 5);
  assert.equal(index[8].last - index[8].first + 1, 5);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, String(26 + i));
    assert.equal(j.page, index[8].first + i);
    assert.equal(j.grade, 12);
    assert.equal(j.topic, i < 3 ? '9.1' : '9.2');
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 15, xp: 500, count: 5 });
  assert.equal(totals(scores).xp, 670);
});
test('Electricity map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = electricityCampus((r * Math.PI) / 2);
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
      assert.doesNotMatch(value, /^undefined$|NaN|~/);
      if (t === si) assert.match(value, /[\u0D80-\u0DFF]/);
    }
    for (const job of jobs) {
      const c = electricityCourse(t)[job.id];
      assert.equal(c.steps.length, 5);
      assert.equal(c.demo.length, 3);
      check(c.intro);
      check(c.name);
      for (const s of [job.check.prompt, job.check.reason]) check(t(...s.split('~')));
      for (const option of job.check.options) {
        if (option.includes('~')) check(t(...option.split('~')));
        else assert.match(option, /^(?:R|2R|4R|\d)/);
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
        const view = electricityView(job.id, n, q.answer, t, c);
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
  const course = electricityCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = electricityModel(id, n, v, (r * Math.PI) / 4, p);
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
test('Guide p. 29 plots voltage against current in mA', () => {
  for (const v of [0, 1, 2, 3]) assert.deepEqual(ohmState(1, v), { volts: v, mA: v * 10 });
  near(2 / ((ohmState(4, 0).mA - ohmState(0, 0).mA) / 1000), 100);
});
test('Parallel branches conserve current and account for the voltage drop inside the cell', () => {
  for (let r = 0; r <= 4; r += 0.5) {
    const s = branchState(1, r);
    near(s.load, 2);
    near(s.upper + s.lower, s.amps);
    near(s.lower, 2 * s.upper);
    near(s.volts + s.r * s.amps, 6);
  }
  near(branchState(1, 1).volts, 4);
  near(branchState(4, 2).volts, 3);
});
test('Appliance energy is in kWh with minutes converted to hours', () => {
  near(billState(1, 5).lamp, 0.3);
  near(billState(2, 12).heater, 0.2);
  const match = billState(4, 18);
  near(match.heater, match.lamp);
  near(billState(4, 18, 0.5).heater, 0.15);
});
test('Induced signal reverses on withdrawal and vanishes at rest. Reversing current reverses motor drive', () => {
  for (const dir of [-1, 1]) {
    near(driveState(0, dir, 0).needle, 0);
    near(driveState(0, dir, 0.5).needle, dir);
    near(driveState(0, dir, 1).needle, 0);
    near(driveState(1, dir, 0.5).needle, 0);
    near(driveState(3, 3 * dir).force, dir * 0.06);
    near(driveState(4, 3 * dir).angle, dir * Math.PI);
  }
  near(driveState(2, -1, 0).fraction, driveState(0, 1, 1).fraction);
});
test('Turns ratio works for both step-down and step-up settings', () => {
  for (const [turns, volts] of [
    [150, 3],
    [300, 6],
    [600, 12],
    [900, 18],
  ])
    near(transformerState(0, turns).volts, volts);
});
test('All five benches have animated demos', () => {
  const course = electricityCourse(en);
  for (const { id } of jobs) {
    const [n, v] = course[id].demo[0];
    assert.notDeepEqual(
      electricityModel(id, n, v, 0, 0).parts,
      electricityModel(id, n, v, 0, 0.33).parts,
    );
  }
});

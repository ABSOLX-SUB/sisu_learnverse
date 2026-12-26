import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, polymersCourse } from './src/sft/polymers.js';
import {
  chainState,
  floatState,
  flexState,
  polymersExhibits,
  polymersModel,
  polymersView,
} from './src/sft/polymers-models.js';
import { campusModel } from './src/sft/models.js';
import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 14 covers lessons 43–44 with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, 3);
  assert.equal(index[13].last - index[13].first + 1, 2);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, ['43A', '43B', '44'][i]);
    assert.equal(j.page, index[13].first + Number(i === 2));
    assert.equal(j.grade, 13);
    assert.equal(j.topic, i === 2 ? '14.2' : '14.1');
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 9, xp: 300, count: 3 });
  assert.equal(totals(scores).xp, 470);
});
test('Polymers map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = campusModel((r * Math.PI) / 2, polymersExhibits);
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
      const c = polymersCourse(t)[job.id];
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
        const view = polymersView(job.id, n, q.answer, t, c);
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
  const course = polymersCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = polymersModel(id, n, v, (r * Math.PI) / 4, p);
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
test('Every demonstration changes the 3D geometry during playback', () => {
  const course = polymersCourse(en);
  for (const { id } of jobs)
    for (const [n, v] of course[id].demo) {
      const model = (p) => polymersModel(id, n, v, 0, p).parts;
      const mid = model(0.35);
      assert.notDeepEqual(model(0), mid);
      assert.notDeepEqual(mid, model(1));
    }
});
test('Each ethene contributes two CH₂ groups when single bonds join the units', () => {
  for (let n = 1; n <= 3; n++) {
    const before = chainState(1, n, 0),
      after = chainState(1, n);
    assert.ok(before.split > 0);
    assert.equal(before.join, 0);
    assert.equal(after.split, 0);
    assert.equal(after.join, 1);
    assert.equal(after.nodes.length, n * 2);
    assert.equal(new Set(after.nodes.map((q) => q.color)).size, n);
    assert.ok(after.nodes.every((q) => q.label === 'CH₂'));
  }
});
test('Air pocket changes the assembly density and makes PET neutral only at 4 cm³', () => {
  for (let air = 0; air <= 10; air++) {
    const { pp, pet } = floatState(2, air);
    assert.equal(pp.density, 0.9);
    assert.equal(pet.density, 14 / (10 + air));
    assert.equal(Math.sign(pet.base - floatState(2, air, 0).pet.base), Math.sign(air - 4));
    if (air > 4) assert.ok(Math.abs(pet.base + pet.height * pet.density - 3.16) < 1e-9);
  }
});
test('Same loads give a 3:1 drop ratio, unloading returns both tips to zero', () => {
  for (let n = 0; n <= 4; n++) {
    const { a, b } = flexState(1, n);
    assert.equal(a, 2 * n);
    assert.equal(b, a * 3);
  }
  assert.equal(flexState(3, 0, 0).b, 24);
  assert.equal(flexState(3, 0, 1).b, 0);
});
test('Projected beads and badges fit the canvas during rotation and replay', () => {
  const badges = [];
  const gradients = { addColorStop() {} };
  const ctx = new Proxy(
    {
      measureText: (text) => ({ width: text.length * 18 }),
      createRadialGradient: () => gradients,
      createLinearGradient: () => gradients,
      ellipse(x, y, rx, ry) {
        assert.ok(
          x - rx >= 0 && x + rx <= 840 && y - ry >= 0 && y + ry <= 640,
          [x, y, rx, ry].join(' '),
        );
      },
      roundRect(x, y, w, h) {
        for (const [u, v, a, b] of badges)
          assert.ok(x + w <= u || u + a <= x || y + h <= v || v + b <= y);
        badges.push([x, y, w, h]);
        assert.ok(x >= 0 && x + w <= 840 && y >= 0 && y + h <= 640, [x, y, w, h].join(' '));
      },
    },
    { get: (target, key) => target[key] ?? (() => {}) },
  );
  const canvas = { width: 840, height: 640, getContext: () => ctx };
  const course = polymersCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            badges.length = 0;
            polymersModel(id, n, v, (r * Math.PI) / 4, p).lettering(canvas);
          }
    }
});

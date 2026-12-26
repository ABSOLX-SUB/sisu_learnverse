import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, elasticityCourse } from './src/sft/elasticity.js';
import {
  tensionState,
  pairState,
  springState,
  elasticityExhibits,
  elasticityModel,
  elasticityView,
} from './src/sft/elasticity-models.js';
import { campusModel } from './src/sft/models.js';
import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 15 covers lessons 45–46 with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, 3);
  assert.equal(index[14].last - index[14].first + 1, 2);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, ['45A', '45B', '46'][i]);
    assert.equal(j.page, index[14].first + Number(i === 2));
    assert.equal(j.grade, 13);
    assert.equal(j.topic, '15.1');
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 9, xp: 300, count: 3 });
  assert.equal(totals(scores).xp, 470);
});
test('Elasticity map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = campusModel((r * Math.PI) / 2, elasticityExhibits);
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
      const c = elasticityCourse(t)[job.id];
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
        const view = elasticityView(job.id, n, q.answer, t, c);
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
  const course = elasticityCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = elasticityModel(id, n, v, (r * Math.PI) / 4, p);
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
  const course = elasticityCourse(en);
  for (const { id } of jobs)
    for (const [n, v] of course[id].demo) {
      const model = (p) => elasticityModel(id, n, v, 0, p).parts;
      const mid = model(0.35);
      assert.notDeepEqual(model(0), mid);
      assert.notDeepEqual(mid, model(1));
    }
});
test('Projected dials and badges fit the canvas during rotation and replay', () => {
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
  const course = elasticityCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            badges.length = 0;
            elasticityModel(id, n, v, (r * Math.PI) / 4, p).lettering(canvas);
          }
    }
});
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' vs ' + b);
test('The wire gauge matches page 48 in SI units throughout elastic loading and unloading', () => {
  for (let f = 0; f <= 100; f += 10) {
    const s = tensionState(1, f);
    near(s.stress, f);
    near(s.extension, f / 100);
    near(s.strain, s.extension / 2000);
    near(s.stiffness, 100000);
    if (f) near(s.stress / s.strain, 200000);
  }
  near(tensionState(4, 0, 0).extension, 1);
  near(tensionState(4, 0, 1).extension, 0);
});
test('The wire comparison isolates circular area and length, with equal applied loads', () => {
  for (const p of [0, 0.3, 0.75, 1]) {
    for (let v = 1; v <= 2; v += 0.25) {
      const { a, b } = pairState(1, v, p);
      near(a.force, b.force);
      near(b.area, v * v);
      near(a.extension, b.extension * v * v);
      const short = pairState(3, v, p).b;
      near(short.area, 1);
      near(short.extension, (a.extension * v) / 2);
      near(short.strain, a.strain);
    }
  }
  near(pairState(1, 2).b.extension, 0.25);
  near(pairState(3, 1.5).b.extension, 0.75);
});
test('Spring chart follows the four points on page 49 and conserves elastic work', () => {
  for (let cm = 0; cm <= 3; cm++) {
    const { x, force, energy } = springState(3, cm);
    near(x, cm / 100);
    near(force, 2 * cm);
    near(energy, 0.01 * cm ** 2);
    near(energy, 0.5 * force * x);
    near(energy, springState(1, 2 * cm).energy);
  }
  for (let i = 0; i <= 10; i++) {
    const a = springState(3, 3, i / 10),
      b = springState(4, 0, 1 - i / 10);
    near(a.force, b.force);
    near(a.energy, b.energy);
  }
});

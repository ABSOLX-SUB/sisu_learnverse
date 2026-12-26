import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, fluidsCourse } from './src/sft/fluids.js';
import {
  depthState,
  liftState,
  buoyancyState,
  flowState,
  fluidsCampus,
  fluidsModel,
  fluidsView,
} from './src/sft/fluids-models.js';

import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 16 covers lessons 47–50 with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, 4);
  assert.equal(index[15].last - index[15].first + 1, 4);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, ['47', '48', '49', '50'][i]);
    assert.equal(j.page, index[15].first + i);
    assert.equal(j.grade, 13);
    assert.equal(j.topic, i === 3 ? '16.2' : '16.1');
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 12, xp: 400, count: 4 });
  assert.equal(totals(scores).xp, 570);
});
test('Fluids map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = fluidsCampus((r * Math.PI) / 2);
    assert.deepEqual(
      pins.map((p) => p[2]),
      ['1', '2', '3', '4'],
    );
    for (const [i, [x, y]] of pins.entries()) {
      assert.ok(x > 45 && x < 795 && y > 45 && y < 595);
      for (const [a, b] of pins.slice(i + 1)) assert.ok(Math.hypot(a - x, b - y) > 114);
    }
  }
});
test('Both languages have 20 distinct practice questions and feedback for every step', () => {
  for (const t of [en, si]) {
    const prompts = new Set();
    function check(value) {
      assert.ok(value?.trim());
      assert.doesNotMatch(value, /^undefined$|NaN|~/);
      if (t === si) assert.match(value, /[\u0D80-\u0DFF]/);
    }
    for (const job of jobs) {
      const c = fluidsCourse(t)[job.id];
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
        const view = fluidsView(job.id, n, q.answer, t, c);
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
    assert.equal(prompts.size, 20);
  }
});
test('Every model draws at dial bounds, on replay and at every rotation', () => {
  const course = fluidsCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = fluidsModel(id, n, v, (r * Math.PI) / 4, p);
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
  const course = fluidsCourse(en);
  for (const { id } of jobs)
    for (const [n, v] of course[id].demo) {
      const model = (p) => fluidsModel(id, n, v, 0, p).parts;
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
  const course = fluidsCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            badges.length = 0;
            fluidsModel(id, n, v, (r * Math.PI) / 4, p).lettering(canvas);
          }
    }
});
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9);
test('Gauge readings start at zero and increase with density and depth', () => {
  assert.deepEqual(depthState(1, 30, 0), { h: 0, water: 0, oil: 0 });
  assert.deepEqual(depthState(1, 30), { h: 30, water: 3000, oil: 2400 });
  assert.equal(depthState(3, 20).oil, 1600);
});
test('The hydraulic lift conserves swept volume and work', () => {
  for (let i = 0; i <= 5; i++) {
    const { travel, rise, volume, force, output, work } = liftState(1, i);
    near(volume, 2 * travel);
    near(volume, 10 * rise);
    near(work, (output * rise) / 100);
    near(force * 5, output);
  }
  assert.equal(liftState(3, 12).output, 60);
  assert.equal(liftState(4, 0).work, 1);
});
test('The submerged block loses apparent weight only until full immersion', () => {
  assert.equal(buoyancyState(1, 60).meter, 9);
  const full = buoyancyState(2, 0, 0.7),
    deep = buoyancyState(2, 0, 1);
  assert.ok(deep.extra > full.extra);
  assert.equal(full.meter, deep.meter);
  assert.equal(deep.meter, 7);
  for (let load = 0; load <= 3; load++) {
    const state = buoyancyState(3, load);
    assert.equal(state.up, 1 + load);
    assert.equal(state.displaced, (1 + load) * 100);
  }
});
test('A horizontal pipe conserves flow and the pressure drop follows Bernoulli', () => {
  near(flowState(1, 20).a, 0.25);
  near(flowState(2, 0).delta, 375);
  for (let area = 2; area <= 4; area += 0.5) {
    const { q, a, b, delta } = flowState(3, area);
    near(q, 0.0002);
    near(a * 4, b * area);
    near(delta + 500 * a * a, 500 * b * b);
  }
  near(flowState(3, 4).delta, 0);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, naturalCourse } from './src/sft/natural.js';
import {
  yieldState,
  inkState,
  naturalCampus,
  naturalModel,
  naturalView,
} from './src/sft/natural-models.js';

import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 18 covers lessons 55–57 with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, 3);
  assert.equal(index[17].last - index[17].first + 1, 3);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, ['55', '56', '57'][i]);
    assert.equal(j.page, index[17].first + i);
    assert.equal(j.grade, 13);
    assert.equal(j.topic, i === 0 ? '18.1' : '18.2');
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 9, xp: 300, count: 3 });
  assert.equal(totals(scores).xp, 470);
});
test('Natural products map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = naturalCampus((r * Math.PI) / 2);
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
      const c = naturalCourse(t)[job.id];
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
        const view = naturalView(job.id, n, q.answer, t, c);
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
  const course = naturalCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = naturalModel(id, n, v, (r * Math.PI) / 4, p);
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
  const course = naturalCourse(en);
  for (const { id } of jobs)
    for (const [n, v] of course[id].demo) {
      const model = (p) => naturalModel(id, n, v, 0, p).parts;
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
  const course = naturalCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            badges.length = 0;
            naturalModel(id, n, v, (r * Math.PI) / 4, p).lettering(canvas);
          }
    }
});
test('A and B remain aligned with samples during inspection', () => {
  for (const [id, n] of [
    ['plantGallery', 1],
    ['plantGallery', 2],
    ['teaYield', 0],
  ]) {
    for (let i = 0; i < 8; i++) {
      const { pins } = naturalModel(id, n, -1, (i * Math.PI) / 4);
      assert.deepEqual(
        pins.map((p) => p[2]),
        ['A', 'B'],
      );
      assert.ok(pins[1][0] - pins[0][0] > 200);
    }
  }
});
test('Dry peel yield uses the dry starting mass in both directions', () => {
  const steps = naturalCourse(en).teaYield.steps;
  const first = yieldState(2, steps[2].answer);
  assert.deepEqual(first, { peel: 40, extract: 1.6, percent: 4, target: 1.6 });
  assert.equal(yieldState(3, steps[3].answer).percent, 4);
  for (let m = 0; m <= 60; m++) {
    const { peel, percent, extract } = yieldState(3, m / 10);
    assert.ok(Math.abs((peel * percent) / 100 - extract) < 1e-10);
  }
});
test('The ink travels from one origin with both spots behind the front', () => {
  const steps = naturalCourse(en).inkTrail.steps;
  const v = steps[1].answer;
  const end = inkState(1, v);
  assert.equal(end.blue, 3);
  assert.equal(end.front, 7.5);
  assert.equal(steps[2].choices[steps[2].answer], (end.blue / end.front).toFixed(2));
  assert.equal(inkState(3, steps[3].answer).pointer, end.pink);
  assert.deepEqual(inkState(1, v, 0), { front: 0, blue: 0, pink: 0, pointer: null });
  for (let height = 2; height <= 8; height += 0.5) {
    for (let p = 1; p <= 20; p++) {
      const { front, blue, pink } = inkState(1, height, p / 20);
      assert.ok(blue < pink && pink < front && front <= height);
      assert.ok(Math.abs(blue / front - 0.4) < 1e-9 && Math.abs(pink / front - 0.8) < 1e-9);
    }
  }
});

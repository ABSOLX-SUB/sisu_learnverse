import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, coordinatesCourse } from './src/sft/coordinates.js';
import {
  routeState,
  bridgeState,
  sensorState,
  plotState,
  coordinatesCampus,
  coordinatesModel,
  coordinatesView,
} from './src/sft/coordinates-models.js';

import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 19 covers lessons 58–61 with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, 4);
  assert.equal(index[18].last - index[18].first + 1, 4);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, ['58', '59', '60', '61'][i]);
    assert.equal(j.page, index[18].first + i);
    assert.equal(j.grade, 13);
    assert.equal(j.topic, '19.' + (i + 1));
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 12, xp: 400, count: 4 });
  assert.equal(totals(scores).xp, 570);
});
test('Coordinates map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = coordinatesCampus((r * Math.PI) / 2);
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
      const c = coordinatesCourse(t)[job.id];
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
        const view = coordinatesView(job.id, n, q.answer, t, c);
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
  const course = coordinatesCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = coordinatesModel(id, n, v, (r * Math.PI) / 4, p);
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
  const course = coordinatesCourse(en);
  for (const { id } of jobs)
    for (const [n, v] of course[id].demo) {
      const model = (p) => coordinatesModel(id, n, v, 0, p).parts;
      const mid = model(0.35);
      assert.notDeepEqual(model(0), mid);
      assert.notDeepEqual(mid, model(1));
    }
});
test('The plotted pipe triangle uses the map scale once', () => {
  const c = coordinatesCourse(en).pipeRoute.steps;
  assert.deepEqual(routeState(1, c[1].answer), {
    dx: 6,
    dy: 8,
    y: 9,
    scale: 5,
    direct: 50,
    grid: 70,
    extra: 20,
  });
  for (let scale = 1; scale <= 10; scale++) {
    const { direct, grid, extra } = routeState(3, scale);
    assert.equal(direct, 10 * scale);
    assert.equal(grid, 14 * scale);
    assert.equal(extra, 4 * scale);
  }
});
test('Both bridges have one balanced marker position and preserve total length', () => {
  const c = coordinatesCourse(en).bridgeCentre.steps;
  for (const n of [0, 3]) {
    const { dial, answer } = c[n];
    for (let v = dial.min; v <= dial.max; v++) {
      const { a, b, m, am, mb } = bridgeState(n, v);
      assert.equal(am === mb, v === answer);
      if (v === answer) assert.deepEqual(m, n === 0 ? [2, 5] : [5, 3]);
      for (const p of [0, 0.25, 0.5, 0.75, 1]) {
        const frame = bridgeState(n, v, p);
        assert.ok(Math.abs(frame.am + frame.mb - Math.hypot(a[0] - b[0], a[1] - b[1])) < 1e-8);
      }
    }
  }
  assert.deepEqual(bridgeState(3, 9).b, [9, 2]);
});
test('The calibration passes through all readings and the second line crosses at (4, 11)', () => {
  const steps = coordinatesCourse(en).sensorLine.steps;
  const { c } = sensorState(1, steps[1].answer);
  for (const [x, y] of [
    [1, 5],
    [3, 9],
    [5, 13],
  ]) {
    assert.equal(sensorState(2, x).y, y);
    assert.equal(2 * x + c, y);
  }
  assert.deepEqual(sensorState(3, steps[3].answer), { x: 4, c: 3, y: 11, second: 11 });
});
test('The 20 m fence is symmetric and respects the width limit', () => {
  const steps = coordinatesCourse(en).fencePlot.steps;
  for (let w = 1; w <= 9; w++) {
    const { width, length, area } = plotState(2, w);
    assert.equal(2 * (width + length), 20);
    assert.equal(plotState(2, 10 - w).area, area);
    assert.equal(area, 25 - (w - 5) ** 2);
  }
  for (const n of [2, 4]) {
    const best = plotState(n, steps[n].answer);
    assert.equal(best.area, n === 2 ? 25 : 24);
    for (let w = 1; w <= steps[n].dial.max; w++)
      assert.ok(plotState(n, w).area <= best.area && w <= best.limit);
  }
});
test('Graph labels, points and lines stay on the display at every dial setting', () => {
  let marks = 0;
  function inside(x, y) {
    assert.ok(x >= 47 && x <= 793 && y >= 12 && y <= 270);
    marks++;
  }
  const ctx = new Proxy(
    {
      lineTo: inside,
      moveTo: inside,
      arc: inside,
      fillText(text, x, y) {
        assert.doesNotMatch(String(text), /NaN|undefined/);
        inside(x, y);
      },
    },
    { get: (t, k) => t[k] ?? (() => {}) },
  );
  const canvas = { width: 840, height: 640, getContext: () => ctx };
  const course = coordinatesCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (let v = q.dial?.min ?? q.answer; v <= (q.dial?.max ?? q.answer); v++) {
        for (const p of [0, 0.5, 1]) {
          marks = 0;
          coordinatesModel(id, n, v, 0, p).lettering(canvas);
          assert.ok(marks > 20);
        }
      }
    }
});

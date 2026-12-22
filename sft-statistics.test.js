import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, statisticsCourse } from './src/sft/statistics.js';
import {
  cycleState,
  binState,
  gaugeState,
  percentile,
  statisticsCampus,
  statisticsModel,
  statisticsView,
} from './src/sft/statistics-models.js';

import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 20 covers lessons 62–64 with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, 3);
  assert.equal(index[19].last - index[19].first + 1, 3);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, ['62', '63', '64'][i]);
    assert.equal(j.page, index[19].first + i);
    assert.equal(j.grade, 13);
    assert.equal(j.topic, '20.' + (i + 1));
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 9, xp: 300, count: 3 });
  assert.equal(totals(scores).xp, 470);
});
test('Statistics map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = statisticsCampus((r * Math.PI) / 2);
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
      const c = statisticsCourse(t)[job.id];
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
        const view = statisticsView(job.id, n, q.answer, t, c);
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
  const course = statisticsCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = statisticsModel(id, n, v, (r * Math.PI) / 4, p);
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
  const course = statisticsCourse(en);
  for (const { id } of jobs)
    for (const [n, v] of course[id].demo) {
      const model = (p) => statisticsModel(id, n, v, 0, p).parts;
      const mid = model(0.35);
      assert.notDeepEqual(model(0), mid);
      assert.notDeepEqual(mid, model(1));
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
  const course = statisticsCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (
        let v = q.dial?.min ?? q.answer;
        v <= (q.dial?.max ?? q.answer);
        v += q.dial?.step ?? 1
      ) {
        for (const p of [0, 0.5, 1]) {
          marks = 0;
          statisticsModel(id, n, v, 0, p).lettering(canvas);
          assert.ok(marks > 20);
        }
      }
    }
});

test('The five machine readings demonstrate outlier sensitivity and a constant shift', () => {
  const steps = statisticsCourse(en).cycleTimes.steps;
  assert.deepEqual(cycleState(0, 0), {
    times: [4, 5, 5, 6, 30],
    sum: 50,
    mean: 10,
    median: 5,
    mode: 5,
  });
  const changed = cycleState(3, steps[3].answer);
  assert.deepEqual([changed.mean, changed.median, changed.mode], [6, 5, 5]);
  assert.equal(cycleState(4, steps[4].answer).sum, 60);
  for (let d = 0; d <= 5; d++) {
    const { sum, mean, median, mode } = cycleState(4, d);
    assert.deepEqual([sum, mean, median, mode], [50 + 5 * d, 10 + d, 5 + d, 5 + d]);
  }
});
test('Each cumulative boundary agrees with the counts, weighted mean and inverse curve', () => {
  for (const [i, count] of [2, 8, 16, 20].entries()) {
    const s = binState(1, 10 * (i + 1));
    assert.equal(s.count, count);
    assert.equal(s.y, count * 5);
    assert.equal(s.estimate, 22);
    assert.equal(percentile(s.y), s.x);
  }
  const steps = statisticsCourse(en).quartileGauge.steps;
  for (let n = 0; n < 3; n++) {
    const s = gaugeState(n, steps[n].answer);
    assert.equal(s.x, [15, 22.5, 28.75][n]);
    assert.equal(s.y, (n + 1) * 25);
    assert.equal(s.iqr, 13.75);
    for (let v = steps[n].dial.min; v <= steps[n].dial.max; v += 0.25)
      assert.ok(Math.abs(percentile(gaugeState(n, v).y) - v) < 1e-8);
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, industryCourse } from './src/sft/industry.js';
import {
  lineState,
  processState,
  blendState,
  sheetState,
  industryCampus,
  industryModel,
  industryView,
} from './src/sft/industry-models.js';

import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 17 covers lessons 51–54 with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, 4);
  assert.equal(index[16].last - index[16].first + 1, 4);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, ['51', '52', '53', '54'][i]);
    assert.equal(j.page, index[16].first + i);
    assert.equal(j.grade, 13);
    assert.equal(j.topic, '17.' + (i + 1));
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 12, xp: 400, count: 4 });
  assert.equal(totals(scores).xp, 570);
});
test('Industry map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = industryCampus((r * Math.PI) / 2);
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
      const c = industryCourse(t)[job.id];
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
        const view = industryView(job.id, n, q.answer, t, c);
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
  const course = industryCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = industryModel(id, n, v, (r * Math.PI) / 4, p);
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
  const course = industryCourse(en);
  for (const { id } of jobs)
    for (const [n, v] of course[id].demo) {
      const model = (p) => industryModel(id, n, v, 0, p).parts;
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
  const course = industryCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            badges.length = 0;
            industryModel(id, n, v, (r * Math.PI) / 4, p).lettering(canvas);
          }
    }
});
test('Search savings use the original time and throughput excludes rejects', () => {
  assert.equal(lineState(1, 30).saved, 40);
  assert.equal(lineState(1, 50).saved, 0);
  for (let i = 0; i <= 30; i += 5) {
    const { rejects, good, rate } = lineState(3, i);
    assert.equal(rejects + good, 110);
    assert.equal(rate * 2, good);
  }
  assert.equal(lineState(3, 10).rate, 50);
  assert.equal(lineState(4, 0).rate, 52.5);
});
test('The reactor chart uses recorded data and includes the upper limit', () => {
  const samples = [1, 2, 3, 4].map((i) => processState(1, i));
  assert.deepEqual(
    samples.map((s) => s.temp),
    [39, 41, 44, 43],
  );
  assert.deepEqual(
    samples.map((s) => s.inBand),
    [true, true, false, false],
  );
  assert.equal(processState(3, 43).inBand, true);
  assert.equal(processState(3, 42).inBand, false);
});
test('The hard water selection stays on the second sample after rotation', () => {
  for (let i = 0; i < 8; i++) {
    const { pins } = industryModel('soapSamples', 0, -1, (i * Math.PI) / 4);
    assert.deepEqual(
      pins.map((p) => p[2]),
      ['A', 'B'],
    );
    assert.ok(Math.abs(pins[0][0] - pins[1][0]) > 200);
  }
  assert.equal(industryCourse(en).soapSamples.steps[0].answer, 1);
});
test('Biodiesel and diesel volumes add to 50 L at all settings', () => {
  for (let i = 0; i <= 50; i += 5) {
    const { bio, diesel, percent } = blendState(i);
    assert.equal(bio + diesel, 50);
    assert.equal(percent, 2 * i);
  }
  assert.equal(blendState(10).percent, 20);
});
test('Grammage uses square metres and scales with area', () => {
  assert.deepEqual(sheetState(3, 4), { mass: 4, width: 20, area: 0.05, gsm: 80 });
  assert.equal(sheetState(4, 40).gsm, 80);
  assert.equal(sheetState(4, 20).gsm, 160);
});

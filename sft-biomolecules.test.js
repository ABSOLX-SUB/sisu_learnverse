import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, biomoleculesCourse } from './src/sft/biomolecules.js';
import {
  groupState,
  fatChain,
  tubeState,
  chainState,
  oilState,
  readingIndex,
  readings,
  biomoleculesCampus,
  biomoleculesModel,
  biomoleculesView,
} from './src/sft/biomolecules-models.js';

import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 13 covers lessons 38–42 with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, 5);
  assert.equal(index[12].last - index[12].first + 1, 5);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, String(38 + i));
    assert.equal(j.page, index[12].first + i);
    assert.equal(j.grade, 12);
    assert.equal(j.topic, '13.' + (i + 1));
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 15, xp: 500, count: 5 });
  assert.equal(totals(scores).xp, 670);
});
test('Biomolecules map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = biomoleculesCampus((r * Math.PI) / 2);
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
      const c = biomoleculesCourse(t)[job.id];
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
        const view = biomoleculesView(job.id, n, q.answer, t, c);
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
  const course = biomoleculesCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = biomoleculesModel(id, n, v, (r * Math.PI) / 4, p);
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
  const course = biomoleculesCourse(en);
  for (const { id } of jobs)
    for (const [n, v] of course[id].demo) {
      const model = (p) => biomoleculesModel(id, n, v, 0, p).parts;
      const mid = model(0.35);
      assert.notDeepEqual(model(0), mid);
      assert.notDeepEqual(mid, model(1));
    }
});
test('The molecule selector distinguishes the two carbonyl neighbours', () => {
  const molecules = [1, 2, 3, 4, 5].map((i) => groupState(3, i));
  assert.deepEqual(
    molecules.map((m) => m.formula),
    ['CH₃CH₂OH', 'CH₃COOH', 'CH₃CHO', 'CH₃COCH₃', 'H₂NCH₂COOH'],
  );
  for (const [index, { links, nodes }] of molecules.entries()) {
    assert.equal(links.filter((e) => e[2] === 2).length, index === 0 ? 0 : 1);
    for (const [i, j, type] of links)
      if (type === 2) {
        assert.equal(nodes[i].label, 'C');
        assert.equal(nodes[j].label, 'O');
      }
  }
  assert.equal(molecules[2].nodes[3].label, 'H');
  assert.equal(molecules[3].nodes[3].label, 'CH₃');
});
test('Controls stay unchanged while A and B show distinct outcomes and C stays blue', () => {
  const start = tubeState(1, 0),
    end = tubeState(1);
  assert.equal(start[0].colour, start[1].colour);
  assert.equal(start[2].colour, start[3].colour);
  for (const i of [1, 3]) assert.deepEqual(start[i], end[i]);
  assert.notEqual(end[0].colour, start[0].colour);
  assert.ok(end[2].deposit > 0);
  assert.equal(tubeState(3)[2].colour, start[3].colour);
  assert.equal(tubeState(3)[2].deposit, 0);
});
test('Open peptide chains have one fewer link than units and a swap preserves composition', () => {
  for (let i = 2; i <= 7; i++) {
    assert.equal(chainState(2, i, 0).links, 0);
    assert.equal(chainState(2, i).links, i - 1);
  }
  const [a, b] = chainState(4, 2).rows;
  assert.notDeepEqual(a, b);
  assert.deepEqual(a.toSorted(), b.toSorted());
});
test('The enzyme chart uses only the four guide readings', () => {
  assert.deepEqual(readings, [
    [10, 2],
    [25, 5],
    [40, 9],
    [60, 1],
  ]);
  for (let i = 1; i <= 4; i++) assert.equal(readingIndex(1, i), i - 1);
  const steps = biomoleculesCourse(en).rateChart.steps;
  assert.equal(readings[steps[1].answer - 1][1], Math.max(...readings.map((r) => r[1])));
  assert.equal(steps[2].answer, readings[2][1] - readings[3][1]);
});
test('Oil separates over the simulated two minutes and the cis bend stays on the same side', () => {
  assert.equal(oilState(1, 120, 0).layer, 0);
  assert.deepEqual(oilState(1, 120), { t: 120, layer: 1 });
  for (const p of [0, 0.5, 1]) {
    const nodes = fatChain(true, p);
    const [a, b, c, d] = nodes.slice(2, 6);
    const cross = (q) => (c.x - b.x) * (q.y - b.y) - (c.y - b.y) * (q.x - b.x);
    assert.ok(cross(a) * cross(d) > 0);
  }
});
test('Projected beads and badges fit the canvas during rotation and replay', () => {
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
        assert.ok(x >= 0 && x + w <= 840 && y >= 0 && y + h <= 640, [x, y, w, h].join(' '));
      },
    },
    { get: (target, key) => target[key] ?? (() => {}) },
  );
  const canvas = { width: 840, height: 640, getContext: () => ctx };
  const course = biomoleculesCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            biomoleculesModel(id, n, v, (r * Math.PI) / 4, p).lettering(canvas);
          }
    }
});

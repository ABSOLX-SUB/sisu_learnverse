import test from 'node:test';
import assert from 'node:assert/strict';
import { inZone, unlocked, award, xp } from './src/bst/course.js';
import {
  waterCourse,
  buffers,
  samples,
  phPairs,
  modelMass,
  clarity,
  reduction,
} from './src/bst/water-course.js';
import { waterModel } from './src/bst/water-model.js';
import { waterView, observationGrid } from './src/bst/water-view.js';

const english = (en) => en,
  sinhala = (en, si) => si;
const courses = waterCourse(english),
  si = waterCourse(sinhala);
test('BT 03 unlocks its three practicals in sequence without changing prior scores', () => {
  const list = inZone(3),
    scores = { 1: 2, 5: 3 },
    before = xp(scores);
  assert.deepEqual(
    list.map((j) => j.id),
    [8, 9, 10],
  );
  assert.deepEqual(
    list.map((j) => j.page),
    [62, 63, 64],
  );
  assert.equal(award(scores, list[1], 0), 0);
  for (const j of list) {
    assert.ok(unlocked(j, scores));
    assert.equal(award(scores, j, 1), 70);
    assert.equal(award(scores, j, 0), 30);
    assert.equal(award(scores, j, 2), 0);
  }
  assert.equal(xp(scores) - before, 300);
  assert.equal(scores[1], 2);
  assert.equal(scores[5], 3);
});
test('The log compares samples at equal temperature and uses explicit salinity units', () => {
  const steps = courses[8].steps;
  assert.equal(samples[steps[2].answer].ph, Math.min(...samples.map((s) => s.ph)));
  const same = samples.filter((s) => s.temp === 25);
  assert.equal(same.length, 2);
  assert.equal(samples[steps[3].answer].salt, Math.max(...same.map((s) => s.salt)));
  assert.equal(steps[4].choices[steps[4].answer], samples[0].salt / 1000 + ' ppt');
  assert.match(steps[1].rows[0][1], /35 ppm/);
});
test('The meter checks all three buffers and distinguishes paper resolution from chlorine evidence', () => {
  const steps = courses[9].steps;
  assert.deepEqual(
    steps.slice(0, 3).map((q) => q.answer),
    buffers,
  );
  const b = phPairs[1];
  assert.ok(Math.abs(steps[5].answer - Math.abs(b.meter - b.paper)) < 1e-8);
  assert.match(steps[6].choices[steps[6].answer], /residual chlorine/);
  assert.equal(steps[7].choices[steps[7].answer], 'B');
});
test('The virtual turbidity comparison uses equal volumes and a percentage relative to initial NTU', () => {
  const steps = courses[10].steps;
  assert.equal(modelMass(steps[0].answer), 2.5);
  assert.equal(steps[2].answer, 2.5);
  assert.equal(reduction(clarity.start, clarity.settled), 75);
  assert.equal(reduction(40, 20), 50);
  assert.equal(steps[5].answer, 75);
  assert.ok(clarity.start > clarity.cloth && clarity.cloth > clarity.settled);
  assert.match(steps[6].choices[steps[6].answer], /unknown/);
});
test('A reading is logged once per instrument and sample, with text for the indicator colours', () => {
  for (const id of [8, 9]) {
    const c = courses[id],
      n = c.steps.findIndex((q) => q.tools),
      q = c.steps[n],
      seen = new Set();
    const expected = id === 8 ? 9 : 4;
    assert.equal(q.answer, expected);
    for (let i = 0; i < expected; i++) {
      seen.add(i);
      seen.add(i);
      const html = observationGrid(english, q, seen, i);
      assert.equal((html.match(/>Test</g) || []).length, expected - i - 1);
      const item = q.rows.flat()[i];
      assert.ok(waterView(id, n, i, english, c).content.includes(item));
    }
    assert.doesNotMatch(observationGrid(english, q, null, null, true), /button|Test/);
  }
});
test('Bilingual lab steps and animated water models cover each control and reading', () => {
  for (const { id } of inZone(3)) {
    const c = courses[id];
    assert.equal(c.demo.length, 3);
    const poses = [...c.demo];
    for (const [n, q] of c.steps.entries()) {
      assert.equal(q.answer, si[id].steps[n].answer);
      for (const text of [si[id].steps[n].prompt, si[id].steps[n].why])
        assert.match(text, /[\u0d80-\u0dff]/);
      if (q.tools) {
        for (let k = -1; k < q.answer; k++) poses.push([n, k]);
      } else if (q.dial) {
        const { min, max, step, start } = q.dial;
        for (const v of [min, max, start, q.answer]) {
          assert.ok(v >= min && v <= max);
          const ticks = (v - min) / step;
          assert.ok(Math.abs(ticks - Math.round(ticks)) < 1e-6);
          poses.push([n, v]);
        }
      } else {
        assert.ok(q.choices[q.answer] && si[id].steps[n].choices[q.answer]);
        poses.push([n, 0]);
      }
    }
    for (const [n, v] of poses)
      for (const progress of [0, 0.5, 1]) {
        for (const t of [english, sinhala]) {
          const view = waterView(id, n, v, t, t === english ? c : si[id], progress);
          assert.doesNotMatch(view.title + view.content, /undefined|NaN/);
        }
        for (let k = 0; k < 8; k++) {
          const { parts, pins } = waterModel(id, n, v, (k * Math.PI) / 4, progress);
          assert.ok(parts.length > 10);
          assert.ok(
            parts.every(
              (p) =>
                p.every((a, i) => (i === 6 ? /^[a-f0-9]{6}$/i.test(a) : Number.isFinite(a))) &&
                p.slice(3, 6).every((r) => r > 0),
            ),
          );
          for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
        }
      }
  }
});

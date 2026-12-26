import test from 'node:test';
import assert from 'node:assert/strict';
import { inZone, unlocked, award, xp } from './src/bst/course.js';
import {
  cropCourse,
  samples,
  mangoReadings,
  jamRange,
  inRange,
  mean,
  colourBatch,
} from './src/bst/crop-course.js';
import { cropModel } from './src/bst/crop-model.js';
import { cropView } from './src/bst/crop-view.js';
import { catalog, questions } from './src/bst/mcq.js';
const english = (en) => en,
  sinhala = (en, si) => si;
const en = cropCourse(english),
  si = cropCourse(sinhala);
const jobs = inZone(8);
test('BT 08 follows the three crop practicals in order, with no replay farming', () => {
  assert.deepEqual(
    jobs.map((j) => j.id),
    [31, 32, 38],
  );
  assert.deepEqual(
    jobs.map((j) => j.page),
    [85, 86, 93],
  );
  assert.deepEqual(
    jobs.map((j) => j.grade),
    [12, 12, 13],
  );
  const scores = { 1: 3, 5: 2, 9: 1 },
    initial = xp(scores);
  for (const j of jobs) {
    if (j.id !== 38) assert.equal(award(scores, jobs.at(-1), 0), 0);
    assert.ok(unlocked(j, scores));
    assert.equal(award(scores, j, 1), 70);
    assert.equal(award(scores, j, 0), 30);
    assert.equal(award(scores, j, 2), 0);
  }
  assert.equal(xp(scores) - initial, 300);
  assert.equal(scores[33], undefined);
});
test('Bilingual crop lessons supply three illustrated demos, reachable steps and corrections', () => {
  for (const { id } of jobs) {
    assert.equal(en[id].demo.length, 3);
    for (const [i, q] of en[id].steps.entries()) {
      const other = si[id].steps[i];
      assert.equal(q.answer, other.answer);
      for (const key of ['label', 'prompt', 'why']) assert.match(other[key], /[\u0d80-\u0dff]/);
      if (q.tools) {
        assert.equal(q.answer, q.tools.length * q.rows.length);
        assert.deepEqual(q.rows, other.rows);
        for (const row of q.rows) assert.equal(row.length, q.tools.length);
      } else if (q.dial) {
        const { min, max, step, start } = q.dial;
        for (const v of [start, q.answer]) {
          assert.ok(v >= min && v <= max);
          const ticks = (v - min) / step;
          assert.ok(Math.abs(Math.round(ticks) - ticks) < 1e-6);
        }
      } else assert.ok(q.choices[q.answer] && other.choices[q.answer]);
    }
  }
});
test('Model markers map to the same answer as the labelled options, without preselecting the answer', () => {
  for (const { id } of jobs)
    for (const [i, q] of en[id].steps.entries()) {
      if (!q.marked) continue;
      const model = cropModel(id, i, -1);
      assert.deepEqual(
        model.pins.map((pin) => pin[2]),
        q.choices.map((s) => s[0]),
      );
      assert.notDeepEqual(model.parts, cropModel(id, i, q.answer).parts);
    }
});
test('Crop measurements and matching fruit agree with the recorded answers', () => {
  const [, , firm, order, crate] = en[31].steps;
  assert.equal(samples[firm.answer].firmness, Math.max(...samples.map((s) => s.firmness)));
  assert.deepEqual(
    samples.filter((s) => inRange(s.brix) && s.firmness >= 12 && s.firmness <= 20),
    [samples[order.answer]],
  );
  const matches = colourBatch.filter(Boolean).length;
  assert.equal(crate.answer, (100 * matches) / colourBatch.length);
  assert.equal(
    cropModel(31, 4, crate.answer).parts.filter((p) => p[6] === '54d9b6').length,
    matches,
  );
  assert.equal(en[32].steps[3].answer, mean(mangoReadings));
  assert.deepEqual(jamRange, [10, 17]);
  assert.ok(mangoReadings.every(inRange));
  assert.deepEqual([9, 10, 17, 18].map(inRange), [false, true, true, false]);
  assert.equal(en[38].steps[3].answer, 125 - 45);
});
test('Each crop practical links to five bilingual questions', () => {
  const linked = catalog.filter((m) => m.entry.zone === 8 && !m.station);
  assert.deepEqual(
    linked.map((m) => m.entry.id),
    jobs.map((j) => j.id),
  );
  for (const m of linked)
    for (const lang of [english, sinhala]) assert.equal(questions(m.id, lang).length, 5);
});
test('Each crop pose has finite geometry, visible labels and bilingual readouts', () => {
  for (const { id } of jobs) {
    const c = en[id];
    const poses = [...c.demo];
    for (const [i, q] of c.steps.entries()) {
      for (const value of q.tools
        ? Array.from({ length: q.answer + 1 }, (_, k) => k - 1)
        : q.dial
          ? [q.dial.min, q.dial.max, q.answer]
          : [q.marked ? -1 : 0, q.answer])
        poses.push([i, value]);
    }
    for (const [n, v] of poses) {
      for (const t of [english, sinhala]) {
        const view = cropView(id, n, v, t, t === english ? c : si[id]);
        assert.doesNotMatch(view.title + view.content, /undefined|NaN/);
      }
      for (const progress of [0, 0.5, 1])
        for (let k = 0; k < 8; k++) {
          const { parts, pins } = cropModel(id, n, v, (k * Math.PI) / 4, progress);
          assert.ok(parts.length > 10);
          assert.ok(
            parts.every(
              (p) =>
                p.every((a, i) => (i === 6 ? /^[a-f0-9]{6}$/i.test(a) : Number.isFinite(a))) &&
                p.slice(3, 6).every((r) => r > 0),
            ),
            JSON.stringify({ id, n, v, progress }),
          );
          for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
        }
    }
  }
});

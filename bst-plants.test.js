import test from 'node:test';
import assert from 'node:assert/strict';
import { inZone, unlocked, award, xp } from './src/bst/course.js';
import { plantCourse, edgeShift, positions } from './src/bst/plant-course.js';
import { plantModel } from './src/bst/plant-model.js';
import { plantView } from './src/bst/plant-view.js';

const english = (en) => en,
  sinhala = (en, si) => si;
const en = plantCourse(english),
  si = plantCourse(sinhala);
const jobs = inZone(4);
test('BT 04 follows the guide from 11 through 16 and directly to 33, with no replay farming', () => {
  assert.deepEqual(
    jobs.map((j) => j.id),
    [11, 12, 13, 14, 15, 16, 33],
  );
  assert.deepEqual(
    jobs.map((j) => j.page),
    [65, 66, 67, 68, 69, 70, 88],
  );
  const scores = { 1: 3, 5: 2, 9: 1 },
    initial = xp(scores);
  for (const j of jobs) {
    if (j.id !== 33) assert.equal(award(scores, jobs.at(-1), 0), 0);
    assert.ok(unlocked(j, scores));
    assert.equal(award(scores, j, 1), 70);
    assert.equal(award(scores, j, 0), 30);
    assert.equal(award(scores, j, 2), 0);
  }
  assert.equal(xp(scores) - initial, 700);
  assert.equal(scores[17], undefined);
});
test('Bilingual nursery lessons supply three illustrated demos, reachable steps and corrections', () => {
  for (const { id } of jobs) {
    assert.equal(en[id].demo.length, 3);
    for (const [i, q] of en[id].steps.entries()) {
      const other = si[id].steps[i];
      assert.equal(q.answer, other.answer);
      for (const key of ['label', 'prompt', 'why']) assert.match(other[key], /[\u0d80-\u0dff]/);
      if (q.dial) {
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
      const model = plantModel(id, i, -1);
      assert.deepEqual(
        model.pins.map((pin) => pin[2]),
        q.choices.map((s) => s[0]),
      );
      assert.notDeepEqual(model.parts, plantModel(id, i, q.answer).parts);
    }
});
test('The graft close-up aligns one edge, even when the stock and scion diameters differ', () => {
  assert.equal(edgeShift(10, 6), 2);
  assert.equal(edgeShift(8, 8), 0);
  for (const [x, result] of [
    [1.5, 'Inside'],
    [2, 'Aligned'],
    [2.5, 'Outside'],
  ]) {
    assert.ok(plantView(14, 2, x, english, en[14]).content.includes(result));
  }
  assert.equal(en[13].steps[2].answer, 8 * 2);
});
test('Nursery calculations account for overlap, rim space, and both trays', () => {
  assert.equal(en[15].steps[0].answer, 24 - 2);
  assert.equal(en[15].steps[2].answer, 300 / 2);
  assert.equal(en[16].steps[2].answer, 10 - 2);
  assert.equal(en[16].steps[3].answer, 5 / 10);
  assert.equal(en[33].steps[2].answer, 2 * positions(4, 5));
  assert.equal(en[33].steps[4].answer, 48);
});
test('Each plant pose has finite geometry, visible labels and bilingual readouts', () => {
  for (const { id } of jobs) {
    const c = en[id];
    const poses = [...c.demo];
    for (const [i, q] of c.steps.entries()) {
      for (const value of q.dial
        ? [q.dial.min, q.dial.max, q.answer]
        : [q.marked ? -1 : 0, q.answer])
        poses.push([i, value]);
    }
    for (const [n, v] of poses) {
      for (const t of [english, sinhala]) {
        const view = plantView(id, n, v, t, t === english ? c : si[id]);
        assert.doesNotMatch(view.title + view.content, /undefined|NaN/);
      }
      for (const progress of [0, 0.5, 1])
        for (let k = 0; k < 8; k++) {
          const { parts, pins } = plantModel(id, n, v, (k * Math.PI) / 4, progress);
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

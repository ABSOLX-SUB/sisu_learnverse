import test from 'node:test';
import assert from 'node:assert/strict';
import { inZone, unlocked, award, xp } from './src/bst/course.js';
import {
  foodCourse,
  acidity,
  gravity,
  cabbage,
  heat,
  activity,
  records,
} from './src/bst/food-course.js';
import { foodModel, graphValue, frameIndex } from './src/bst/food-model.js';
import { foodView } from './src/bst/food-view.js';

const english = (en) => en,
  sinhala = (en, si) => si;
const en = foodCourse(english),
  si = foodCourse(sinhala);
const jobs = inZone(7);
test('BT 07 follows the eight food science practicals in order, with no replay farming', () => {
  assert.deepEqual(
    jobs.map((j) => j.id),
    [23, 24, 25, 26, 27, 28, 29, 30],
  );
  assert.deepEqual(
    jobs.map((j) => j.page),
    [76, 77, 78, 79, 81, 82, 83, 84],
  );
  const scores = { 1: 3, 5: 2, 9: 1 },
    initial = xp(scores);
  for (const j of jobs) {
    if (j.id !== 30) assert.equal(award(scores, jobs.at(-1), 0), 0);
    assert.ok(unlocked(j, scores));
    assert.equal(award(scores, j, 1), 70);
    assert.equal(award(scores, j, 0), 30);
    assert.equal(award(scores, j, 2), 0);
  }
  assert.equal(xp(scores) - initial, 800);
  assert.equal(scores[31], undefined);
});
test('Bilingual food science lessons supply three illustrated demos, reachable steps and corrections', () => {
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
      const model = foodModel(id, i, -1);
      assert.deepEqual(
        model.pins.map((pin) => pin[2]),
        q.choices.map((s) => s[0]),
      );
      assert.notDeepEqual(model.parts, foodModel(id, i, q.answer).parts);
    }
});
test('Food measurements preserve hundredths and thousandths and keep mass distinct from volume', () => {
  const answers = (id) => en[id].steps.map((q) => q.answer);
  assert.deepEqual(answers(23), [2.6, 1.4, 1, Number((acidity[1] - acidity[0]).toFixed(2))]);
  assert.deepEqual(answers(24), [
    1,
    2,
    Math.max(...gravity),
    Number((gravity[2] - gravity[1]).toFixed(3)),
  ]);
  assert.equal(answers(26)[0], cabbage.findIndex((ph) => ph < 5) + 1);
  assert.equal(answers(27)[3], activity[0] - activity[2]);
  assert.equal(answers(28)[1], heat.indexOf(Math.max(...heat)) + 1);
  assert.equal(answers(29)[1], 1000 / 2);
  assert.equal(answers(29)[3], 420 - 120);
  assert.equal(answers(30)[2], (250 * (100 - records[2])) / 100);
});
test('Chart cursor and readout stay within their records through every frame and slider position', () => {
  for (const [id, values] of [
    [26, cabbage],
    [28, heat],
  ]) {
    for (const [i, y] of values.entries()) assert.equal(graphValue(values, i + 1), y);
    for (const [n, q] of en[id].steps.entries()) {
      for (let v = q.dial?.min ?? 0; v <= (q.dial?.max ?? q.answer); v += q.dial?.step ?? 1) {
        for (let k = 0; k <= 20; k++) {
          const f = frameIndex(id, n, v, k / 20);
          assert.ok(f >= 1 && f <= values.length);
          assert.ok(Number.isFinite(graphValue(values, f)));
        }
      }
    }
  }
});
test('Each food pose has finite geometry, visible labels and bilingual readouts', () => {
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
        const view = foodView(id, n, v, t, t === english ? c : si[id]);
        assert.doesNotMatch(view.title + view.content, /undefined|NaN/);
      }
      for (const progress of [0, 0.5, 1])
        for (let k = 0; k < 8; k++) {
          const { parts, pins } = foodModel(id, n, v, (k * Math.PI) / 4, progress);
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

test('Label codes appear after the correct answer in both languages', () => {
  for (const [t, course] of [
    [english, en[29]],
    [sinhala, si[29]],
  ]) {
    const step = course.steps[2];
    assert.ok(step.animateAnswer);
    assert.doesNotMatch(foodView(29, 2, 0, t, course).content, /MFD|EXP/);
    assert.match(foodView(29, 2, step.answer, t, course).content, /MFD · EXP/);
  }
});

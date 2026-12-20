import test from 'node:test';
import assert from 'node:assert/strict';
import { inZone, unlocked, award, xp } from './src/bst/course.js';
import { aquaCourse, binderMass, packsNeeded } from './src/bst/aqua-course.js';
import { aquaModel, trackX } from './src/bst/aqua-model.js';
import { aquaView } from './src/bst/aqua-view.js';

const english = (en) => en,
  sinhala = (en, si) => si;
const en = aquaCourse(english),
  si = aquaCourse(sinhala);
const jobs = inZone(5);
test('BT 05 follows the four aquaculture practicals in order, with no replay farming', () => {
  assert.deepEqual(
    jobs.map((j) => j.id),
    [17, 18, 19, 20],
  );
  assert.deepEqual(
    jobs.map((j) => j.page),
    [70, 71, 73, 74],
  );
  const scores = { 1: 3, 5: 2, 9: 1 },
    initial = xp(scores);
  for (const j of jobs) {
    if (j.id !== 20) assert.equal(award(scores, jobs.at(-1), 0), 0);
    assert.ok(unlocked(j, scores));
    assert.equal(award(scores, j, 1), 70);
    assert.equal(award(scores, j, 0), 30);
    assert.equal(award(scores, j, 2), 0);
  }
  assert.equal(xp(scores) - initial, 400);
  assert.equal(scores[21], undefined);
});
test('Bilingual aquarium lessons supply three illustrated demos, reachable steps and corrections', () => {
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
      const model = aquaModel(id, i, -1);
      assert.deepEqual(
        model.pins.map((pin) => pin[2]),
        q.choices.map((s) => s[0]),
      );
      assert.notDeepEqual(model.parts, aquaModel(id, i, q.answer).parts);
    }
});
test('Aquarium readings, feed masses and packing targets match the models', () => {
  const answers = (id) => en[id].steps.map((q) => q.answer);
  assert.deepEqual(answers(17), [6 / 3, 1, (6 * 2) / 3, 27 - 23, 2]);
  assert.equal(binderMass(50), 10);
  assert.equal(answers(18)[1] + answers(18)[2], 50);
  assert.equal(packsNeeded(42, 6), 7);
  assert.equal(packsNeeded(43, 6), 8);
  for (const [n, v, total] of [
    [1, 4, '20 / 20'],
    [3, 7, '42 / 42'],
    [3, 6, '36 / 42'],
  ])
    assert.ok(aquaView(20, n, v, english, en[20]).content.includes(total));
});
test('B changes direction at two seconds and A records six intervals', () => {
  assert.equal(en[19].steps[0].answer, trackX.indexOf(Math.max(...trackX)));
  assert.equal(en[19].steps[2].answer, trackX.length - 1);
  assert.notDeepEqual(aquaModel(19, 3, 0, 0, 0).parts, aquaModel(19, 3, 0, 0, 1).parts);
});
test('Each aqua pose has finite geometry, visible labels and bilingual readouts', () => {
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
        const view = aquaView(id, n, v, t, t === english ? c : si[id]);
        assert.doesNotMatch(view.title + view.content, /undefined|NaN/);
      }
      for (const progress of [0, 0.5, 1])
        for (let k = 0; k < 8; k++) {
          const { parts, pins } = aquaModel(id, n, v, (k * Math.PI) / 4, progress);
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

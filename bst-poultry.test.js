import test from 'node:test';
import assert from 'node:assert/strict';
import { inZone, unlocked, award, xp } from './src/bst/course.js';
import { poultryCourse, chamber, penRadius } from './src/bst/poultry-course.js';
import { poultryModel, flock } from './src/bst/poultry-model.js';
import { poultryView } from './src/bst/poultry-view.js';

const english = (en) => en,
  sinhala = (en, si) => si;
const en = poultryCourse(english),
  si = poultryCourse(sinhala);
const jobs = inZone(6);
test('BT 06 follows the two poultry practicals in order, with no replay farming', () => {
  assert.deepEqual(
    jobs.map((j) => j.id),
    [21, 22],
  );
  assert.deepEqual(
    jobs.map((j) => j.page),
    [74, 75],
  );
  const scores = { 1: 3, 5: 2, 9: 1 },
    initial = xp(scores);
  for (const j of jobs) {
    if (j.id !== 22) assert.equal(award(scores, jobs.at(-1), 0), 0);
    assert.ok(unlocked(j, scores));
    assert.equal(award(scores, j, 1), 70);
    assert.equal(award(scores, j, 0), 30);
    assert.equal(award(scores, j, 2), 0);
  }
  assert.equal(xp(scores) - initial, 200);
  assert.equal(scores[23], undefined);
});
test('Bilingual poultry lessons supply three illustrated demos, reachable steps and corrections', () => {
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
      const model = poultryModel(id, i, -1);
      assert.deepEqual(
        model.pins.map((pin) => pin[2]),
        q.choices.map((s) => s[0]),
      );
      assert.notDeepEqual(model.parts, poultryModel(id, i, q.answer).parts);
    }
});
test('Chamber, tray and guard dimensions follow the guide', () => {
  assert.equal(chamber.height, (chamber.side * 3) / 4);
  assert.equal(chamber.clearance, chamber.height / 10);
  assert.equal(en[21].steps[0].answer, 30);
  assert.equal(en[21].steps[2].answer, 3);
  assert.equal(en[22].steps[0].answer, 2 * penRadius);
  assert.equal(penRadius, 57);
});
test('Twenty chicks stay inside the guard. Only one warm-up level balances the two groups', () => {
  for (const [n, v] of [
    [2, 0],
    [3, 0],
    [4, 0],
    [4, 1],
    [4, 2],
    [4, 3],
    [4, 4],
  ]) {
    for (let k = 0; k <= 20; k++) {
      const birds = flock(n, v, k / 20);
      assert.equal(birds.length, 20);
      for (const bird of birds) {
        const radius = Math.hypot(bird.x, bird.z);
        assert.ok(radius < 2.1);
        assert.equal(bird.inside, radius < 1.28);
      }
    }
    const inside = flock(n, v).filter((c) => c.inside).length;
    assert.equal(inside, n === 2 ? 20 : n === 3 ? 0 : 20 - 5 * v);
    if (n === 4) assert.equal(inside === 10, v === en[22].steps[n].answer);
  }
});
test('Every demonstration changes the model and reduced motion has a complete final frame', () => {
  for (const { id } of jobs)
    for (const [n, v] of en[id].demo) {
      const end = poultryModel(id, n, v, 0, 1);
      assert.deepEqual(end, poultryModel(id, n, v));
      assert.notDeepEqual(end, poultryModel(id, n, v, 0, 0));
    }
});
test('Each poultry pose has finite geometry, visible labels and bilingual readouts', () => {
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
        const view = poultryView(id, n, v, t, t === english ? c : si[id]);
        assert.doesNotMatch(view.title + view.content, /undefined|NaN/);
      }
      for (const progress of [0, 0.5, 1])
        for (let k = 0; k < 8; k++) {
          const { parts, pins } = poultryModel(id, n, v, (k * Math.PI) / 4, progress);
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

test('Feedback switches the heater off and returns the reading to the target', () => {
  const course = en[21];
  const control = course.steps[4];
  assert.ok(control.animateAnswer);
  const view = (v, p) => poultryView(21, 4, v, english, course, p).content;
  assert.match(view(0, 1), /On.*\+2\.0 °C/);
  assert.match(view(control.answer, 0.5), /Off.*\+1\.0 °C/);
  assert.match(view(control.answer, 1), /Off.*0\.0 °C/);
  assert.notDeepEqual(
    poultryModel(21, 4, control.answer, 0, 0),
    poultryModel(21, 4, control.answer),
  );
});
